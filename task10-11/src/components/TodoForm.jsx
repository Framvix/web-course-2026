import React, { useState } from "react";

export default function TodoForm({ onAdd }) {
    const [text, setText] = useState("");
    function submit(event) {
        event.preventDefault();
        if (!text.trim()) return;
        onAdd(text);
        setText("");
    }
    return <form onSubmit={submit}>
        <label htmlFor="task-input">Новая задача</label>
        <div className="row">
            <input id="task-input" value={text} onChange={event => setText(event.target.value)} />
            <button type="submit">Добавить</button>
        </div>
    </form>;
}
