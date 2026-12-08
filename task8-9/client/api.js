const baseUrl = "http://localhost:3001";

async function request(path, options) {
    try {
        const response = await fetch(baseUrl + path, options);
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || `Ошибка сервера: ${response.status}`);
        return data;
    } catch (error) {
        if (error instanceof TypeError) throw new Error("Нет соединения с сервером. Запустите backend на порту 3001.");
        throw error;
    }
}

const json = (method, body) => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
export const getCategories = () => request("/categories");
export const createCategory = data => request("/categories", json("POST", data));
export const getTransactions = filters => request(`/transactions?${new URLSearchParams(filters)}`);
export const createTransaction = data => request("/transactions", json("POST", data));
export const updateTransaction = (id, data) => request(`/transactions/${id}`, json("PUT", data));
export const deleteTransaction = id => request(`/transactions/${id}`, { method: "DELETE" });
