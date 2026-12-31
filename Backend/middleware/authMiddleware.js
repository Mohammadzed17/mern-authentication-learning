import jwt from "jsonwebtoken";

function authMiddleware(req,res,next){
    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    const parts = authHeader.trim().split(/\s+/);

    if(parts.length !== 2 || parts[0].toLowerCase() !== "bearer" || !parts[1]){
        return res.status(401).json({
            message: "Authentication required"
        })
    }

    const token = parts[1];

    try{
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {algorithms: ["HS256"]}
        );

        if ( typeof decoded.userId !== "string"  || !/^[0-9a-fA-F]{24}$/.test(decoded.userId)){
            return res.status(401).json({
                message: "Invalid token payload"
            })
        }

        req.user = {
            id: decoded.userId
        }
    }
    catch(error){
        console.error(error.message);

        if(error.name === "TokenExpiredError"){
            return res.status(401).json({
                message: "Token has expired"
            });
        }

        if(error.name === "JsonWebTokenError" || error.name ===  "NotBeforeError"){
            return res.status(401).json({
                message: "Invalid Token"
            });
        }

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }
    next();
}

export default authMiddleware