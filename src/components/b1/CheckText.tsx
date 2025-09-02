import React, { useState } from 'react'

export default function CheckText() {
    const [text, setText] = useState("");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setText(e.target.value);
    }
  return (
    <div>
        <h1>Kiểm tra độ dài chuỗi nhập vào</h1>
        <input type="text" value={text} onChange={handleChange} placeholder="nhập vào đây"/>
        {text.length > 5 && (
            <p>Chuỗi nhập vào dài hơn 5 ký tự</p>
        )}
    </div>
  )
}
