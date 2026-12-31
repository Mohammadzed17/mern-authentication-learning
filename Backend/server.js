import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import authRoute from "./routes/authRoute.js"
import 'dotenv/config';
import cors from "cors";

const app = express();
const port = process.env.PORT;

app.use(cors({
    origin: process.env.FRONTEND_URL
}));

app.use((req,res,next) =>{
    console.log(`${req.method} ${req.path} ${new Date().toLocaleTimeString()}`);
    next();
});

async function main(){
    if(!process.env.JWT_SECRET || !process.env.JWT_EXPIRES_IN){
        throw new Error("JWT configuration is missing");
    }

    await mongoose.connect(process.env.MONGODB_URL);

    app.listen(port, () =>{
    console.log(`server is listening on port: ${port}`);
});
}

main().then(() => console.log("connection successful"))
.catch(err => {
    console.log(err);
    process.exit(1);
}
);

app.use(express.json());

app.use("/api/auth",authRoute);

app.get("/*splat",(req,res) =>{
    res.send("404- Not Found");
});


