import mongoose from "mongoose";


const signschema = new mongoose.Schema({
    full_name: {
        type: String,
        required: true
    },
    email_address: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    confirm_password: {
        type: String,
        required: true
    }
},
{timestamps: true})

const signModel = mongoose.model('sign', signschema)

export default signModel