function TaskItem({ task, deleteTask, toggleTask }) {

    return (
        <div>
            <h3
                style={{
                    textDecoration: task.completed
                        ? "line-through"
                        : "none",
                }}
            >
                {task.title}
            </h3>

            <button onClick={() => toggleTask(task)}>
                {task.completed ? "Undo" : "Complete"}
            </button>

            <button onClick={() => deleteTask(task._id)}>
                Delete
            </button>
        </div>
    );
}

export default TaskItem;