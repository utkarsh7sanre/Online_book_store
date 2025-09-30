const router = require("express").Router();
const User = require("../models/user");
const Book = require("../models/book");
const verifytoken = require("../routes/authentication");

router.post("/carts/book_id",verifytoken,async (req,res)=>{
    try{
        const user_id = req.headers;
        const book_id = req.params;

        const book = Book.findById(book_id);

        if(!book){
            res.status(500).json({message:"book not found"});
        }

        const user = User.findById(user_id);

        if(!user){
            return res.status(500).json({message:"user not found"});
        }

        if(user.carts.include(book_id)){
           return res.status(500).json({message:"book already added"})
        }

        user.favourites.push(book_id);
        await user.save();

        return res.status(200).json({messgage:"added succesfully"});

    }catch(err){
        return res.status(404).json({message : "something went wrong"});
    }
})

module.exports = router;