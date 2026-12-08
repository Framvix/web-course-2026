export function createModel() {
    const state = { categories: [], transactions: [] };
    function summary() {
        const income = state.transactions.filter(item => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
        const expense = state.transactions.filter(item => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
        return { income, expense, balance: income - expense };
    }
    return { state, summary };
}
