const statusCode = require('http-status-codes');
const moment = require('moment');
const CategoryService = require('../../services/category/category.service');
const { MSG } = require("../../utils/msg");
const { errorResponse, successResponse } = require("../../utils/response");

const categoryService = new CategoryService();

module.exports.addCategory = async (req, res) => {
    try {
        if (!req.admin) {
            return res.status(statusCode.BAD_REQUEST).json(errorResponse(statusCode.BAD_REQUEST, true, MSG.UNAUTHORIZED_ACCESS));
        }

        const categoryExists = await categoryService.fetchCategory({ category_name: req.body.category_name, isDelete: false });
        if (categoryExists) {
            return res.status(statusCode.BAD_REQUEST).json(errorResponse(statusCode.BAD_REQUEST, true, "Category already exists"));
        }

        req.body.category_image = req.file ? req.file.path : "";
        req.body.isActive = true;
        req.body.isDelete = false;
        req.body.created_at = moment().format('DD/MM/YYYY, h:mm:ss A');
        req.body.updated_at = moment().format('DD/MM/YYYY, h:mm:ss A');

        const newCategory = await categoryService.insertNewCategory(req.body);
        return res.status(statusCode.CREATED).json(successResponse(statusCode.CREATED, false, MSG.CATEGORY_CREATE_SUCCESS, newCategory));

    } catch (err) {
        console.log("Add Category Error: ", err);
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.getAllCategories = async (req, res) => {
    try {
        const categories = await categoryService.fetchAllCategories({ isDelete: false });
        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, MSG.CATEGORY_FETCH_SUCCESS, categories));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.updateCategory = async (req, res) => {
    try {
        if (!req.admin) return res.status(statusCode.UNAUTHORIZED).json(errorResponse(statusCode.UNAUTHORIZED, true, MSG.UNAUTHORIZED_ACCESS));

        if (req.file) {
            req.body.category_image = req.file.path;
        }
        req.body.updated_at = moment().format('DD/MM/YYYY, h:mm:ss A');

        const updatedCategory = await categoryService.updateCategory(req.params.id, req.body);
        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, MSG.CATEGORY_UPDATE_SUCCESS, updatedCategory));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.deleteCategory = async (req, res) => {
    try {
        if (!req.admin) {
            return res.status(statusCode.UNAUTHORIZED).json(
                errorResponse(statusCode.UNAUTHORIZED, true, MSG.UNAUTHORIZED_ACCESS)
            );
        }

        const categoryId = req.query.id;

        const category = await categoryService.fetchCategory({ _id: categoryId, isDelete: false });
        if (!category) {
            return res.status(statusCode.NOT_FOUND).json(
                errorResponse(statusCode.NOT_FOUND, true, MSG.CATEGORY_NOT_FOUND)
            );
        }

        await categoryService.updateCategory(categoryId, {
            isDelete: true,
            isActive: false
        });

        await subCategoryService.deleteSubCategoriesByCategory(categoryId);

        return res.status(statusCode.OK).json(
            successResponse(statusCode.OK, false, "Category and all its sub-categories deleted successfully")
        );

    } catch (err) {
        console.log("Delete Category Error: ", err);
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(
            errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message)
        );
    }
};