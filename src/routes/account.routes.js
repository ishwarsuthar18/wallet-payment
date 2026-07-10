import express from 'express';
import {
    authmiddleware
} from "../middleware/auth.middleware.js"
import {
    createAccountcontroller
} from '../controllers/account.controllers.js'

const accountrouter=express.Router();

/**
 * post ->/api/v1/accounts/
 * create new account
 * protected route 
 * 
 */

accountrouter.route("/").post(authmiddleware,createAccountcontroller)


export default accountrouter;