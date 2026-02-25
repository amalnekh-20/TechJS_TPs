let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

updateScoreElement();



document.querySelector('.js-rock-button')
  .addEventListener('click', () => {
    playGame('rock');
  });

document.querySelector('.js-paper-button')
  .addEventListener('click', () => {
    playGame('paper');
  });

document.querySelector('.js-scissors-button')
  .addEventListener('click', () => {
    playGame('scissors');
  });

  /*
  Add an event listener
  if the user presses the key r => play rock
  if the user presses the key p => play paper
  if the user presses the key s => play scissors
  */
document.addEventListener('keydown', function (event) {
  const key = event.key.toLowerCase();

  if (key === 'r') {
    playGame('rock');
  } else if (key ==='p') {
    playGame('paper');
  } else {
    playGame('scissors');
  }
});

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = '';
  
  // calculate result
  if (playerMove === 'rock') {
    if (computerMove === 'rock') {
      result = 'you pick rock, computer pick rock. try again';
      score.ties++;
      localStorage.setItem('score', JSON.stringify(score));
    } else if (computerMove === 'paper') {
      result = 'you pick rock, computer pick paper. you lose';
      score.losses++;
      localStorage.setItem('score', JSON.stringify(score));
    } else {
      result = 'you pick rock, computer picks scissors. you win';
      score.wins++;
      localStorage.setItem('score', JSON.stringify(score));
    }
  } else if (playerMove === 'paper') {
      if (computerMove === 'rock') {
      result = 'you pick paper, computer pick rock. you win';
      score.wins++;
      localStorage.setItem('score', JSON.stringify(score));
    } else if (computerMove === 'paper') {
      result = 'you pick paper, computer pick paper. try again';
      score.ties++;
      localStorage.setItem('score', JSON.stringify(score));
    } else {
      result = 'you pick paper, computer picks scissors. you lose';
      score.losses++;
      localStorage.setItem('score', JSON.stringify(score));
    } 
  } else {
      if (computerMove === 'rock') {
        result = 'you pick scissors, computer pick rock. you lose';
        score.losses++;
        localStorage.setItem('score', JSON.stringify(score));
      } else if (computerMove === 'paper') {
        result = 'you pick scissors, computer pick paper. you win';
        score.wins++;
        localStorage.setItem('score', JSON.stringify(score));
      } else {
        result = 'you pick scissors, computer picks scissors. try again';
        score.ties++;
        localStorage.setItem('score', JSON.stringify(score));
      } 

  } 
  // update the score and store it using localStorage.setItem
  // show the new score and the updated images using "document.querySelector"

  updateScoreElement();
  document.querySelector('.js-result').innerHTML = result;
  document.querySelector('.js-moves').innerHTML = `You <img src="images/${playerMove}-emoji.png" 
  class="move-icon"> vs <img src="images/${computerMove}-emoji.png" class="move-icon"> Computer`;
   
}

function updateScoreElement() {
  document.querySelector('.js-score')
    .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = 'rock';
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = 'paper';
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = 'scissors';
  }

  return computerMove;
} 