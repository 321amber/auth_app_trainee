import express from "express";
import db from "../lib/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const router = express.Router();


router.post("/register",async (req,res)=>{
    const {username, email, password} = req.body;
    const query = "INSERT INTO users(username, email, password) VALUES($1, $2, $3) RETURNING *";
    try{
        const {rows} = await db.query("SELECT * FROM users WHERE email = $1",[email]);
        if(rows.length>0){
           return res.status(409).json({message: "user already existed"});
        }
        console.log(rows);
        
        const hashPassword = await bcrypt.hash(password,10);
        const response = await db.query(query, [username, email, hashPassword]);
        console.log(response);
        
        res.status(200).json({message: "user saved successfully"})
        
    }catch(error){
        res.status(500).json({message:error})    
        console.log(error);
          
    }
    
})

router.post("/login",async (req,res)=>{
    const {email, password} = req.body;
    try{
        const rows = (await db.query("SELECT * FROM users WHERE email = $1",[email])).rows;
        if(rows.length===0){
           return res.status(404).json({message: "user not existed"});
        }
        console.log(rows);
        
        const isMatch = await bcrypt.compare(password, rows.password);
        if(!isMatch){
            return res.status(401).json({message: "wrong password"});
        }

        const token = Jwt.sign({id:rows.id}, process.env.JWT_KEY,{expiresIn:"3h"});
        
        res.status(201).json({token:token})
        
    }catch(error){
        res.status(500).json({message:error})    
        console.log(error);
          
    }
    
})

const verifyToken = async (req,res, next)=>{
    try{
        const token = req.headers["Authorization"].split(' ')[1];
        if(!token){
            return res.status(403).json({message:"token not provided"});
        }

        const decoded = jwt.verify(token, process.env.JWT_KEY);
        req.userId = decoded.id;
        next();
        }catch(error){
        res.status(500).json("server error")
    }
}

router.get("/home",verifyToken,async (req,res)=>{
    try{
        const {rows} = await db.query("SELECT * FROM users WHERE id = $1",[req.userId]);
        if(rows.length===0){
           return res.status(404).json({message: "user not existed"});
        }
        return res.status(201).json({user:rows});
    }catch(error){
        return res.status(500).json({message:"server error"})
    }
})

export default router;