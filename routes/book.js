const router = require("express").Router();
const User = require("../models/user");
const Book = require("../models/book")

const verifytoken = require("./authentication");
const { models } = require("mongoose");

router.post("/add-book", verifytoken, async (req, res) => {
  try {
    console.log(req.user.role)
    if(req.user.role === "admin"){
        console.log("utjarsg")
        const book = new Book({
            url: req.body.url,
            title: req.body.title,
            author: req.body.author,   
            price: req.body.price,
            desc: req.body.desc,
            language: req.body.language,
        })
        console.log(book)

        await book.save();
        res.json({ message: "Book added successfully!" });
     }
    else{
        res.json({message:"you don't have the access to the admin portal"})
    }
    
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});



router.put("/update-book",verifytoken,(req,res)=>{
    const{bookid} = req.headers;
    console.log(bookid);
})






module.exports = router;