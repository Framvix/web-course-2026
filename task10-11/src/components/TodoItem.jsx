import React from "react";

export default function TodoItem({ task, onToggle, onDelete }) {
    return <li>
        <label><input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
            <span className={task.completed ? "completed" : ""}>{task.text}</span></label>
        <button type="button" onClick={() => onDelete(task.id)}>Удалить</button>
    </li>;
}
