const db = require("../database/gas_production");

module.exports = class GasPrice {
  constructor(id, price, polygonscan_price) {
    this.id = id;
    this.price = price;
    this.polygonscan_price = polygonscan_price;
    this.updated_at = new Date();
  }

  updatePriceAll() {
    if (!this.price || !this.polygonscan_price || !this.updated_at || !this.id) {
      console.error("ERROR updatePriceAll: ", this.price, this.polygonscan_price, this.updated_at, this.id);
      return null;
    }
    return db.execute(
      "UPDATE gas_price SET price = ? , polygonscan_price = ? , updated_at = ? WHERE id = ?",
      [this.price, this.polygonscan_price, this.updated_at, this.id]
    );
  }

  static fetch() {
    return db.execute("SELECT * FROM gas_price");
  }
};
