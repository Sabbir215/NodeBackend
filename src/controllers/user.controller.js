import 'dotenv/config';
import { fullName } from "../helpers/beautify.js";
import sendEmail from "../helpers/email.send.js";
import { sendSms } from "../helpers/bulksmsbd.js";
import userModel from "../models/user.model.js";
import regVerTem from "../templates/registration.verify.js";
import apiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import validateUser from "../validations/user.validation.js";



export const registration = async (req, res) => {
    const userData = req.body;
    await validateUser(req);
    // Save user to database
    const user = await new userModel(userData).save()
    // Send welcome email
    await sendEmail(user.email, `${process.env.BRAND_NAME} Verification`, regVerTem(
        process.env.BRAND_NAME,
        fullName(user.firstName, user.lastName),
        user.generateOtp(),
        user.generateVerificationLink()
    ));
    apiResponse.sendSuccess(res, 201, 'User registered successfully! Please check your email to verify your account.', user);
}

// export const registration = asyncHandler((req, res) => {
//     res.status(200).json({
//         success: true,
//         message: 'registration endpoint is working'
//     });
// })


export const login = asyncHandler((req, res) => {
    res.status(200).json({
        success: true,
        message: 'Login endpoint is working'
    });
})