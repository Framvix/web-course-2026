export function createView() {
    const canvas = document.querySelector("#game");
    const context = canvas.getContext("2d");
    const score = document.querySelector("#score");
    const message = document.querySelector("#message");

    function render(game) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = "#248a40";
        game.snake.forEach(part => context.fillRect(part.x * 20, part.y * 20, 20, 20));
        if (game.apple) {
            context.fillStyle = "#d22";
            context.fillRect(game.apple.x * 20, game.apple.y * 20, 20, 20);
        }
        score.textContent = game.score;
        message.textContent = game.over ? `Игра окончена. Итоговый счёт: ${game.score}` : "";
    }

    return { render, restartButton: document.querySelector("#restart") };
}
