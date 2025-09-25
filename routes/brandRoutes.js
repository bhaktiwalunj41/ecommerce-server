const express = require('express');
const brandController = require('../controller/brandController');

const router = express.Router();

router.get("/getAllBrand",brandController.getAllBrands);
router.get("/getBrandById/:ID",brandController.getBrandById);
router.post("/createBrand",brandController.createBrand);
router.put("/updateBrand/:ID",brandController.updateBrand);
router.delete("/deleteBrand/:ID",brandController.deleteBrand)

module.exports = router;