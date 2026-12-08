export function createModel() {
    const state = { posts: [], nextStart: 0, loading: false, done: false };

    async function loadNext() {
        if (state.loading || state.done) return false;
        state.loading = true;
        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/posts?_start=${state.nextStart}&_limit=10`);
            if (!response.ok) throw new Error(`Ошибка сервера: ${response.status}`);
            const posts = await response.json();
            state.posts.push(...posts);
            state.nextStart += posts.length;
            state.done = posts.length < 10 || state.nextStart >= 100;
            return true;
        } catch (error) {
            if (error instanceof TypeError) throw new Error("Проверьте подключение к интернету");
            throw error;
        } finally {
            state.loading = false;
        }
    }

    function filter(query) {
        return state.posts.filter(post => post.title.toLowerCase().includes(query.trim().toLowerCase()));
    }

    return { state, loadNext, filter };
}
