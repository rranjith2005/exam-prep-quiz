let currentQuestionIndex = 0;
let questions = []; 

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const tracker = document.getElementById('question-tracker');

async function initQuiz() {
    try {
        const response = await fetch('questions.json');
        const data = await response.json();
        questions = [...data]; 
        loadQuestion();
    } catch (error) {
        console.error("Error:", error);
        questionText.innerText = "Error loading questions. Ensure files are uploaded correctly.";
    }
}

function loadQuestion() {
    if (questions.length === 0) return;
    
    const currentQ = questions[currentQuestionIndex];
    tracker.innerText = `${currentQuestionIndex + 1} / ${questions.length}`;
    
    gsap.fromTo("#quiz-content", {opacity: 0, x: -20}, {opacity: 1, x: 0, duration: 0.4});

    questionText.innerText = currentQ.question;
    optionsContainer.innerHTML = '';

    currentQ.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(index, button, currentQ.answer));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex, buttonElement, correctIndex) {
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        buttonElement.classList.add('correct');
    } else {
        buttonElement.classList.add('wrong');
        if(allButtons[correctIndex]) {
            allButtons[correctIndex].classList.add('correct');
        }
    }
}

document.getElementById('clear-btn').addEventListener('click', () => {
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => {
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
    });
});

document.getElementById('next-btn').addEventListener('click', () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        alert("Awesome job! You've completed all the questions.");
    }
});

document.getElementById('shuffle-btn').addEventListener('click', () => {
    for (let i = questions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questions[i], questions[j]] = [questions[j], questions[i]];
    }
    currentQuestionIndex = 0;
    loadQuestion();
});

initQuiz();