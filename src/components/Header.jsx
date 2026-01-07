import logoImg from '../assets/quiz-logo.png'

export default function Header() {
    return (
        <header>
            <img src={logoImg} alt='App Logo' />
            <h1>WiseUp</h1>
        </header>
    )
}
