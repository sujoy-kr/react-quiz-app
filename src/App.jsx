import { useState } from 'react'

import Header from './components/Header.jsx'
import Quiz from './components/Quiz.jsx'
import StartScreen from './components/StartScreen.jsx'

function App() {
    const [gameStarted, setGameStarted] = useState(false)

    function handleStartGame() {
        setGameStarted(true)
    }

    return (
        <>
            <Header />
            <main>
                {!gameStarted ? (
                    <StartScreen onStart={handleStartGame} />
                ) : (
                    <Quiz />
                )}
            </main>
        </>
    )
}

export default App
