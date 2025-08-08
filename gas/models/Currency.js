const db = require("../database/gas_production");

module.exports = class Currency {
  constructor(currency_id, smart_contract_address, gas_limit, gas_price) {
    this.currency_id = currency_id;
    this.smart_contract_address = smart_contract_address;
    this.gas_limit = gas_limit;
    this.gas_price = gas_price;
  }

  static updateAllGasPrice(gas_price) {
    return db.execute("UPDATE currency SET gas_price = ?", [gas_price]);
  }
  
  static updateIdGasPrice(gas_price, currency_id) {
    if (!gas_price || !currency_id) {
      console.error('ERROR updateIdGasPrice: ', gas_price, currency_id);
      return null;
    }

    return db.execute(
      "UPDATE currency SET gas_price = ? where currency.currency_id = ? ",
      [gas_price, currency_id]
    );
  }
  
  static fetch() {
    return db.execute("SELECT * FROM currency");
  }
};
