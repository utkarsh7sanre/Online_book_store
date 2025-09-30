const jwt= require("jsonwebtoken");
const SECRET_KEY ="UTKARSH123";

const verifytoken = (req,res,next)=>{
    authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if(!token){
        return res.status(401).json({message:"token not provided"});
    }
    jwt.verify(token,SECRET_KEY,(err,user)=>{
        if(err){
            return res.status(403).json({message:"Forbidden"});
        }
        req.user = user;
        next();
    })
};


module.exports = verifytoken;

