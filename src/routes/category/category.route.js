const express = require('express');
const route = express.Router();
const categoryController = require('../../controllers/category/category.controller');
const multer = require('multer');
const { storage } = require('../../middleware/storage.middleware');

const upload = multer({ storage });

route.post('/add-category', upload.single('category_image'), categoryController.addCategory);

route.get('/get-all-categories', categoryController.getAllCategories);

route.patch('/update-category/:id', upload.single('category_image'), categoryController.updateCategory);

route.delete('/delete-category', categoryController.deleteCategory);

module.exports = route;