const questions = [
    {
        question : 'Lequel est le meilleur joueur du monde',
        answers : [
            {text : 'Messi', correct : true},
            {text : 'Ronaldo 7', correct : false},
            {text : 'Neymar', correct : false},
            {text : 'Maradona', correct : false}
        ]
    },
    {
        question : 'Lequel est le meilleur chanteur du monde',
        answers : [
            {text : 'Dadju', correct : false},
            {text : 'Gims', correct : false},
            {text : 'Jackson', correct : true},
            {text : 'Youssoufa', correct : false}
        ]
    },
    {
        question : 'Lequel est le meilleur humoriste du monde',
        answers : [
            {text : 'Michel Gaou', correct : false},
            {text : 'Boukary', correct : true},
            {text : 'Mamane', correct : false},
            {text : 'Agalawal', correct : false}
        ]
    },
    {
        question : 'Lequel est le meilleur copiste du monde',
        answers : [
            {text : 'Kisse', correct : true},
            {text : 'Bane', correct : false},
            {text : 'Kakashi', correct : false},
            {text : 'Goboru', correct : false}
        ]
    }
]

const questionEl = document.getElementById("question")
const answerButtons = document.getElementById("answer-buttons")
const nextButton = document.getElementById("next-button")

let currentNextIndex = 0
let score = 0

function startQuiz(){
    currentNextIndex = 0
    score = 0

    nextButton.innerHTML = "Next"
    showQuestion()

}

function showQuestion(){
    resetState()
    let currentQuestion = questions[currentNextIndex]
    let questionNO = currentNextIndex + 1
    questionEl.innerHTML =questionNO  + '.' + currentQuestion.question

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button')
        button.innerHTML = answer.text
        button.classList.add('btn')
        answerButtons.appendChild(button)

        nextButton.style.display = 'none'

        if(answer.correct){
            button.dataset.correct = answer.correct
        }
    })
    answerButtons.addEventListener('click',selectAnswer)
    
}

function resetState(){
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e){
    let selecBtn = e.target
    let IsCorrect = selecBtn.dataset.correct === 'true'

    if(IsCorrect){
        selecBtn.classList.add('correct')
        score++
    }
    else{
        selecBtn.classList.add('incorrect')
    }

    nextButton.style.display='block'

    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct){
            button.classList.add('correct')
        }

        button.disabled = 'true'
    })
}

nextButton.addEventListener('click',()=>{
    if(currentNextIndex < questions.length){
        handleNextButton()
    }
    else{
        startQuiz()
    }
})

function handleNextButton(){
    currentNextIndex++

    if(currentNextIndex < questions.length){
        showQuestion()
    }
    else{
        showScore()
    }
}

function showScore(){
    resetState()
    questionEl.innerHTML =`You scored ${score} out of ${questions.length}!`
    nextButton.innerHTML = 'Play Again'
}
startQuiz()