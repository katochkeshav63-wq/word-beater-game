 const currentWord = document.querySelector("#current-word");
    const wordInput = document.querySelector("#word-input");
    const timeDisplay = document.querySelector("#time");
    const scoreDisplay = document.querySelector("#score");
    const message = document.querySelector("#message");
    const restartBtn = document.querySelector("#restart-btn");
    const progressBar = document.querySelector("#progress-bar");
    const difficultySection = document.querySelector("#difficulty-section");

    // Game variables
    let timeLeft = 5;
    let score = 0;
    let wordCount = 0;
    const totalWords = 10;
    let gameInterval;
    let difficulty = 'medium';
    let timePerWord = 5;
    let gameStarted = false;

    // Word list
   const words = [
  "responsibilities",
  "unquestionable",
  "characteristics",
  "communication",
  "extraordinary",
  "recommendations",
  "determination",
  "classification",
  "acknowledgment",
  "representation",
  "transformation",
  "understandingly",
  "collaboration",
  "implementation",
  "interpretation",
  "organizational",
  "computationally",
  "investigational",
  "congratulations",
  "environmentally",
  "documentation",
  "administration",
  "identification",
  "consideration",
  "demonstrations",
  "rehabilitation",
  "international",
  "misunderstoodly",
  "psychological",
  "configuration"
];

    // Set difficulty
    function setDifficulty(level) {
      difficulty = level;
      if (level === 'easy') timePerWord = 7;
      if (level === 'medium') timePerWord = 5;
      if (level === 'hard') timePerWord = 3;
      
      startGame();
    }

    // Start the game
    function startGame() {
      gameStarted = true;
      wordCount = 0;
      score = 0;
      timeLeft = timePerWord;
      wordInput.disabled = false;
      wordInput.focus();
      difficultySection.style.display = 'none';
      restartBtn.style.display = 'none';
      
      showWord();
      updateProgress();
      scoreDisplay.textContent = score;
      message.textContent = "Go! 🚀";
      
      clearInterval(gameInterval);
      gameInterval = setInterval(countdown, 1000);
    }

    // Show random word
    function showWord() {
      const randomIndex = Math.floor(Math.random() * words.length);
      currentWord.textContent = words[randomIndex];
      currentWord.className = 'word-display';
    }

    // Check if typed word matches
    wordInput.addEventListener('input', function() {
      if (!gameStarted) return;

      if (currentWord.textContent.toLowerCase() === wordInput.value.toLowerCase()) {
        // Correct!
        score++;
        wordCount++;
        currentWord.className = 'word-display correct';
        message.innerHTML = "✅ Correct!";
        message.style.color = "#28a745";
        wordInput.value = "";
        timeLeft = timePerWord + 1;

        updateProgress();
        scoreDisplay.textContent = score;

        if (wordCount >= totalWords) {
          endGame();
          return;
        }

        setTimeout(() => {
          showWord();
          message.textContent = "";
        }, 500);
      }
    });

    // Countdown timer
    function countdown() {
      if (!gameStarted) return;

      if (timeLeft > 0) {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        // Warning at 2 seconds
        if (timeLeft <= 2) {
          timeDisplay.parentElement.style.animation = 'pulse 0.5s infinite';
        }
      } else {
        // Time's up
        wordCount++;
        currentWord.className = 'word-display incorrect';
        message.innerHTML = "⏳ Time's up!";
        message.style.color = "#dc3545";
        wordInput.value = "";
        timeLeft = timePerWord;

        updateProgress();

        if (wordCount >= totalWords) {
          endGame();
          return;
        }

        setTimeout(() => {
          showWord();
          message.textContent = "";
        }, 1000);
      }
    }

    // Update progress bar
    function updateProgress() {
      const progress = (wordCount / totalWords) * 100;
      progressBar.style.width = progress + '%';
      progressBar.textContent = wordCount + ' / ' + totalWords;
    }

    // End game
    function endGame() {
      gameStarted = false;
      clearInterval(gameInterval);
      wordInput.disabled = true;
      currentWord.textContent = "🏁 Finished!";
      
      let emoji = score === totalWords ? "🎉" : score >= 7 ? "😊" : "😅";
      message.innerHTML = `${emoji} Game Over!<br>Score: ${score} / ${totalWords}`;
      message.style.color = "#667eea";
      
      restartBtn.style.display = 'inline-block';
    }

    // Restart game
    function restartGame() {
      difficultySection.style.display = 'block';
      currentWord.textContent = "Choose difficulty to start!";
      wordInput.value = "";
      wordInput.disabled = true;
      message.textContent = "";
      timeDisplay.textContent = "0";
      scoreDisplay.textContent = "0";
      progressBar.style.width = "0%";
      progressBar.textContent = "0 / 10";
      restartBtn.style.display = 'none';
      gameStarted = false;
    }