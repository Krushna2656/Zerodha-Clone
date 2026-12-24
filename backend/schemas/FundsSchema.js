const { Schema } = require("mongoose");

const FundsSchema = new Schema({
  availableBalance: {
    type: Number,
    default: 1000000,
  },

  openingBalance: {
    type: Number,
    default: 1000000,
  },

  usedMargin: {
    type: Number,
    default: 0,
  },
});

module.exports = { FundsSchema };
