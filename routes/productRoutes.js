const express = require('express');
const productController = require('../controller/productController');
// const { route } = require('./categoryRoutes');

const router = express.Router()

router.get('/getAllproducts',productController.getAllProducts)
router.get('/getProductsById/:ID', productController.getProductById)
router.post('/createProduct', productController.createProduct)
router.put('/updateProduct/:ID', productController.updateProduct)
router.delete('/deleteProduct/:ID', productController.deleteProduct)

module.exports = router;