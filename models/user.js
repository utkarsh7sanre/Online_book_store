const mongoose = require('mongoose');
const { type } = require('os');
const { ref } = require('process');

const user = new mongoose.Schema({
    username:{
        type: String,
        required: true,
    } ,
    email:{
        type: String,
        required: true,
        unique: true,
    } ,
    password:{
        type: String,
        required: true,
    } ,
    role:{
        type: String,
        enum: ['user', 'admin'],
    },

    favourites:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'books',
        
    }],
      carts:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'cart',
        default: [],
    }],

    orders:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'order'
    }],
    
    },
    {timestamps:true}
);
module.exports = mongoose.model('user', user);