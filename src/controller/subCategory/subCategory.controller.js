const statusCode = require('http-status-codes');
const moment = require('moment');
const SubCategoryService = require('../../services/subcategory/subCategory.service');
const { MSG } = require("../../utils/msg");
const { errorResponse, successResponse } = require("../../utils/response");

const subCategoryService = new SubCategoryService();

module.exports.addSubCategory = async (req, res) => {
    try {
        if (!req.admin) {
            return res.status(statusCode.UNAUTHORIZED).json(errorResponse(statusCode.UNAUTHORIZED, true, MSG.UNAUTHORIZED_ACCESS));
        }

        const subCategoryExists = await subCategoryService.fetchSingleSubCategory({ subCategory_name: req.body.subCategory_name, isDelete: false });
        if (subCategoryExists) {
            return res.status(statusCode.BAD_REQUEST).json(errorResponse(statusCode.BAD_REQUEST, true, "Sub-Category already exists"));
        }

        req.body.subCategory_image = req.file ? req.file.path : "";
        req.body.isActive = true;
        req.body.isDelete = false;
        req.body.created_at = moment().format('DD/MM/YYYY, h:mm:ss A');
        req.body.updated_at = moment().format('DD/MM/YYYY, h:mm:ss A');

        const newSubCategory = await subCategoryService.insertSubCategory(req.body);
        return res.status(statusCode.CREATED).json(successResponse(statusCode.CREATED, false, "Sub-Category created successfully", newSubCategory));

    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.getAllSubCategories = async (req, res) => {
    try {
        const subCategories = await subCategoryService.fetchAllSubCategories({ isDelete: false });
        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, "Sub-Categories fetched successfully", subCategories));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.updateSubCategory = async (req, res) => {
    try {
        if (!req.admin) return res.status(statusCode.UNAUTHORIZED).json(errorResponse(statusCode.UNAUTHORIZED, true, MSG.UNAUTHORIZED_ACCESS));

        const subCategory = await subCategoryService.fetchSingleSubCategory({ _id: req.params.id, isDelete: false });
        if (!subCategory) return res.status(statusCode.NOT_FOUND).json(errorResponse(statusCode.NOT_FOUND, true, "Sub-Category not found"));

        if (req.file) req.body.subCategory_image = req.file.path;
        req.body.updated_at = moment().format('DD/MM/YYYY, h:mm:ss A');

        const updated = await subCategoryService.updateSubCategory(req.params.id, req.body);
        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, "Sub-Category updated successfully", updated));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};

module.exports.deleteSubCategory = async (req, res) => {
    try {
        if (!req.admin) return res.status(statusCode.UNAUTHORIZED).json(errorResponse(statusCode.UNAUTHORIZED, true, MSG.UNAUTHORIZED_ACCESS));

        const deleted = await subCategoryService.updateSubCategory(req.query.id, { isDelete: true, isActive: false });
        return res.status(statusCode.OK).json(successResponse(statusCode.OK, false, "Sub-Category deleted successfully", deleted));
    } catch (err) {
        return res.status(statusCode.INTERNAL_SERVER_ERROR).json(errorResponse(statusCode.INTERNAL_SERVER_ERROR, true, err.message));
    }
};