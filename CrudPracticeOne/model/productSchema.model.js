const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName : String,
  serialNumber: Number,
  purchaseDate: String,
  purchaseLocation: String,
  customerEmail: String,
})

module.exports = mongoose.model('products',productSchema)