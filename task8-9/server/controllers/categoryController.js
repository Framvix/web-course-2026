import { allCategories, addCategory } from "../models/categoryModel.js";

export function listCategories(req, res) {
    try { res.json(allCategories()); }
    catch { res.status(500).json({ error: "Ошибка сервера" }); }
}

export function createCategory(req, res) {
    try {
        const { name, type } = req.body ?? {};
        if (typeof name !== "string" || !name.trim() || !["income", "expense"].includes(type)) {
            return res.status(400).json({ error: "Укажите название и допустимый тип категории" });
        }
        res.status(201).json(addCategory(name.trim(), type));
    } catch { res.status(500).json({ error: "Ошибка сервера" }); }
}
