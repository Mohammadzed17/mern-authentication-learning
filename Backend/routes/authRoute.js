import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.post("/register", async (req,res) =>{
    try{
        // retrive the data
        const {name, email, password} = req.body;

        // validation
       
        if(typeof name !== "string" || typeof email !== "string" || typeof password !== "string" ||
            !name.trim() || !email.trim() || !password.trim()){
                return res.status(400).json({
                    message: "valid credentials are required"
                })
            }

        // validating email 
        const normalizedEmail = email.trim().toLowerCase();

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)){
            return res.status(400).json({
                message: "Invalid Email Credential"
            })
        }

        // validating password

        if(password.length < 8 || Buffer.byteLength(password,"utf-8") > 72){
            return res.status(400).json({
                message: "Password must be at least 8 characters and at most 72 bytes"
            })
        }

        // checking email alredy exist or not

        const existingEmail = await User.findOne({email: normalizedEmail});

        if(existingEmail){
            return res.status(409).json({
                message: "Email already exist"
            })
        }

        // hasing a password

        const hashedPassword = await bcrypt.hash(password,12);

        // Create User

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        // safe response

        return res.status(201).json({
            message: "User Created Successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    }
    catch(error){
        if(error.code === 11000){
            return res.status(409).json({
                message: "Email Already Exist"
            });
        }
        console.error(error.message);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

export default router