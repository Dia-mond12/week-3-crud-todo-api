require ("dotenv").config();

const express = require('express');

const app = express();

//body parsing middeware
app.use(express.json());

let todos = [
    { id: 1, task: 'Learn Node.js', completed: false},
    { id: 2, task: 'Build CRUD API', completed: false},
];

app.get('/todos', (req, res)=> {
    res.status(200).json(todos); // send array as JSON
});
app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (todo) {
        res.status(200).json(todo);
 }else {
    res.status(404).json({message: "Todo not found"});
}
})

app.post('/todos', (req,res) =>{
// If the 'task' name is missing, stop and show an error
    if (!req.body.task) {return res.status(400).json({ error:"Task field is required"});
}
// If task is there, create the new todoS
const newTodo = {id: todos.length + 1, ...req.body};
todos.push(newTodo);
res.status(201).json(newTodo);
})

app.patch('/todos/:id', (req, res) => {
    const todo =todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    Object.assign(todo, req.body); //Merge: e.g., {completed: true}
    res.status(200).json(todo);
})

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = todos.length;
    todos = todos.filter((t) => t.id !== id); //Array.filter() - non-destructive
    if (todos.length === initialLength)
        return res.status(404).json({ error: 'Not found' });
    res.status(204).send(); //Silent success
});

 app.get('/todos/active', (req,res) => {
    res.json (todos.filter(t => t.completed === false));
    
});
app.get('/todos/:id', (req,res) => {
const id = parseInt(req.params.id);
const todo = todos.find(t => t.id === id);
if (todo) {
    res.status(200).json(activeTodo);
} else {
    res.status(404).json({ message: "Todo not found"});
}
});

    app.use((err,req,res,next) => {
    res.status(500).json({error: 'Server error' });
})
const PORT = process.env.PORT

app.listen(PORT, () =>{
    console.log(`App is listening on Port ${PORT}`);
})