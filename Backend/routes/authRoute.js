import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import authMiddleware from "../middleware/authMiddleware.js";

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

router.post("/login", async (req,res) =>{

    try{

    const {email, password} = req.body ?? {};

    // validate data 

    if(typeof email !== "string" || typeof password !== "string" 
        || !email.trim() || !password.trim()){
            return res.status(400).json({
                message: "Valid Email and Password are required"
            });
        }
    
    const normalizedEmail = email.trim().toLowerCase();

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || Buffer.byteLength(password,"utf-8") > 72){
        return res.status(400).json({
            message: "Invalid Input"
        });
    }

    // retrive user

    const user = await User.findOne({email: normalizedEmail}).select("+password");

    if(!user){
        return res.status(401).json({
            message: "Invalid Email or Password"
        });
    }
    
    // check password

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        return res.status(401).json({
            message: "Invalid Email or Password"
        });
    }

    // Creating a token / Signed JWT 

    const token = jwt.sign(
        {userId: user._id.toString()},
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );

    // sending safe response 

    res.status(200).json({
        message: "Login Successful",
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    });
    }
    catch(error){
        console.error(error.message);

        return res.status(500).json({
            message: "Internal server error"
        })
    }

});

router.get("/profile", authMiddleware, async (req,res,next) =>{

    try{
        const user = await User.findById(req.user.id).select("name email");

        if(!user){
            return res.status(401).json({
                message: "User no longer exist"
            });
        }

        res.status(200).json({
            message: "Successfully retrived Profile Data",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })
    }
    catch(error){
        console.error(error.message);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
})
export default router