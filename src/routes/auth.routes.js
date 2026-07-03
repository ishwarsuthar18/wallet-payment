import {Router} from 'express';
const router=Router();
import { loginuser,
         registeruser } from '../controllers/auth.controllers.js';

router.route('/register').post(registeruser);
router.route('/login').post(loginuser);

// ab is router ko export kr dete hai 

export default router