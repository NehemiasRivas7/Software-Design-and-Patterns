// Diseñar los endpoints RESTful para un sistema de tareas
import express from "express";

const app = express();
app.use(express.json());

let tasks = [
    {
        id: "1",
        registerHour: "23:59",
        assigned: "Ema",
        weigth: 45,
        description: "Study classes 4 and 5 of DDA",
        title: "Study DDA"
    },
    {
        id: "2",
        registerHour: "13:59",
        assigned: "Alex",
        weigth: 30,
        description: "Complete the DDA assignment",
        title: "Complete DDA Assignment"
    },
    {
        id: "3",
        registerHour: "09:00",
        assigned: "Jordan",
        weigth: 20,
        description: "Review the DDA lecture notes",
        title: "Review DDA Notes"
    }

];
// GET all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks)
})

// GET one task by id
app.get("/tasks/:id", (req, res) => {
    const task = tasks.find(t=>t.id === req.params.id);

    if (!task) return res.status(404).json({
        mensaje: "Task not found"
    })

    res.json(task)
})

// ADD a task
app.post("/tasks", (req, res) => {

    const newTask = {
        id: new Date().toISOString(),
        registerHour: new Date().toLocaleTimeString(),
        assigned: req.body.assigned,
        weigth: req.body.weigth,
        description: req.body.description,
        title: req.body.title
    }

    if (!req.body.title || !req.body.assigned) return res.status(400).json({
        mensaje: "Datos incompletos"
    })

    tasks.push(newTask);

    res.status(201).json(newTask)


})

// UPDATE a task
app.patch("/tasks/:id", (req, res) => {

     const task = tasks.find(t=>t.id === req.params.id);

      if (!task) return res.status(404).json({
        mensaje: "Task not found"
    })

    Object.assign(task, req.body);

    res.status(200).json(task);

})

// Delete a task
app.delete("/tasks/:id", (req, res) => {
    const task = tasks.find(t=>t.id === req.params.id);

      if (!task) return res.status(404).json({
        mensaje: "Task not found"
    })

    tasks = tasks.filter(t => t.id !== req.body.id)

    res.status(200).json(task)
})

// BATCH, create tasks
app.post("/tasks/batch", (req, res) => {

    const {tasks: newTasks} = req.body;

    if (!Array.isArray(newTasks) || newTasks.length === 0) return res.status(400).json({
        mensaje: "Manda un array"
    })

    const allNewTasks = newTasks.map((t, i) => (
        {
        id: new Date().toISOString() + i,
        ...t
    }
    ));

    tasks.push(...allNewTasks);
    res.status(201).json(allNewTasks)
})
// Batch, delete a task
app.delete("/tasks/delete/batch", (req, res) => {

    const {tasksIds} = req.body;

    if (!Array.isArray(tasksIds) || tasksIds.length === 0) return res.status(400).json({
        mensaje: "Manda un array de índices"
    })

    const eliminatedTasks = [];

    tasksIds.map((task) => {
        const taskObject = tasks.find(t=>t.id === task);
        if (!taskObject) {
            eliminatedTasks.push({
                Noencontrada: `Id ${task} no encotrado`}
            )
        } else {
        eliminatedTasks.push(taskObject)
        }
    })


    const taskRn = tasks.length;
    tasks = tasks.filter(t => !tasksIds.includes(t.id));
     const tasksEliminated = taskRn - tasks.length;

    res.status(200).json({
        mensaje: `${tasksEliminated} tasks eliminated rightly`,
        tareasEliminadas: eliminatedTasks
    })
});


app.listen(3000, () => {
    console.log("App corriendo en servidor local localhost:3000");
})



