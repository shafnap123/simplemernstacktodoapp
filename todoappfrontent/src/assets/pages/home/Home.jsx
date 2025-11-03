import { useState } from "react";
import axios from "axios";


import "./Home.css";
 import { FaEdit } from 'react-icons/fa'
 import { MdDelete } from 'react-icons/md'
import { useEffect } from "react";
import { FaCheck } from 'react-icons/fa';
import { MdClose } from 'react-icons/md';


export function Home() {
  const todoinfo = [
     { text: "read a book" },
    { text: "make a presentation" }
  

   ];
     const [text,settext]=useState("")
       const [editIndex, setEditIndex] = useState(null);        
  const [editedText, setEditedText] = useState("");   
 
     const [render,setrender]=useState([])
     const [refresh,setRefresh]=useState(true)
     console.log(render)
     useEffect(()=>{
      axios.get("http://localhost:3000/todofind" ).then((res)=>{
        console.log(res.data)
        setrender(res.data)
          
        
      })
     },[refresh])
function getvalues(){
  
  axios.post('http://localhost:3000/text',{text:text}).then((res)=>{
    alert("sucess")
   setRefresh(!refresh)
    

    
  })
  .catch((err)=>{
    console.log(err,'error')
    alert("error")
  })
}
function startEdit(index, currentText) {
  setEditIndex(index);
  setEditedText(currentText);
        
   
}
function deleteTask(todoid){
  axios.get(`http://localhost:3000/deletetodo?todoid=${todoid}`).then((res)=>{
    console.log("delete product",res.data)
    setRefresh(!refresh)
     
    
  })
      .catch(err => {
      console.error("Delete error", err);
    });
}

function edittext(id){
    axios.post(`http://localhost:3000/editedtodo?id=${id}`,{ editedText:editedText}).then((res)=>{
      alert("edited")
       setRefresh(!refresh)
       setEditIndex("")
      


    })
     .catch((err)=>{
    console.log(err,'error')
    alert("error")
  })
}
  return (
    <main>
      <div className="taskmanager">
        <h1>Task Manager</h1>

        <div className="input-btn-wrapper">
          <input type="text" placeholder="What needs to be done?" value={text} 
  onChange={(e) => settext(e.target.value)} />
          <button onClick={getvalues}>Add Task</button>
        </div>
      </div>

      <div className="tasks">
        {/* {render.map((item, index) => (
          <div className="task-item" key={index}>

            
            
            <input type="text" value={item.text}  onChange={(e) => settext(e.target.value)} />
            <div className="icon">
            < FaEdit className="edit" />
           <MdDelete className="delete"/> 
           </div>
          </div> */}
        {/* ))} */}
        <div className="tasks">
        {render.map((item, index) => (
          <div className="task-item" key={index}>
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                />
                <div className="icon">
               < FaCheck onClick={() => edittext(item._id)}/>
               <MdClose onClick={() => {
        setEditIndex(null);
        setEditedText("");
      }} /> 
      
                 
                </div>
              </>
            ) : (
              <>
                <input type="text" value={item.text} readOnly />
                <div className="icon">
                  <FaEdit className="edit" onClick={() => startEdit(index, item.text)} />
                  <MdDelete className="delete" onClick={() => deleteTask(item._id)} />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      </div>
    </main>
  );
}
