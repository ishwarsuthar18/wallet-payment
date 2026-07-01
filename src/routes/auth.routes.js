import {Router} from 'express';
const router=Router();
import { registeruser } from '../controllers/auth.controllers.js';

router.route('/register').post(registeruser);

// ab is router ko export kr dete hai 

export default router