import express from 'express';
import {
    authmiddleware
} from "../middleware/auth.middleware.js"

const accountrouter=express.Router();

/**
 * post ->/api/v1/accounts/
 * create new account
 * protected route 
 * 
 */

accountrouter.route("/").post(authmiddleware)


export default accountrouter;