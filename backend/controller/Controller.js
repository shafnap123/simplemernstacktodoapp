import { todomodel } from "./model/Model.js";





export const textadd=async(req,res)=>{
    try{

        const {text}=req.body;
       await todomodel.insertOne({
        text:text
       })
       console.log("sucess",text)
        res.status(201).json({ message: "Task added" });

    }
 
    catch(error){
        console.log("failed to create user",error)
            res.status(500).json({ error: "Failed to add task" });

    }
}

export const todofind=async(req,res)=>{
    try{
        const alltodoes =await todomodel.find({isdelete: false})
        console.log("success")
        res.json(alltodoes);


    }
    catch(error){
     console.log(error)
     res.json("failed")
    }

}

export const editedtodo=async(req,res)=>{
    try{
        const id=req.query.id
        console.log(id)
        const { editedText }=req.body;
        
        console.log(id)
        const response=await todomodel.updateOne(
            {
                _id:id
            },
            {$set: { text: editedText }}
        ).then((res)=>{
            console.log(res)
        }).catch((err)=>{
            console.log(err)
        })
        console.log(response,"???")
        res.send("data updated succesfully")

    }
    catch(error){
        console.log('data updated error',error)
        res.send("updated failed")

    }
}
export const deletetodo=async(req,res)=>{
    try{
        const todoid = req.query.todoid;
        console.log(todoid)
    const deletetodo=await todomodel.updateOne({_id:todoid},{$set:{isdelete:true}})
    res.json({deletetodo:deletetodo})
    console.log("deleted")
}
catch(error){
    console.log(error)
    res.send("failed")

}
}