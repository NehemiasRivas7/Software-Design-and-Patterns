//Expande el sistema de tareas añadiendo capacidades de consulta y una entidad relacionada (comentarios).
// -Filtrar tareas por asignado, peso o rango de fechas usando query params
// -Obtener tareas ordenadas (por peso, fecha) con paginación
// -CRUD completo de comentarios anidados dentro de una tarea: crear, listar, actualizar y eliminar un comentario específico
// -Mover una tarea a otro asignado (acción de negocio, no simple PUT)
import express from "express";

const app = express();
app.use(express.json());

let tasks = [
    {
        id: "1",
        registerHour: "23:59",
        assigned: "Ema",
        weight: 45,
        description: "Study classes 4 and 5 of DDA",
        title: "Study DDA",
        date: "2026-01-01",
        comments: [
            {
                id: "1",
                text: "It was hard"
            },
            {
                id: "2",
                text: "This was very easy to do when I started doing LOLOL"
            }
        ]
    },
    {
        id: "2",
        registerHour: "13:59",
        assigned: "Alex",
        weight: 30,
        description: "Complete the DDA assignment",
        title: "Complete DDA Assignment",
        date: "2026-01-15",
        comments: [
            {
                id: "1",
                text: "FUNNY"
            },
            {
                id: "2",
                text : "LMAO"
            }
        ]
    },
    {
        id: "3",
        registerHour: "09:00",
        assigned: "Jordan",
        weight: 30,
        description: "Review the DDA lecture notes",
        title: "Review DDA Notes",
        date: "2026-03-12"
    }

];
// GET all tasks
app.get("/tasks", (req, res) => {

    // -Filtrar tareas por asignado, peso o rango de fechas usando query params
    const {assigned, weight, from, to, orderby, order, page, limit} = req.query;

    let allTasks = tasks;

    if (assigned) allTasks = allTasks.filter(t => t.assigned === assigned);
    if (weight) allTasks = allTasks.filter(t => t.weight === parseInt(weight));

    // filter by dates
    if (from || to ) {
        allTasks = allTasks.filter(t => {
            const date = new Date(t.date);
            const fromDate = from  ? new Date(from) : null;
            const toDate = to ? new Date(to) : null;

            if (fromDate && date < fromDate) return false;
            if (toDate && date > toDate) return false;
            return true;
        })
    }

    // -Obtener tareas ordenadas (por peso, fecha) con paginación
    if (orderby) {
        allTasks.sort((a,b) =>{
            if (a[orderby] < b[orderby]) return order === "desc" ? 1 : -1;
            if (a[orderby] > b[orderby]) return order === "desc" ? -1 : 1;
            return 0;
        })
    }

    // la paginación
    const currentPage = parseInt(page) || 1;
    const currentLimit = parseInt(limit) || 10;

    const start = (currentPage - 1 ) * currentLimit;
    const end = start + currentLimit

    res.json({
        total : allTasks.length,
        page: currentPage,
        totalPages : Math.ceil(allTasks.length / currentLimit),
        data: allTasks.slice(start, end)
    })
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

// CRUD completo de comentarios anidados dentro de una tarea: crear, listar, actualizar y eliminar un comentario específico

app.get("/tasks/:id/comments", (req, res) => {

    const task = tasks.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({
        mensaje: "Task not found"
    })
    res.status(200).json(task.comments)
})


// GET one task by id
app.get("/tasks/:taskId/comments/:commentId", (req, res) => {
    const  {taskId, commentId} = req.params;

    const task = tasks.find(t => t.id === taskId);
    if (!task) return res.status(404).json({
        mensaje: "Task not found"
    })

    const comment = task.comments.find(c=>c.id === commentId)
    if (!comment) return res.status(404).json({
        mensaje: "Comment was not found"
    })

    res.json(comment)
})

// ADD a comment
app.post("/tasks/:id/comments", (req, res) => {

    const task = tasks.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({
        mensaje: "Task not found"
    })

    const newComment = {
        id: new Date().toISOString(),
       text: req.body.text
    }

    task.comments.push(newComment);

    res.status(201).json(task)


})

// UPDATE a comment
app.patch("/tasks/:taskId/comments/:commentId", (req, res) => {

    const  {taskId, commentId} = req.params;

    const task = tasks.find(t => t.id === taskId);
    if (!task) return res.status(404).json({
        mensaje: "Task not found"
    })

    const comment = task.comments.find(c=>c.id === commentId)
    if (!comment) return res.status(404).json({
        mensaje: "Comment was not found"
    })

    Object.assign(comment, req.body);

    res.status(200).json(task);

})

// Delete a task
app.delete("/tasks/:taskId/comments/:commentId", (req, res) => {

    const  {taskId, commentId} = req.params;

    const task = tasks.find(t => t.id === taskId);
    if (!task) return res.status(404).json({
        mensaje: "Task not found"
    })

    const comment = task.comments.find(c=>c.id === commentId)
    if (!comment) return res.status(404).json({
        mensaje: "Comment was not found"
    })

    task.comments = task.comments.filter(t => t.id !== commentId)

    res.status(200).json(task)
})

app.listen(3000, () => {
    console.log("App corriendo en servidor local localhost:3000");
})



