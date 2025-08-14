import { useState, useEffect } from "react";

function Timer({}) {
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);
        
        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <div className="text-center mt-4">
                <h2>⏱ Минуло секунд: {seconds}</h2>
            </div>
        </>
    )
}

export default Timer;