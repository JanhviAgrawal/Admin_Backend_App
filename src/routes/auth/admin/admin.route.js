const express = require('express');
const { registerAdmin, loginAdmin, forgotPassword, verifyOTP, newPassword, fetchAllAdmin, deleteAdmin, updateAdmin, activeOrInActiveAdmin, adminProfile, changePassword } = require('../../../controller/auth/admin/admin.controller');
const adminRoute = express.Router();

adminRoute.post('/register', registerAdmin);
adminRoute.post('/login', loginAdmin);
adminRoute.post('/forgot-password', forgotPassword);
adminRoute.post('/verify-otp', verifyOTP);
adminRoute.post('/new-password', newPassword);


// REST API
adminRoute.get('/' ,fetchAllAdmin);
adminRoute.delete('/', deleteAdmin);
adminRoute.patch('/:id', updateAdmin);
adminRoute.put('/', activeOrInActiveAdmin);
adminRoute.get('/profile', adminProfile);

adminRoute.post('/change-password', changePassword);

module.exports = adminRoute;