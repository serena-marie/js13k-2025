let { init, Sprite, GameLoop, initPointer, track, onPointer, getPointer } = kontra;
let { canvas, context } = init();

initPointer();

const boardSize = 4; // creates n x n board
const playerMoves = 2; // for testing

let tileWidth = Math.floor(canvas.width / boardSize);
let tileHeight = Math.floor(canvas.height / boardSize);

let playerPositionX = tileWidth;
let playerPostionY = tileHeight;

let board = [];
let isPlayerSelected = false;

for (let x = 0; x < boardSize; x++) {
    board[x] = [];
    for (let y = 0; y < boardSize; y++) {
        board[x][y] = Math.random() < 0.2 ? 1 : 0;
    }
}

let player = Sprite({
    x: playerPositionX,
    y: playerPostionY,
    width: tileWidth,
    height: tileHeight,
    color: 'black',

});

track(player);

function isMoveValid(playerPositionX, playerPostionY, targetX, targetY){
    console.log(playerPositionX, playerPostionY, targetX, targetY)
    let dist = Math.abs(playerPositionX - targetX) +  Math.abs(playerPostionY - targetY)
    console.log(
        dist > 0 && dist <=playerMoves
    )
    return dist > 0 && dist <=playerMoves;
}

onPointer('down', function() {
    const { x, y } = getPointer();
    let cellX = Math.floor(x / tileWidth);
    let cellY = Math.floor(y / tileHeight);

    if (!isPlayerSelected) {
        if (cellX === player.x / tileWidth && cellY === player.y / tileHeight) {
            isPlayerSelected = true;
            console.log('Player selected');
        }
    } else {
        console.log('Attempting move to:', cellX, cellY);
        if (isMoveValid(player.x / tileWidth, player.y / tileHeight, cellX, cellY)) {
            player.x = cellX * tileWidth;
            player.y = cellY * tileHeight;
        }
        isPlayerSelected = false; // reset after move
    }
});

function drawBoard() {
    for (let x = 0; x < boardSize; x++) {
        for (let y = 0; y < boardSize; y++) {
            context.fillStyle = board[x][y] === 1 ? 'red' : 'grey';
            context.fillRect(x * tileWidth, y * tileHeight, tileWidth, tileHeight);

            context.strokeStyle = 'black';
            context.lineWidth = 1;
            context.strokeRect(x * tileWidth, y * tileHeight, tileWidth, tileHeight);
        }
    }
}

const loop = GameLoop({
    render: function() {
        context.clearRect(0, 0, canvas.width, canvas.height); // reset canvas
        drawBoard();
        player.render();
    }
});

loop.start();
