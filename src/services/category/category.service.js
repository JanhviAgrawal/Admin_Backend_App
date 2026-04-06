const SubCategory = require('../../model/subCategory.model');

module.exports = class SubCategoryService {
    async insertSubCategory(body) {
        try {
            return await SubCategory.create(body);
        } catch (err) {
            console.log("Insert SubCategory Error: ", err);
            throw err;
        }
    }

    async fetchAllSubCategories(query = {}) {
        try {
            return await SubCategory.find(query).populate('category_id');
        } catch (err) {
            console.log("Fetch All SubCategories Error: ", err);
            throw err;
        }
    }

    async fetchSingleSubCategory(query, isLean = true) {
        try {
            return isLean ? await SubCategory.findOne(query).populate('category_id').lean() : await SubCategory.findOne(query).populate('category_id');
        } catch (err) {
            console.log("Fetch Single SubCategory Error: ", err);
            throw err;
        }
    }

    async updateSubCategory(id, body) {
        try {
            return await SubCategory.findByIdAndUpdate(id, { $set: body }, { new: true });
        } catch (err) {
            console.log("Update SubCategory Error: ", err);
            throw err;
        }
    }

    async deleteSubCategoriesByCategory(categoryId) {
        try {
            return await SubCategory.updateMany(
                { category_id: categoryId }, 
                { $set: { isDelete: true, isActive: false } }
            );
        } catch (err) {
            console.log("Bulk Delete Sub-Category Error: ", err);
            throw err;
        }
    }
}