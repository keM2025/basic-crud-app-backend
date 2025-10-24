//import express from "express";
const express = require("express");
// Using Node.js 'require()'
const mongoose = require("mongoose");
const Product = require("../models/product.model.js");
const productRoute = require("../routes/product.route.js");
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello from Node API Server Updated");
});

//mongodb+srv://kemmek2025_db_user:<db_password>@backenddb.2ur1o46.mongodb.net/?retryWrites=true&w=majority&appName=BackendDB

mongoose
  .connect(
    "mongodb+srv://kemmek2025_db_user:GwRT42uWQu6rvyCO@backenddb.2ur1o46.mongodb.net/NodeAPI?retryWrites=true&w=majority&appName=BackendDB"
  )
  .then(() => {
    console.log("Connected to database!");
    app.listen(3000, () => {
      console.log("Server id running on port 3000");
    });
  })
  .catch(() => {
    console.log("Connection failed");
  });
