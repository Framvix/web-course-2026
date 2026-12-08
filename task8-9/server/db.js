import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";

const db = new Database(fileURLToPath(new URL("./database.sqlite", import.meta.url)));
db.pragma("foreign_keys = ON");
db.exec(`
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
);
CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount REAL NOT NULL,
  category_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  comment TEXT,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
`);
if (db.prepare("SELECT COUNT(*) AS count FROM categories").get().count === 0) {
    const add = db.prepare("INSERT INTO categories (name, type) VALUES (?, ?)");
    add.run("Зарплата", "income");
    add.run("Продукты", "expense");
    add.run("Транспорт", "expense");
}
export default db;
