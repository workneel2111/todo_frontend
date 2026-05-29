import { useEffect, useState } from "react";

import API from "./services/api";

import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";

function App() {

    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        const res = await API.get("/");
        setTasks(res.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async (title) => {

        await API.post("/", {
            title,
        });

        fetchTasks();
    };

    const deleteTask = async (id) => {

        await API.delete(`/${id}`);

        fetchTasks();
    };

    const toggleTask = async (task) => {

        await API.put(`/${task._id}`, {
            completed: !task.completed,
        });

        fetchTasks();
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>To-Do List App</h1>

            <AddTask addTask={addTask} />

            <TaskList
                tasks={tasks}
                deleteTask={deleteTask}
                toggleTask={toggleTask}
            />
        </div>
    );
}

export default App;