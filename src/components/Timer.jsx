import { useEffect, useState } from 'react'

const Timer = ({ timeout, onTimeout }) => {
    const [remainingTime, setRemainingTime] = useState(timeout)

    useEffect(() => {
        console.log('timer set')
        const timer = setTimeout(onTimeout, timeout)

        return () => clearTimeout(timer)
    }, [timeout, onTimeout])

    useEffect(() => {
        console.log('interval set')
        const interval = setInterval(() => {
            setRemainingTime((prev) => prev - 10)
        }, 10)

        return () => clearInterval(interval)
    }, [])

    return (
        <progress max={timeout} value={remainingTime}>
            Timer
        </progress>
    )
}

export default Timer
