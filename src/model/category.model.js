const mongoose = require('mongoose');

const categorySchema = mongoose.Schema({
    category_name:{
        type: String,
        required: true
    },
    category_image:{
        type: String,
        required: true
    },
    isActive: {
        type: Boolean,
        required: true
    },
    isDelete: {
        type: Boolean,
        required: true
    },
    created_at: {
        type: String,
        required: true
    },
    updated_at:{
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Category', categorySchema, 'Category');