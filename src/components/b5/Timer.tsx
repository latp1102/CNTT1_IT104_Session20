import React, { useEffect, useState } from 'react'

export default function Timer() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => {
            setCount((prev) => prev + 1);
        }, 1000);
        console.log("Timer bắt đầu");
        
        return () => {
            clearInterval(timer);
            console.log("timer đã dừng");
            
        }
    }, []);
  return (
    <div>
        <h2>Bộ đếm thời gian</h2>
        <p>Giây trôi qua: <b>{count}</b></p>
    </div>
  )
}
