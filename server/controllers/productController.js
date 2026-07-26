const Product = require('../models/Product')

async function getProducts(req, res){
    try{
        const products = await Product.find()
        res.json(products)
    }

    catch (error){
        res.status(500).json({message: error.message})
    }
}

async function createProduct(req,res){{
    try{
        const product = new Product(req.body)
        const savedProduct = await Product.save()
        res.status(201).json(savedProduct)
    }

    catch(error){
        res.status(400).json({message: error.message})
    }
}}

module.exports = { getProducts, createProduct }