import React, { useEffect } from 'react'

export default function Welcom() {
    useEffect(() => {
        console.log("component welcom đã được render lần đầu!");
        
    }, []);
  return (
    <div>
        <h1>Chào mừng bạn đến với ứng dụng của chúng tôi</h1>
    </div>
  )
}
