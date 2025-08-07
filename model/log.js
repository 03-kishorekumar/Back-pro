import mongoose from "mongoose";

const logschema = new mongoose.Schema({
    email:{
        type: String,
        required: true
    },
    password : {
        type: String,
        required: true
    }
},
{timestamps: true})

const logModel = mongoose.model('log', logschema)

export default logModel