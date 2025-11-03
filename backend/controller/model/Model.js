import mongoose from "mongoose";
const todoSchema=new mongoose.Schema({
    text:{
        type:String,
        required:true
    },
   isdelete:{
    type:Boolean,
    default:false
   }

})
 const todomodel=mongoose.model("todo",todoSchema)
 export{
    todomodel
 }