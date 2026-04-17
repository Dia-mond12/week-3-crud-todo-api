const express = require("express");
const Joi = require("joi");
const cors = require("cors");
const logRequests = require("./Middle wares/logger");
const validateTodo = require("./Middle wares/validtor");
const errorhandler = require("./Middle wares/error handler");
const app = express();
//body parsing middeware
app.use(express.json());

app.use((req,res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} request to ${req.url}`);
next();
});

app.use(cors());
let todos = [
    { id: 1, task: 'Learn Node.js', completed: false},
    { id: 2, task: 'Build CRUD API', completed: false},
];

const todoSchema = Joi.object({
    task: Joi.string().min(3).required(),  
            completed: Joi.boolean().default(false) 
});

//Get Route
app.get('/todos', (req, res)=> {
    res.status(200).json(todos); // send array as JSON
});
app.get('/todos/:id', (req, res,next) => {
    try{
      const id = Number(req.params.id);  
    const todo = todos.find(t => t.id === id);
    if (todo) {res.status(200).json(todo);
 }else {
    res.status(404).json({message: "Todo not found"});
 }
} catch (err) {
    next(err); // Pass to global
    }
});

//Post Route
app.post('/todos', (req,res,next) => {
  try{
 const { error, value } = todoSchema.validate(req.body);
 if (error ) {
    return res.status(400).json({ error: error.details[0].message});
 }
 const newTodo = { id: todos.length + 1, ...value };
 todos.push(newTodo);
 res.status(201).json(newTodo);
} catch (error) {
next(error);
  }
});

//Patch Route
app.patch('/todos/:id', (req, res, next) => {
    try{
        const id = Number(req.params.id);
const todo =todos.find(t => t.id === id); 
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    const{ error, value } = todoSchema.validate(req.body);
    if (error) {
        return res.status(400).json({message:error.details[0].message });
    }
    Object.assign(todo, req.body); 
    res.status(200).json(todo);
    } catch (error){
        next(error);
    }
});

//Delete Route
app.delete('/todos/:id', (req, res, next) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter((t) => t.id !== id); //Array.filter() - non-destructive
    if (todos.length === initialLength)
        return res.status(404).json({ error: 'Not found' });
    res.status(204).send(); //Silent success
});

 

    app.use((err,req,res,next) => {
    res.status(500).json({error: 'Server error' });
})
const PORT = process.env.PORT|| 4000;

app.listen(PORT, () =>{
    console.log(`App is listening on Port ${PORT}`);
})