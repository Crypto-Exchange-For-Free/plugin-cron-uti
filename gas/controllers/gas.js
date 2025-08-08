const axios = require("axios");
const etherscanAPI = require("../api/etherscan_api");
const polygonscanAPI = require("../api/polygonscan_api");
const CurrenciesModel = require("../models/Currencies");
const GasPriceModel = require("../models/GasPrice");
const EthFeeModel = require("../models/EthFee");
const GasCurrencyOptionModel = require("../models/CurrencyOption");
const CurrencyModel = require("../models/Currency");
const MinCollectionModel = require("../models/MinCollection");
const NodeCache = require("node-cache");
const cache = new NodeCache({ stdTTL: 12 * 60 * 60 });
// map key block chain to gas price provider
const mapToPrice = (key, value1, value2) => {
  if (['eth-main', 'ethereum'].includes(key)) {
    return +value1;
  } else if (['matic-main', 'polygon'].includes(key)) {
    return +value2;
  } else {
    return 0;
  }
};
// update Eth fee
const updateEthFee = async (ethFee) => {
  try {
    await EthFeeModel.updateEthFee(ethFee);
  } catch (error) {
    console.error("ERROR UpdateETHFee: ", error);
  }
};

// update gas price in 2 provider
const updateCurrencyGasPrice = async (etsGasPrice, pysGasPrice) => {
  try {
    const [currencies, field] = await CurrencyModel.fetch();
    let gasCurrencies = cache.get("gasCurrencies");
    if (gasCurrencies === undefined) {
      [gasCurrencies] = await CurrenciesModel.fetchBlockChainId();
      cache.set("gasCurrencies", gasCurrencies); // save in cache
    }
    if(!gasCurrencies){
      return new Error("No gas currencies")
    }

    const initGasPrice = currencies.map((item) => {
      const matchingGasCurrency = gasCurrencies.find(
        (gc) => gc.id === item.currency_id
      );
      
      if (!matchingGasCurrency?.blockchain_key) {
        return false;
      }
    
      const price = mapToPrice(
        matchingGasCurrency.blockchain_key,
        etsGasPrice,
        pysGasPrice
      );

      if (price !== 0) {
        return {
          ...item,
          gas_price: parseInt(price ? price : item.gas_price),
        };
      } else {
        console.log(`${item.currency_id}: 0`);
        return false; 
      }
    }).filter(currency => currency); 
    
    for (let i = 0; i < initGasPrice.length; i++) {
      if (initGasPrice[i].gas_price === currencies[i].gas_price) {
        console.log('noChange',initGasPrice[i].currency_id,)
        continue;
      }
      await CurrencyModel.updateIdGasPrice(
        initGasPrice[i].gas_price,
        initGasPrice[i].currency_id
      );
      console.log(
        initGasPrice[i].currency_id,
        initGasPrice[i].gas_price,
        currencies[i].gas_price
      );
    }
  } catch (error) {
    console.error("ERROR UpdateCurrencyGasPrice: ", error);
  }
};

const updateCurrencyOptions = async () => {
  try {
    //type cua currencies
    const [currencies, field] = await CurrencyModel.fetch();

    for (
      let currency_index = 0;
      currency_index < currencies.length;
      currency_index++
    ) {
      const currency = currencies[currency_index];
      let currencyOption = {
        gas_price: +currency.gas_price * 1000000000,
      };
      if (currency.smart_contract_address) {
        currencyOption = {
          ...currencyOption,
          erc20_contract_address: currency.smart_contract_address,
        };
      }
      if (currency.gas_limit) {
        currencyOption = {
          ...currencyOption,
          gas_limit: currency.gas_limit,
        };
      }
      await GasCurrencyOptionModel.updateOptions(
        currency.currency_id,
        JSON.stringify(currencyOption)
      );
    }
  } catch (error) {
    console.error("ERROR UpdateCurrencyOptions: ", error);
  }
};

