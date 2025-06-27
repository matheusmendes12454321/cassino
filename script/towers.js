    const betInput = document.getElementById('bet-input');
    const difficultySelect = document.getElementById('difficulty-select');
    const startScreen = document.getElementById('start-screen');
    const gameScreen = document.getElementById('game-screen');
    const towerContainer = document.getElementById('tower');
    const cashoutButton = document.getElementById('cashout-button');

    const currentBetDisplay = document.getElementById('current-bet');
    const currentMultiplierDisplay = document.getElementById('current-multiplier');
    const currentFloorDisplay = document.getElementById('current-floor');
    const resultMessage = document.getElementById('result-message');
    const winAmountDisplay = document.getElementById('win-amount');
    const gameResult = document.getElementById('game-result');

    let betAmount = 10;
    let difficulty = 'easy';
    let trapPositions = [];
    let selectedBlocks = [];
    let currentFloor = 0;
    let multiplier = 1;
    let gameOver = false;

    const multipliers = [1.2, 1.5, 1.8, 2.0, 2.5, 3.0, 4.0, 5.0];

    function getTrapsPerFloor() {
      switch (difficulty) {
        case 'easy': return 1;
        case 'medium': return 2;
        case 'hard': return 3;
      }
    }

    function generateTraps() {
      trapPositions = [];
      for (let i = 0; i < 8; i++) {
        const traps = new Set();
        while (traps.size < getTrapsPerFloor()) {
          traps.add(Math.floor(Math.random() * 3));
        }
        trapPositions.push([...traps]);
      }
    }

    function createTower() {
      towerContainer.innerHTML = '';
      selectedBlocks = Array(8).fill(null);
      currentFloor = 0;
      gameOver = false;
      multiplier = 1;
      updateUI();

      for (let i = 0; i < 8; i++) {
        const floorDiv = document.createElement('div');
        floorDiv.className = 'floor';

        for (let j = 0; j < 3; j++) {
          const block = document.createElement('div');
          block.className = 'block';
          block.dataset.floor = i;
          block.dataset.column = j;
          block.onclick = handleBlockClick;
          floorDiv.appendChild(block);
        }

        towerContainer.appendChild(floorDiv);
      }
    }

    function handleBlockClick(e) {
      if (gameOver) return;

      const floor = parseInt(e.target.dataset.floor);
      const column = parseInt(e.target.dataset.column);

      if (floor !== currentFloor || selectedBlocks[floor] !== null) return;

      selectedBlocks[floor] = column;

      const isTrap = trapPositions[floor].includes(column);

      if (isTrap) {
        e.target.classList.add('wrong');
        endGame(false);
      } else {
        e.target.classList.add('correct');
        multiplier *= multipliers[floor];
        currentFloor++;
        if (currentFloor === 8) {
          endGame(true);
        } else {
          playSound('click');
        }
      }

      // Desabilita outros blocos do andar atual
      const blocks = document.querySelectorAll(`.floor:nth-child(${floor + 1}) .block`);
      blocks.forEach(b => {
        b.classList.add('disabled');
        b.onclick = null;
      });

      updateUI();
    }

    function updateUI() {
      currentBetDisplay.textContent = parseFloat(betAmount).toFixed(2);
      currentMultiplierDisplay.textContent = multiplier.toFixed(2) + 'x';
      currentFloorDisplay.textContent = `Andar Atual: ${currentFloor + 1}/8`;
    }

    function startGame() {
      betAmount = parseFloat(betInput.value) || 10;
      difficulty = difficultySelect.value;

      generateTraps();
      createTower();

      startScreen.style.display = 'none';
      gameScreen.style.display = 'block';
      gameResult.style.display = 'none';
    }

    function cashOut() {
      endGame(true);
    }

    function endGame(won) {
      gameOver = true;
      cashoutButton.disabled = true;

      if (won) {
        resultMessage.textContent = '🎉 Você venceu!';
        winAmountDisplay.textContent = (betAmount * multiplier).toFixed(2);
        playSound('win');
      } else {
        resultMessage.textContent = '💥 Game Over';
        winAmountDisplay.textContent = '0.00';
        playSound('lose');
      }

      gameResult.style.display = 'block';
    }

    function restartGame() {
      gameScreen.style.display = 'none';
      startScreen.style.display = 'block';
    }

    function playSound(type) {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.type = 'sine';
      gain.gain.value = 0.05;

      if (type === 'win') {
        osc.frequency.value = 800;
      } else if (type === 'lose') {
        osc.frequency.value = 200;
      } else {
        osc.frequency.value = 400;
      }

      osc.start();
      setTimeout(() => osc.stop(), 100);
    }