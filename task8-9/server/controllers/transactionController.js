import { getCategory } from "../models/categoryModel.js";
import { allTransactions, getTransaction, addTransaction, updateTransaction, deleteTransaction } from "../models/transactionModel.js";

function validDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validId(value) { return /^[1-9]\d*$/.test(String(value)); }

function validateData(data) {
    if (typeof data.amount !== "number" || !Number.isFinite(data.amount) || data.amount <= 0) return "Сумма должна быть числом больше нуля";
    if (!validId(data.category_id) || !getCategory(Number(data.category_id))) return "Категория не найдена";
    if (!validDate(data.date)) return "Укажите корректную дату";
    if (data.comment != null && typeof data.comment !== "string") return "Комментарий должен быть строкой";
    return "";
}

function values(data) {
    return { amount: data.amount, category_id: Number(data.category_id), date: data.date, comment: data.comment ?? "" };
}

export function listTransactions(req, res) {
    try {
        const { category_id, type, from, to } = req.query;
        if ((category_id && !validId(category_id)) || (type && !["income", "expense"].includes(type)) ||
            (from && !validDate(from)) || (to && !validDate(to)) || (from && to && from > to)) {
            return res.status(400).json({ error: "Некорректные фильтры" });
        }
        res.json(allTransactions({ category_id, type, from, to }));
    } catch { res.status(500).json({ error: "Ошибка сервера" }); }
}

export function createTransaction(req, res) {
    try {
        const error = validateData(req.body ?? {});
        if (error) return res.status(400).json({ error });
        res.status(201).json(addTransaction(values(req.body)));
    } catch { res.status(500).json({ error: "Ошибка сервера" }); }
}

export function editTransaction(req, res) {
    try {
        if (!validId(req.params.id) || !getTransaction(req.params.id)) return res.status(404).json({ error: "Операция не найдена" });
        const error = validateData(req.body ?? {});
        if (error) return res.status(400).json({ error });
        res.json(updateTransaction(req.params.id, values(req.body)));
    } catch { res.status(500).json({ error: "Ошибка сервера" }); }
}

export function removeTransaction(req, res) {
    try {
        if (!validId(req.params.id) || !getTransaction(req.params.id)) return res.status(404).json({ error: "Операция не найдена" });
        deleteTransaction(req.params.id);
        res.json({ message: "Операция удалена" });
    } catch { res.status(500).json({ error: "Ошибка сервера" }); }
}
