import express from "express";
import { login, register } from "../controller/auth.js";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const router = express.Router();

// router.get("/",(req,res)=>{
//     res.send("Hello, this is auth endpoint")
// })

router.post("/register",register)
router.post("/login",login)


export default router;
