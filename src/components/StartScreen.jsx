export default function StartScreen({ onStart }) {
    return (
        <div id='start-screen'>
            <h2>Welcome to my quiz app!</h2>
            <p style={{ color: '#aaa', marginBottom: '2rem' }}>
                Test your general knowledge across science, history, and
                geography.
            </p>
            <button onClick={onStart}>Start Quiz</button>
        </div>
    )
}
