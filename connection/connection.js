const mongoose = require('mongoose');

const connection  = async()=>{
    try{
        await mongoose.connect("mongodb://localhost:27017/BookStore");
        console.log('Connected to MongoDB');
    }
    catch(error){
        console.log('Error in conncetion:');
    }
};

connection();
