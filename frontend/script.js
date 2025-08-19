// DOM elements for the quiz application
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const answerContainer = document.getElementById('answer-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress');

const questions = [
    {question: "Qual o personagem principal de 'O Senhor dos Anéis'?",
        answers: ["Frodo", "Gandalf", "Aragorn", "Legolas"], correct: 0},
    {question: "Qual o nome do planeta natal de Superman?",
        answers: ["Vulcano", "Tatooine", "Gallifrey","Krypton"], correct: 3},
    {question: "Qual o nome do super-herói conhecido como 'O Homem de Aço'?",
        answers: ["Batman", "Superman", "Flash", "Aquaman"], correct: 1},
    {question: "Qual o nome do super-herói que é o alter ego de Bruce Wayne?",
        answers: ["Batman", "Superman", "Flash", "Aquaman"], correct: 0},
    {question: "Qual o nome do super-herói que é o alter ego de Peter Parker?",
        answers: ["Jorge", "Rei Cigano", "Homem-Aranha", "Milton"], correct: 2},
];

// Quiz  variaveis de estado
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false; // Variável para controlar se as respostas estão desabilitadas, para evitar múltiplos cliques.

totalQuestionsSpan.textContent = questions.length;
maxScoreSpan.textContent = questions.length;

// listeners para eventos
startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);
function startQuiz(){
    // reset variaveis de estado
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    showQuestion();
};
function restartQuiz(){
    startQuiz();
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');
}

function showQuestion(){
    answersDisabled = false;
    const currentQuestion = questions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = progressPercent + '%';
    questionText.textContent = currentQuestion.question;
    answerContainer.innerHTML = ''; // Limpa respostas anteriores
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.textContent = answer;
        button.classList.add('answer-btn');
        button.dataset.correct = (index === currentQuestion.correct); // é uma propriedade do botão que indica customização pra resposta correta
        button.addEventListener('click', selectAnswer);
        answerContainer.appendChild(button);
    });
}

function selectAnswer(event){
    if (answersDisabled) return; // Se as respostas estiverem desabilitadas, não faz nada.
    answersDisabled = true; // Desabilita as respostas após a primeira seleção.
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === 'true';
    Array.from(answerContainer.children).forEach(button => {
        if (button.dataset.correct === 'true'){
            button.classList.add('correct');
        }
        else {
            button.classList.add('incorrect');
        };
    });
    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }
    // Espera 1 segundo antes de mostrar a próxima pergunta ou o resultado
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length){
            showQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function showResult(){
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    finalScoreSpan.textContent = score;
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) {
        resultMessage.textContent = "Parabéns! Você acertou todas as perguntas!";
    } else if (percentage >= 75) {
        resultMessage.textContent = "Excelente trabalho! Você acertou a maioria das perguntas.";
    } else if (percentage >= 50) {
        resultMessage.textContent = "Bom trabalho! Você acertou mais da metade das perguntas.";
    } else {
        resultMessage.textContent = "Você pode melhorar! Tente novamente.";
    }
}