const express = require('express');
const {
    registerUser,
    loginUser,
    forgotPassword,
    verifyOTP,
    newPassword,
    fetchAllUser,
    deleteUser,
    updateUser,
    activeOrInActiveUser,
    userProfile,
    changePassword
} = require('../../../controller/auth/user/user.controller');

const { authMiddleware } = require('../../../middleware/auth.middleware');

const userRoute = express.Router();

userRoute.post('/register', registerUser);
userRoute.post('/login', loginUser);
userRoute.post('/forgot-password', forgotPassword);
userRoute.post('/verify-otp', verifyOTP);
userRoute.post('/new-password', newPassword);

userRoute.get('/', authMiddleware, fetchAllUser);
userRoute.delete('/', authMiddleware, deleteUser);
userRoute.patch('/', authMiddleware, updateUser);
userRoute.put('/', authMiddleware, activeOrInActiveUser);

userRoute.get('/profile', authMiddleware, userProfile);
userRoute.post('/change-password', authMiddleware, changePassword);

module.exports = userRoute;