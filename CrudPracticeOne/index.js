const express = require('express')
const url = require('url')
// const urldata = url.parse(req.url,true)
const app = express()
const PORT = 3000

// this conn is for db connection 
const conn = require('./config/db')

//importing databases model/schema
const products = require('./model/productSchema.model');



app.use(express.static('public/'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())


app.get('/', (req, res) => {
  res.render('form.ejs')
})


// Create Operation
app.post('/register', async (req, res) => {
  try {
    const createData = new products(req.body)
    await createData.save()
    return res.redirect('/allProducts')
    // res.status(201).send(`data inserted in DB ✔️`)
  } catch (error) {
    console.log("Data insertion failed:", error);
    return res.status(500).send("Error inserting data ❌");

  }
})

//Read Operation
app.get('/allproducts',async(req,res)=>{
  try {

    const resultProducts = await products.find()
    // console.log(resultProducts) // optional
    // const obj = {data : resultProducts} //optional
    return res.render('allProducts.ejs',{resultProducts})
  } catch (error) {
    console.log(error);
    return res.status(500).send("Failed to load products ❌");
  }
})


app.listen(PORT, () => {
  console.log(`server is running on : http://localhost:${PORT}`)
})