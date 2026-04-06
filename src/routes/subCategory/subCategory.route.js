const express = require('express');
const route = express.Router();
const subCategoryController = require('../../controllers/subcategory/subCategory.controller');
const multer = require('multer');
const { storage } = require('../../middleware/storage.middleware');

const upload = multer({ storage });

route.post('/add-sub-category', upload.single('subCategory_image'), subCategoryController.addSubCategory);

route.get('/get-all-sub-categories', subCategoryController.getAllSubCategories);

route.patch('/update-sub-category/:id', upload.single('subCategory_image'), subCategoryController.updateSubCategory);

route.delete('/delete-sub-category', subCategoryController.deleteSubCategory);

module.exports = route;