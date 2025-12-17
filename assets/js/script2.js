const state = {
    view: {
        squares: document.querySelectorAll('.square'),
        enemy: document.querySelector('.enemy'),
        timeLeft: document.querySelector('#time-left'),
        score: document.querySelector('#score'),
        lives: document.querySelector('#lives'),
    },
    value: {
        gameVelocity: 1000,
        hitPosition: 0,
        result: 0,
        currentTime: 60,
        lives: 3,
    },
    action: {
        timerId: setInterval(randomSquare, 1000),
        countDownTimerId: setInterval(countDown, 1000),
    },
};

function countDown() {
    state.value.currentTime--;
    state.view.timeLeft.textContent = state.value.currentTime;

    if (state.value.currentTime <= 0) {
        clearInterval(state.action.countDownTimerId);
        clearInterval(state.action.timerId);
        alert('GAME OVER! Seu placar foi: ' + state.value.result);
        livesCountDown();
        resetGame();
    };
};

function resetGame() {
    state.value.currentTime = 60;
    state.view.timeLeft.textContent = state.value.currentTime;
    state.value.result = 0;
    state.view.score.textContent = state.value.result;
    state.value.lives = state.value.lives;
    state.view.lives.textContent = "x" + state.value.lives;
    state.action.timerId = setInterval(randomSquare, state.value.gameVelocity);
    state.action.countDownTimerId = setInterval(countDown, 1000);
};

function livesCountDown() {
    if (state.value.result < 10) {
        state.value.lives--;
        state.view.lives.textContent = "x" + state.value.lives;
    };

    if (state.value.lives === 0) {
        alert('Você perdeu todas as suas vidas! O jogo será reiniciado com 3 vidas.');
        state.value.lives = 3;
        state.view.lives.textContent = "x" + state.value.lives;
    }
};

function playSound(audioName) {
    let audio = new Audio(`./assets/audios/${audioName}.m4a`);
    audio.volume = 0.2;
    audio.play();
};


function randomSquare() {
    state.view.squares.forEach((square) => {
        square.classList.remove('enemy')
    });

    let randomNumber = Math.floor(Math.random() * 9);
    let randomSquare = state.view.squares[randomNumber];
    randomSquare.classList.add('enemy');
    state.value.hitPosition = randomSquare.id;
};

function addListenerHitBox() {
    state.view.squares.forEach((square) => {
        square.addEventListener('mousedown', () => {
            if (square.id === state.value.hitPosition) {
                state.value.result++;
                state.view.score.textContent = state.value.result;
                state.value.hitPosition = null;
                playSound('hit');
            };
        });
    });
};


function init() {
    addListenerHitBox();
};

init();