const router = require("express").Router();
// const user = require("../models/user");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const verifytoken = require("./authentication");




const SECRET_KEY = "UTKARSH123";



    // Signup route
    router.post("/signup",async (req,res)=>{
        try{
            const {username,email,password,role} = req.body;

            const hashpswd = await bcrypt.hash(password,10) ;
            const newUser = new User({username,email,password : hashpswd,role : role});

            await newUser.save();
            res.status(201).json({message :"user created succesfully"});

        }
        catch(err){
            res.status(500).json({message:"something went wrong"});
        }
        

    });


// 


router.post("/login",async(req,res)=>{
    try{
        const{username,password}=req.body;
        const existingUser = await User.findOne({username});
        
    
        
        if(!existingUser){
            return res.status(400).json({message:"User not found"});
            
        }else{
            
            const ismatch = await bcrypt.compare(password,existingUser.password);
                if(ismatch){
                const payload = {
                        userId: existingUser._id,
                        username: existingUser.username,
                        role: existingUser.role,
                    };
                    const token = jwt.sign(payload,SECRET_KEY,{expiresIn:"1h"});
                    
                    
                    return res.status(200).json({role:existingUser.role,token:token,success:true,message:"login succesfully"});
                }
                else{
                    return res.status(400).json({message:"wrong credentials"});
                }
            
        }

    }catch{
        res.status(500).json({message:"Internal server error"});
    }
});


router.get("/profile_info",verifytoken,async (req,res)=>{

    const all_data = req.user;
    console.log(all_data);


    
    res.json({message:"profile info",all_data})
})

module.exports = router;
