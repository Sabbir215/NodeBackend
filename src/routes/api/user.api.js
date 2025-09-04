import express from 'express';
import { login, registration } from '../../controllers/user.controller.js';
const _ = express.Router();

_.route('/registration').get(registration);
_.route('/login').get(login);


export default _;
