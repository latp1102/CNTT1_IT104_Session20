import React, { useEffect, useState } from 'react'

export default function PageTitle() {
  const [name, setName] = useState("");
  useEffect(() => {
    if(name){
      document.title = `Chào ${name}`;
    } else {
      document.title = "Trang web của bạn";
    }
  }, [name]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  }
  return (
    <div>
      <h2>Chào mừng bạn đến với trang của chúng tôi!</h2>
      <input type="text" value={name} onChange={handleChange}/>
      <p>Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường tên</p>
    </div>
  )
}
