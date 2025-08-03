const handleAddTask = () => {
    if (newTask.trim().length < 5) {
        setError("Task must be minimum 5 characters");
        return;
    }
    setTasks([
        ...tasks,
        { id: Date.now(), text: newTask.trim(), done: false },
    ]);
    setNewTask("");
    setError("");
};

const toggleTask = (id) => {
    setTasks(
        tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
        )
    );
};

const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
};