import { Router } from "express";
import {
    authmiddleware,
    authsystemusermiddleware
}from "../middleware/auth.middleware.js"
import { createtransaction } from "../controllers/transaction.controllers.js";

const transactionroute=Router();


transactionroute.route("/").post(authmiddleware,createtransaction)


// ek start me pya bhejne vaste 
// o to production me use ni vela 
// hn inme auth middleware bde use ni vela 
transactionroute.route("/system/initial-funds").post(authsystemusermiddleware,)


export default transactionroute;