import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose';
import { deletetodo, editedtodo, textadd, todofind,  } from './controller/Controller.js';

const app = express();
const PORT = 3000;

mongoose.connect('mongodb://localhost:27017/tododb', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.error("MongoDB connection failed:", err));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));


app.post("/text",textadd)
app.get("/todofind",todofind)
app.post("/editedtodo",editedtodo)
app.get("/deletetodo", deletetodo)
app.listen(PORT, () => {
  console.log(`server running at http://localhost:${PORT}`);
});

