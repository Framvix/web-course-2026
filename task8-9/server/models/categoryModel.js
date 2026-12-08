import db from "../db.js";

export function allCategories() {
    return db.prepare("SELECT * FROM categories ORDER BY id").all();
}

export function getCategory(id) {
    return db.prepare("SELECT * FROM categories WHERE id = ?").get(id);
}

export function addCategory(name, type) {
    const result = db.prepare("INSERT INTO categories (name, type) VALUES (?, ?)").run(name, type);
    return getCategory(result.lastInsertRowid);
}
