import db from "../db.js";

export function allTransactions(filters) {
    let sql = `SELECT t.*, c.name AS category_name, c.type FROM transactions t
               JOIN categories c ON c.id = t.category_id WHERE 1=1`;
    const values = [];
    if (filters.category_id) { sql += " AND t.category_id = ?"; values.push(filters.category_id); }
    if (filters.type) { sql += " AND c.type = ?"; values.push(filters.type); }
    if (filters.from) { sql += " AND t.date >= ?"; values.push(filters.from); }
    if (filters.to) { sql += " AND t.date <= ?"; values.push(filters.to); }
    return db.prepare(sql + " ORDER BY t.date DESC, t.id DESC").all(...values);
}

export function getTransaction(id) {
    return db.prepare("SELECT * FROM transactions WHERE id = ?").get(id);
}

export function addTransaction(data) {
    const result = db.prepare("INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)")
        .run(data.amount, data.category_id, data.date, data.comment);
    return getTransaction(result.lastInsertRowid);
}

export function updateTransaction(id, data) {
    db.prepare("UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?")
        .run(data.amount, data.category_id, data.date, data.comment, id);
    return getTransaction(id);
}

export function deleteTransaction(id) {
    db.prepare("DELETE FROM transactions WHERE id = ?").run(id);
}
