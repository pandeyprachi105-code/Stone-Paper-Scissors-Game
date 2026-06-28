
  const emojis = { stone: '🪨', paper: '📄', scissors: '✂️' };
  const choices = ['stone', 'paper', 'scissors'];
  let playerScore = 0, cpuScore = 0, round = 0;

  const beats = { stone: 'scissors', paper: 'stone', scissors: 'paper' };

  function play(playerChoice) {
    const cpuChoice = choices[Math.floor(Math.random() * 3)];
    round++;

    const pEl = document.getElementById('player-display');
    const cEl = document.getElementById('cpu-display');
    const resultEl = document.getElementById('result-text');
    const roundEl = document.getElementById('round-label');

    pEl.textContent = emojis[playerChoice];
    cEl.textContent = emojis[cpuChoice];

    [pEl, cEl].forEach(el => {
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
    });

    let result, cls;
    if (playerChoice === cpuChoice) {
      result = "It's a draw!";
      cls = 'draw';
    } else if (beats[playerChoice] === cpuChoice) {
      result = '🎉 You win this round!';
      cls = 'win';
      playerScore++;
    } else {
      result = '😔 Computer wins this round.';
      cls = 'lose';
      cpuScore++;
    }

    resultEl.textContent = result;
    resultEl.className = 'result-text ' + cls;
    document.getElementById('player-score').textContent = playerScore;
    document.getElementById('cpu-score').textContent = cpuScore;
    roundEl.textContent = 'Round ' + round;
  }

  function resetGame() {
    playerScore = 0; cpuScore = 0; round = 0;
    document.getElementById('player-score').textContent = 0;
    document.getElementById('cpu-score').textContent = 0;
    document.getElementById('player-display').textContent = '🤔';
    document.getElementById('cpu-display').textContent = '🤖';
    document.getElementById('result-text').textContent = 'Pick your move to begin';
    document.getElementById('result-text').className = 'result-text';
    document.getElementById('round-label').textContent = '';
  }
