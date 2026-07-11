import { Router } from "express";
import {
    authmiddleware,
    authnmiddleware
}from "../middleware/auth.middleware.js"

const transactionroute=Router();


transactionroute.route("/").post(authmiddleware,)