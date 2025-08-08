const db = require("../database/fee_production");

module.exports = class EthFee {
  constructor(fee) {
    this.fee = fee;
  }

  static updateEthFee(fee) {
    if (!fee) {
      console.error("ERROR updateEthFee: ", fee);
      return null;
    }

    return db.execute("Update eth_fee Set fee = ?", [fee]);
  }
};
