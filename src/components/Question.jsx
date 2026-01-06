import Timer from './Timer'
import Answers from './Answers'

const Question = ({
    onSkipAnswer,
    activeQuestionIndex,
    questions,
    userAnswers,
    answerState,
    handleSelectAnswer,
}) => {
    return (
        <div id='question'>
            <Timer timeout={3000} onTimeout={onSkipAnswer} />
            <h2>{questions[activeQuestionIndex].text}</h2>
            <Answers
                selectedAnswer={userAnswers[userAnswers.length - 1]}
                answers={questions[activeQuestionIndex].answers}
                answerState={answerState}
                onSelect={handleSelectAnswer}
            />
        </div>
    )
}

export default Question
