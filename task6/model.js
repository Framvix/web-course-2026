const cells = 20;

export function createGame() {
    const game = {
        snake: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
        direction: { x: 1, y: 0 },
        nextDirection: { x: 1, y: 0 },
        apple: null,
        score: 0,
        over: false
    };
    createApple(game);
    return game;
}

export function createApple(game) {
    const free = [];
    for (let y = 0; y < cells; y++) {
        for (let x = 0; x < cells; x++) {
            if (!game.snake.some(part => part.x === x && part.y === y)) free.push({ x, y });
        }
    }
    game.apple = free.length ? free[Math.floor(Math.random() * free.length)] : null;
}

export function changeDirection(game, direction) {
    if (direction.x !== -game.direction.x || direction.y !== -game.direction.y) {
        game.nextDirection = direction;
    }
}

export function hasCollision(game, head, growing) {
    if (head.x < 0 || head.x >= cells || head.y < 0 || head.y >= cells) return true;
    const body = growing ? game.snake : game.snake.slice(0, -1);
    return body.some(part => part.x === head.x && part.y === head.y);
}

export function moveSnake(game) {
    game.direction = game.nextDirection;
    const head = {
        x: game.snake[0].x + game.direction.x,
        y: game.snake[0].y + game.direction.y
    };
    const growing = game.apple && head.x === game.apple.x && head.y === game.apple.y;
    if (hasCollision(game, head, growing)) {
        game.over = true;
        return;
    }
    game.snake.unshift(head);
    if (growing) {
        game.score++;
        createApple(game);
        if (!game.apple) game.over = true;
    } else {
        game.snake.pop();
    }
}

export function updateGame(game) {
    if (!game.over) moveSnake(game);
}
