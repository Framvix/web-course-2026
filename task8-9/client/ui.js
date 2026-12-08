export function createUI() {
    const transactionForm = document.querySelector("#transaction-form");
    const categoryForm = document.querySelector("#category-form");
    const filters = document.querySelector("#filters");
    const list = document.querySelector("#transactions");
    const message = document.querySelector("#message");

    function options(select, categories, all = false) {
        const selected = select.value;
        select.replaceChildren();
        if (all) select.add(new Option("Все", ""));
        categories.forEach(category => select.add(new Option(category.name, category.id)));
        if ([...select.options].some(option => option.value === selected)) select.value = selected;
    }

    function renderCategories(categories) {
        options(filters.elements.category_id, categories, true);
        renderFormCategories(categories);
    }

    function renderFormCategories(categories) {
        options(transactionForm.elements.category_id,
            categories.filter(category => category.type === transactionForm.elements.type.value));
    }

    function renderTransactions(items, summary) {
        list.replaceChildren();
        items.forEach(item => {
            const row = document.createElement("li");
            const text = document.createElement("span");
            const edit = document.createElement("button");
            const remove = document.createElement("button");
            text.className = item.type;
            text.textContent = `${item.date} · ${item.category_name} · ${item.amount.toFixed(2)} · ${item.comment || ""}`;
            edit.textContent = "Изменить";
            edit.type = "button";
            edit.dataset.action = "edit";
            edit.dataset.id = item.id;
            remove.textContent = "Удалить";
            remove.type = "button";
            remove.dataset.action = "delete";
            remove.dataset.id = item.id;
            row.append(text, edit, remove);
            list.append(row);
        });
        document.querySelector("#summary").textContent = `Доходы: ${summary.income.toFixed(2)} · Расходы: ${summary.expense.toFixed(2)} · Баланс: ${summary.balance.toFixed(2)}`;
    }

    function showMessage(text) { message.textContent = text; }
    function resetForm() {
        transactionForm.reset();
        document.querySelector("#save").textContent = "Добавить";
        document.querySelector("#cancel").hidden = true;
    }
    function editForm(item, categories) {
        transactionForm.elements.amount.value = item.amount;
        transactionForm.elements.type.value = item.type;
        renderFormCategories(categories);
        transactionForm.elements.category_id.value = item.category_id;
        transactionForm.elements.date.value = item.date;
        transactionForm.elements.comment.value = item.comment || "";
        document.querySelector("#save").textContent = "Сохранить";
        document.querySelector("#cancel").hidden = false;
        transactionForm.scrollIntoView();
    }

    return { transactionForm, categoryForm, filters, list, renderCategories, renderFormCategories,
        renderTransactions, showMessage, resetForm, editForm };
}
