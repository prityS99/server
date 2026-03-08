
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  flower: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Flower"
  },

  quantity: Number,

  deliveryAddress: String,

  deliveryDate: Date,

  totalPrice: Number

}, { timestamps: true });

module.exports = mongoose.model("order", orderSchema);