const updateMainCurrencies = async () => {
  try {
    const [gasCurrencies, field] = await GasCurrencyOptionModel.fetchOptions();

    for (
      let currency_index = 0;
      currency_index < gasCurrencies.length;
      currency_index++
    ) {
      const currencyOption = gasCurrencies[currency_index];
      await CurrenciesModel.updateOptions(
        currencyOption.currency_id,
        currencyOption.options
      );
    }
  } catch (error) {
    console.error("ERROR UpdateMainCurrencies: ", error);
  }
};

const updateMinCollectionAmount = async (etherscanPrice, polygonscanPrice) => {
  try {
    const [currency_ids, field] = await CurrenciesModel.fetchCurrencieIds();

    for (
      let currency_id_index = 0;
      currency_id_index < currency_ids.length;
      currency_id_index++
    ) {
      const currency_id = currency_ids[currency_id_index].id;
      const blockchain_key = currency_ids[currency_id_index]?.blockchain_key || '';
      const selectedGasPrice = blockchain_key === 'matic-main' ? polygonscanPrice : etherscanPrice;

      const [currency, field] =
        await MinCollectionModel.fetchMinCollectionAmount(
          currency_id,
          selectedGasPrice
        );
      if (currency[0]) {
        const min_collection_amount = currency[0].min_collection_amount;
        await CurrenciesModel.updateMinCollectionAmount(
          currency_id,
          min_collection_amount
        );
      }
    }
    console.log("DONE");
  } catch (error) {
    console.error("ERROR UpdateMinCollectionAmount: ", error);
  }
};

exports.updateGasPrice = async () => {
  try {
    const gasType = 1;
    console.log("[GAS PRICE]Gas price cronjob");
    const gasOracleData = await axios.get(etherscanAPI.gasOracle());
    //pys : polygonscan
    const pysGasOracleData = await axios.get(polygonscanAPI.gasOracle());
    if (gasOracleData.data.status == 1 && gasOracleData.data.status == 1) {
      const gasPrice = {
        low: gasOracleData.data.result.SafeGasPrice,
        standard: gasOracleData.data.result.ProposeGasPrice,
        high: gasOracleData.data.result.FastGasPrice,
      };
      const pysGasPrice = {
        low: pysGasOracleData.data.result.SafeGasPrice,
        standard: pysGasOracleData.data.result.ProposeGasPrice,
        high: pysGasOracleData.data.result.FastGasPrice,
      };
      // create obj
      const lowPrice = new GasPriceModel(1, gasPrice.low, pysGasPrice.low);
      const standardPrice = new GasPriceModel(
        2,
        gasPrice.standard,
        pysGasPrice.standard
      );
      const highPrice = new GasPriceModel(3, gasPrice.high, pysGasPrice.high);

      const prices = [gasPrice.low, gasPrice.standard, gasPrice.high];
      const pysprices = [
        pysGasPrice.low,
        pysGasPrice.standard,
        pysGasPrice.high,
      ];
      const selectedGasPrice = prices[gasType - 1];
      try {
        /* GET DATA FROM API AND UPDATE GAS_PRICE TABLE */
        await lowPrice.updatePriceAll();
        await standardPrice.updatePriceAll();
        await highPrice.updatePriceAll();

        console.log("Gas Price: " + selectedGasPrice);
        /* UPDATE ETH FEE */
        if (!selectedGasPrice) return;

        let ethFee = 0.01;
        if (selectedGasPrice <= 50) {
          ethFee = 0.01;
        } else if (selectedGasPrice <= 100) {
          ethFee = 0.012;
        } else if (selectedGasPrice <= 120) {
          ethFee = 0.015;
        } else if (selectedGasPrice <= 160) {
          ethFee = 0.02;
        } else {
          ethFee = 0.025;
        }

        await updateEthFee(ethFee);
        await updateCurrencyGasPrice(
          prices[gasType - 1],
          pysprices[gasType - 1]
        );
        /* UPDATE CURRENCY-OPTION TABLE */
        await updateCurrencyOptions();
        /* UPDATE CURRENCIES (MAIN) TABLE */
        await updateMainCurrencies();

        await updateMinCollectionAmount(prices[gasType - 1], pysprices[gasType - 1]);
      } catch (error) {
        console.log(error);
        return error;
      }
    }
  } catch (error) {
    console.log(error);
  }
};
