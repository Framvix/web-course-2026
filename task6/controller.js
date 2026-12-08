import { createGame, changeDirection, updateGame } from "./model.js";
import { createView } from "./view.js";

export function startGame() {
    const view = createView();
    let game = createGame();
    let lastMoveTime = 0;
    let frameId;
    const directions = {
        ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }
    };

    function frame(currentTime) {
        if (!lastMoveTime) lastMoveTime = currentTime;
        if (currentTime - lastMoveTime >= 150) {
            updateGame(game);
            view.render(game);
            lastMoveTime = currentTime;
        }
        if (!game.over) frameId = requestAnimationFrame(frame);
    }

    function restartGame() {
        cancelAnimationFrame(frameId);
        game = createGame();
        lastMoveTime = 0;
        view.render(game);
        frameId = requestAnimationFrame(frame);
    }

    document.addEventListener("keydown", event => {
        if (directions[event.key]) {
            event.preventDefault();
            changeDirection(game, directions[event.key]);
        }
    });
    view.restartButton.addEventListener("click", restartGame);
    view.render(game);
    frameId = requestAnimationFrame(frame);
}
