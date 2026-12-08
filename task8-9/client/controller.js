import * as api from "./api.js";
import { createModel } from "./model.js";
import { createUI } from "./ui.js";

export function startApp() {
    const model = createModel();
    const ui = createUI();
    let editingId = null;
    const savedType = localStorage.getItem("zenMoneyFilterType");
    if (["income", "expense"].includes(savedType)) ui.filters.elements.type.value = savedType;

    function filters() {
        const data = new FormData(ui.filters);
        return Object.fromEntries([...data].filter(([, value]) => value));
    }

    async function refresh() {
        try {
            model.state.transactions = await api.getTransactions(filters());
            ui.renderTransactions(model.state.transactions, model.summary());
            ui.showMessage("");
        } catch (error) { ui.showMessage(error.message); }
    }

    async function initialize() {
        try {
            model.state.categories = await api.getCategories();
            ui.renderCategories(model.state.categories);
            await refresh();
        } catch (error) { ui.showMessage(error.message); }
    }

    ui.transactionForm.elements.type.addEventListener("change", () => ui.renderFormCategories(model.state.categories));
    ui.transactionForm.addEventListener("submit", async event => {
        event.preventDefault();
        const form = ui.transactionForm.elements;
        if (!form.amount.value || !form.category_id.value || !form.date.value) return ui.showMessage("Заполните обязательные поля");
        const data = { amount: Number(form.amount.value), category_id: Number(form.category_id.value),
            date: form.date.value, comment: form.comment.value };
        try {
            if (editingId) await api.updateTransaction(editingId, data);
            else await api.createTransaction(data);
            editingId = null;
            ui.resetForm();
            ui.renderFormCategories(model.state.categories);
            await refresh();
        } catch (error) { ui.showMessage(error.message); }
    });
    document.querySelector("#cancel").addEventListener("click", () => {
        editingId = null;
        ui.resetForm();
        ui.renderFormCategories(model.state.categories);
    });
    ui.categoryForm.addEventListener("submit", async event => {
        event.preventDefault();
        const form = ui.categoryForm.elements;
        if (!form.name.value.trim()) return ui.showMessage("Введите название категории");
        try {
            const category = await api.createCategory({ name: form.name.value.trim(), type: form.type.value });
            model.state.categories = await api.getCategories();
            ui.renderCategories(model.state.categories);
            ui.transactionForm.elements.type.value = category.type;
            ui.renderFormCategories(model.state.categories);
            ui.transactionForm.elements.category_id.value = category.id;
            ui.categoryForm.reset();
            ui.showMessage("");
        } catch (error) { ui.showMessage(error.message); }
    });
    ui.filters.addEventListener("submit", event => {
        event.preventDefault();
        localStorage.setItem("zenMoneyFilterType", ui.filters.elements.type.value);
        refresh();
    });
    ui.list.addEventListener("click", async event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        const item = model.state.transactions.find(transaction => transaction.id === Number(button.dataset.id));
        if (!item) return;
        if (button.dataset.action === "edit") {
            editingId = item.id;
            ui.editForm(item, model.state.categories);
        } else {
            try { await api.deleteTransaction(item.id); await refresh(); }
            catch (error) { ui.showMessage(error.message); }
        }
    });
    initialize();
}
