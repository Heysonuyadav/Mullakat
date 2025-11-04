import mongoose, { Schema } from "mongoose";

const messageSchema = new mongoose.Schema({
    receiver:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        require:true

    },
    sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required: true
    },
     text:{
        type:String
     }
},{
    timestamps:true

})

const messageModel = mongoose.model("message",messageSchema)

export default messageModel;