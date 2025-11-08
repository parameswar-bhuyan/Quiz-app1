const questions = [
    {
        question: "who is the father of AI ?",
        answers: [
            { text: "John McCarthy", correct: true},
            { text: "Reynold B.Johnson", correct: false},
            { text: "C.V.Raman", correct: false},
            { text: "Tim Berners-Lee", correct: false},               
        ]
    },
    {
      question: "what is the capital of Japan ?",
        answers: [
            { text: "Tokyo", correct: true},
            { text: "Yokohama", correct: false},
            { text: "Osaka", correct: false},
            { text: "Nagoya", correct: false},  
        ]               
    },
    {
      question: "what is the capital of Australia?",
        answers: [
            { text: "Perth", correct: false},
            { text: "Melbourne", correct: false},
            { text: "Sydney", correct: false},
            { text: "Canberra", correct: true},           
        ]    
    },
    {
        question: "what is the hardest natural substance on Earth ?",
        answers: [
            { text: "Gold", correct: false},
            { text: "Diamond", correct: true},
            { text: "Aluminium", correct: false},
            { text: "silver", correct: false},               
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
     currentQuestionIndex = 0;
     score = 0;
     nextButton.innerHTML = "Next";
     showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer);
     });
}


function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display="block";
 }

 function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
 }

  function handleNextButton(){
      currentQuestionIndex++;
       if(currentQuestionIndex < questions.length){
           showQuestion();
       }else{
            showScore();
       }
    }
      
    

 nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();

    }
});

startQuiz();