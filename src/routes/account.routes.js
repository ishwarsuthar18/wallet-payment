import express from 'express';
import {
    authmiddleware
} from "../middleware/auth.middleware.js"
import {
    createAccountcontroller,
    getuseraccountscontroller,
    getaccountbalancecontroller
} from '../controllers/account.controllers.js'

const accountrouter=express.Router();

/**
 * post ->/api/v1/accounts/
 * create new account
 * protected route 
 * 
 */ 
accountrouter.route("/").post(authmiddleware,createAccountcontroller)


/**
 * get->api/v1/accounts/
 * 
 */
 accountrouter.route("/").get(authmiddleware,getuseraccountscontroller)

 accountrouter.route("/balance/:account").get(authmiddleware,getaccountbalancecontroller)

export default accountrouter;