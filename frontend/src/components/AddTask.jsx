import React, { useState } from "react";

function AddTask({ addTask }) {

    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title) return;

        addTask(title);

        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter task"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button type="submit">Add</button>
        </form>
    );
}

export default AddTask;