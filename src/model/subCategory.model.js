const mongoose = require('mongoose');

const subCategorySchema = mongoose.Schema({
    subCategory_name: {
        type: String,
        required: true
    },
    subCategory_image: {
        type: String,
        required: true
    },
    category_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    isDelete: {
        type: Boolean,
        default: false
    },
    created_at: {
        type: String,
        required: true
    },
    updated_at: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('SubCategory', subCategorySchema, 'SubCategory');