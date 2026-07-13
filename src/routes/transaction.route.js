import { Router } from "express";
import {
    authmiddleware,
}from "../middleware/auth.middleware.js"
import { createtransaction } from "../controllers/transaction.controllers.js";

const transactionroute=Router();


transactionroute.route("/").post(authmiddleware,createtransaction)


export default transactionroute;