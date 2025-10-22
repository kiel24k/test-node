const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const app = express();
app.use(express.json());

app.listen(3000, () => {
  console.log("app is listen on port 3000");
});

app.get("/", (req, res) => {
  res.send("Hello from node API sdasdassdsadsdsda");
});

app.post("/api/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/api/get-products", async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/api/get-product/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    res.status(200).json(product)
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//udpate

app.put('/api/update-product/:id', async (req, res) => {
    try {
        const {id} = req.params
        const product = await Product.findByIdAndUpdate(id, req.body)
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({message: error.message})
        
    }
})


app.delete('/api/delete-product/:id', async (req, res) => {
    try {
        const {id} = req.params
        const product = await Product.deleteOne({_id: id})
        res.status(200).json(product)
    } catch (error) {
        res.status(500).json({message: error.message})
        
    }
})
mongoose
  .connect(
    "mongodb+srv://admin:c1bfEk92e74qVuYN@backend.lyhp0mf.mongodb.net/Node-Api?retryWrites=true&w=majority&appName=Backend"
  )
  .then(() => {
    console.log("Connected to database");
  })
  .catch((error) => {
    console.log("connection failed", error);
  });
