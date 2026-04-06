const SubCategory = require('../../model/subCategory.model');

module.exports = class SubCategoryService {
    async insertSubCategory(body) {
        return await SubCategory.create(body);
    }

    async fetchAllSubCategories(query) {
        return await SubCategory.find(query).populate('category_id');
    }

    async fetchSubCategory(query) {
        return await SubCategory.findOne(query).populate('category_id');
    }

    async updateSubCategory(id, body) {
        return await SubCategory.findByIdAndUpdate(id, { $set: body }, { new: true });
    }
}