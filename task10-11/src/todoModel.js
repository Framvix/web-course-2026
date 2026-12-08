export function addTask(tasks, task) {
    return [...tasks, task];
}

export function removeTask(tasks, id) {
    return tasks.filter(task => task.id !== id);
}

export function toggleTask(tasks, id) {
    return tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
}

export function filterTasks(tasks, filter) {
    if (filter === "active") return tasks.filter(task => !task.completed);
    if (filter === "completed") return tasks.filter(task => task.completed);
    return tasks;
}

export function sortTasks(tasks, sort) {
    const copy = [...tasks];
    if (sort === "alphabet") return copy.sort((a, b) => a.text.localeCompare(b.text, "ru"));
    if (sort === "newest") return copy.sort((a, b) => b.createdAt - a.createdAt);
    return copy.sort((a, b) => a.createdAt - b.createdAt);
}
