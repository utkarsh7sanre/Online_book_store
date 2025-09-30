const mongoose = require('mongoose');
const { type } = require('os');

const order = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
    },
    status:{
        type: String,
        default: 'Order Placed',
        enum:['Order Placed', 'out for delivery','delivered','cancelled'],
    },
},
{timeseries: true}
);

models.exports = mongoose.model("order",order)