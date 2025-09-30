const router = require("express").Router();
const Book = require("../models/book");
const User = require("../models/user");
const verifytoken = require("../routes/authentication");


router.post("/:bookId",verifytoken,async (req,res)=>{
  try{
    const userId = req.user.userId
    console.log(req.user);
    const bookId = req.params.bookId.trim();
    
    const book =  await Book.findById(bookId);
 

    if(!book){
      return res.status(404).json({message:"Book not found"});
    }

    const user = await User.findById(userId);

    if(user.favourites.includes(bookId)){
      return res.status(400).json({message:"Book is already in favourite"});
    }

    user.favourites.push(bookId);
    await user.save();

    return res.status(200).json({message:"added succesfully"});

  // }catch(err){
  //   return res.status(500).json({message:"something went wrong",error : err});
  // }
  } catch (err) {
  console.error("Error in /favbook route:", err); // log full error
  return res.status(500).json({
    message: "Something went wrong",
    error: err.message,
    stack: err.stack   // for debugging
  });
}


})

module.exports = router;
