import React, { useEffect, useState } from "react";
import { addTask, removeTask, toggleTask, filterTasks, sortTasks } from "./todoModel.js";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";
import Filters from "./components/Filters.jsx";
import Stats from "./components/Stats.jsx";

function savedTasks() {
    try {
        const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        return Array.isArray(tasks) ? tasks : [];
    } catch { return []; }
}

export default function App() {
    const [tasks, setTasks] = useState(savedTasks);
    const [filter, setFilter] = useState("all");
    const [sort, setSort] = useState("oldest");

    useEffect(() => { localStorage.setItem("tasks", JSON.stringify(tasks)); }, [tasks]);

    function handleAdd(text) {
        const trimmed = text.trim();
        if (!trimmed) return;
        const task = { id: crypto.randomUUID(), text: trimmed, completed: false, createdAt: Date.now() };
        setTasks(current => addTask(current, task));
    }

    const visibleTasks = sortTasks(filterTasks(tasks, filter), sort);
    return <main>
        <h1>Список задач</h1>
        <TodoForm onAdd={handleAdd} />
        <Stats tasks={tasks} />
        <Filters filter={filter} sort={sort} onFilter={setFilter} onSort={setSort} />
        <TodoList tasks={visibleTasks} onToggle={id => setTasks(current => toggleTask(current, id))}
            onDelete={id => setTasks(current => removeTask(current, id))} />
    </main>;
}
