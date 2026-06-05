let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
};
updateScoreElement();


let isAutoPlaying = false;
let intervalId;
function autoplay() {
    if (!isAutoPlaying) { 
        intervalId = setInterval( () => {
            const playermove = pickcomputermove();
            playgame(playermove);
        }, 1000);
        isAutoPlaying = true;
    }
    else{
        clearInterval(intervalId);
        isAutoPlaying=false;
        
    }


}
document.querySelector('.js-rock-button')
.addEventListener('click',()=>{
    playgame('rock');
});

document.querySelector('.js-paper-button').addEventListener('click',() =>{
    playgame('Paper');
});

document.querySelector('.js-scissor-button').addEventListener('click', () => {
    playgame('Scissor');{

    }
});
document.body.addEvenListener('keydown',(event) => {
    if (event.key === 'r') {
        playgame('rock');
    }
    else if (event.key === 'p') {
        playgame('rock');
    }
    if (event.key=== 'r') {
        playgame('rock');
    }
});


function playgame(playermove) {
    const computerMove = pickcomputermove();
    let result = '';
    if (playermove === 'Scissor') {
        if (computerMove === 'rock') {
            result = 'You loose';
        }
        else if (computerMove === 'Paper') {
            result = 'You win';
        }
        else if (computerMove === 'Scissor') {
            result = 'tie';
        }
    }
    if (playermove === 'Paper') {
        if (computerMove === 'Paper') {
            result = 'tie'
        }
        else if (computerMove === 'rock') {
            result = 'You win';
        }
        else if (computerMove === 'Scissor') {
            result = 'You loose';
        }
    }
    if (playermove === 'rock') {
        if (computerMove === 'Paper') {
            result = 'You loose'
        }
        else if (computerMove === 'rock') {
            result = 'tie';
        }
        else if (computerMove === 'Scissor') {
            result = 'You win';
        }
    }
    if (result === 'You win') {
        score.wins += 1;
    }
    else if (result === 'You loose') {
        score.losses += 1;
    }
    else if (result === 'tie') {
        score.ties += 1;
    }

    localStorage.setItem('score', JSON.stringify(score));
    updateScoreElement();

    document.querySelector('.js-result').
        innerHTML = result;

    document.querySelector('.js-moves').
        innerHTML = `You 
    <img class="move-icon" src="jsPhotos/${playermove}-emoji.png">
    <img class="move-icon" src="jsPhotos/${computerMove}-emoji.png">
    computer`;
}

function updateScoreElement() {
    document.querySelector('.js-score')
        .innerHTML = `wins:${score.wins}, losses:${score.losses}, ties: ${score.ties}`
}
function pickcomputermove() {
    const random = Math.random();
    let computerMove = '';
    if (random >= 0 && random < 1 / 3) {
        computerMove = 'rock';
    }
    else if (random >= 1 / 3 && random < 2 / 3) {
        computerMove = 'Paper';
    }
    else if (random >= 2 / 3 && random <= 1) {
        computerMove = 'Scissor';
    }
    return computerMove;
}