import asyncHandler from "../utils/asyncHandler.js";


export const registration = asyncHandler((req, res) => {
    res.status(200).json({
        success: true,
        message: 'Registration endpoint is working'
    });
})

export const login = asyncHandler((req, res) => {
    res.status(200).json({
        success: true,
        message: 'Login endpoint is working'
    });
})