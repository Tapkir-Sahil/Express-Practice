const mongoose = require('mongoose')
// const connection = mongoose.connect('mongodb://localhost:27017/mydb')
// .then(()=>{
//   console.log("connection Successfull");
// }).catch((err)=>{
//   console.log(err)
// })

const connection = (async() => {
  try {
    await mongoose.connect('mongodb://localhost:27017/mydb')
    console.log('connection success')
  }catch (error) {
    console.log(error);
  }
})
connection()

module.exports = {connection}