import {Router} from 'express';
const authrouter=Router();

import { loginuser,
         registeruser } from '../controllers/auth.controllers.js';

authrouter.route('/register').post(registeruser);
authrouter.route('/login').post(loginuser);

authrouter.route('/logout').post(middleware,logoutuser)

// ab is router ko export kr dete hai 

export default authrouter