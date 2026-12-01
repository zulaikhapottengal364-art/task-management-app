import { useState, useEffect } from "react";
import "./Tasks.css";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    useEffect(() => {
        fetch("http://localhost:5001/api/tasks")
            .then((res) => res.json())
            .then((data) => setTasks(data))
            .catch((error) => console.log(error));
    }, []);
    function handleAddTask(e) {
    e.preventDefault();

    if (title.trim() === "") {
        alert("Please enter a task");
        return;
    }

    fetch("http://localhost:5001/api/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
    })
        .then((res) => res.json())
        .then((data) => {
            setTasks([...tasks, data]);
            setTitle("");
        })
        .catch((error) => console.log(error));
}
function handleComplete(task) {
    fetch(`http://localhost:5001/api/tasks/${task._id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            completed: !task.completed
        })
    })
        .then((res) => res.json())
        .then((updatedTask) => {
            setTasks(
                tasks.map((item) =>
                    item._id === updatedTask._id ? updatedTask : item
                )
            );
        })
        .catch((error) => console.log(error));
}
function handleDelete(id) {
    fetch(`http://localhost:5001/api/tasks/${id}`, {
        method: "DELETE"
    })
        .then((res) => res.json())
        .then(() => {
            setTasks(tasks.filter((task) => task._id !== id));
        })
        .catch((error) => console.log(error));
}
function handleEdit(task) {
    const newTitle = prompt("Edit task:", task.title);

    if (newTitle === null || newTitle.trim() === "") {
        return;
    }

    fetch(`http://localhost:5001/api/tasks/${task._id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: newTitle.trim()
        })
    })
        .then((res) => res.json())
        .then((updatedTask) => {
            setTasks(
                tasks.map((item) =>
                    item._id === updatedTask._id ? updatedTask : item
                )
            );
        })
        .catch((error) => console.log(error));
}

    return (
        <div>
            <h2>My Tasks</h2>
           <form onSubmit={handleAddTask}>
              <input
                type="text"
                placeholder="Enter task"
                value={title}
                onChange={(e) => setTitle(e.target.value)}/>
    

              <button type="submit">Add Task</button>
           </form>


            <ul>
                {tasks.map((task) => (
    <li key={task._id}>
        <span>
            {task.title} - {task.completed ? "Completed" : "Pending"}
        </span>

        <button onClick={() => handleEdit(task)}>
           Edit
        </button>

        <button
            onClick={() => handleComplete(task)}
        >
            {task.completed ? "Undo" : "Complete"}
        </button>
        <button onClick={() => handleDelete(task._id)}>
             Delete
       </button>
    </li>
))}

            </ul>
        </div>
    );
}

export default Tasks;