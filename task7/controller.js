import { createModel } from "./model.js";
import { createView } from "./view.js";

export function startPosts() {
    const model = createModel();
    const view = createView();
    let query = "";
    let searchTimer;
    let error = "";

    function render() {
        view.render(model.filter(query));
        view.showStatus(error || (model.state.loading ? "Загрузка..." : model.state.done ? "Больше постов нет" : ""));
        view.showMore(!model.state.loading && !model.state.done && document.documentElement.scrollHeight <= window.innerHeight);
    }

    async function load() {
        if (model.state.loading || model.state.done) return;
        error = "";
        view.showStatus("Загрузка...");
        view.showMore(false);
        try {
            await model.loadNext();
        } catch (caught) {
            error = `Не удалось загрузить посты: ${caught.message}`;
        }
        render();
    }

    window.addEventListener("scroll", () => {
        if (document.documentElement.scrollHeight - window.innerHeight - window.scrollY < 200) load();
    });
    view.search.addEventListener("input", () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
            query = view.search.value;
            render();
        }, 300);
    });
    view.more.addEventListener("click", load);
    load();
}
