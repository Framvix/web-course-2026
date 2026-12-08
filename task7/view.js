export function createView() {
    const posts = document.querySelector("#posts");
    const status = document.querySelector("#status");
    const more = document.querySelector("#more");

    function render(items) {
        posts.replaceChildren();
        items.forEach(post => {
            const article = document.createElement("article");
            const title = document.createElement("h2");
            const body = document.createElement("p");
            const author = document.createElement("small");
            title.textContent = post.title;
            body.textContent = post.body;
            author.textContent = `Автор: ${post.userId}`;
            article.append(title, body, author);
            posts.append(article);
        });
    }

    function showStatus(text) { status.textContent = text; }
    function showMore(show) { more.hidden = !show; }
    return { render, showStatus, showMore, search: document.querySelector("#search"), more };
}
