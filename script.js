// --- 1. Loading Screen Logic (Prevent Loop) ---
document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loader');
    const loadNum = document.getElementById('load-num');
    
    // Check if the user has already loaded during this session
    if (sessionStorage.getItem('courtlyLoaded')) {
        loader.style.display = 'none';
    } else {
        let progress = 0;
        const interval = setInterval(() => {
            progress++;
            loadNum.innerText = progress;
            if (progress >= 100) {
                clearInterval(interval);
                loader.style.opacity = '0';
                sessionStorage.setItem('courtlyLoaded', 'true');
                setTimeout(() => loader.style.display = 'none', 600);
            }
        }, 45); // Approx 4.5 - 5 seconds
    }
});

// --- 2. Match Logic ---
let timerInterval;
let startTime;

function openMatchPanel() {
    document.getElementById('match-panel').classList.add('active');
    startTimer();
}

function closeMatchPanel() {
    if(confirm("Discard this match?")) {
        document.getElementById('match-panel').classList.remove('active');
        stopTimer();
    }
}

function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const mins = Math.floor(elapsed / 60000);
        const secs = Math.floor((elapsed % 60000) / 1000);
        document.getElementById('match-timer').innerText = 
            `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateScore(team) {
    const scoreEl = document.getElementById(`${team}-score`);
    scoreEl.innerText = parseInt(scoreEl.innerText) + 1;
}

function finishMatch() {
    const matchData = {
        date: new Date().toLocaleDateString(),
        homeScore: document.getElementById('home-score').innerText,
        awayScore: document.getElementById('away-score').innerText,
        duration: document.getElementById('match-timer').innerText
    };

    // Pull existing matches from storage or start new array
    const history = JSON.parse(localStorage.getItem('matchHistory')) || [];
    history.push(matchData);
    
    // Save back to storage
    localStorage.setItem('matchHistory', JSON.stringify(history));
    
    alert("Match saved to your device!");
    location.reload(); // Returns to dashboard
}