import {Router} from 'express';
const authrouter=Router();

import { loginuser,
         registeruser,
         logoutuser } from '../controllers/auth.controllers.js';
import {authmiddleware} from '../middleware/auth.middleware.js';

authrouter.route('/register').post(registeruser);
authrouter.route('/login').post(loginuser);

authrouter.route('/logout').post(authmiddleware,logoutuser)

// ab is router ko export kr dete hai 

export default authrouter