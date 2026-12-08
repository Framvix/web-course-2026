import React from "react";

export default function Filters({ filter, sort, onFilter, onSort }) {
    return <div className="controls">
        <div className="row" aria-label="Фильтры задач">
            {[["all", "Все"], ["active", "Активные"], ["completed", "Завершённые"]].map(([value, label]) =>
                <button key={value} type="button" aria-pressed={filter === value} onClick={() => onFilter(value)}>{label}</button>)}
        </div>
        <label>Сортировка <select value={sort} onChange={event => onSort(event.target.value)}>
            <option value="oldest">Старые сначала</option>
            <option value="newest">Новые сначала</option>
            <option value="alphabet">По алфавиту</option>
        </select></label>
    </div>;
}
