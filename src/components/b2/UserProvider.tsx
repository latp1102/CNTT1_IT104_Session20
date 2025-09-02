// import React, { useState } from 'react'

// export default function UserProvider() {
//     const [user, setUser] = useState({name: "", email: ""});
//     const [submit, setSubmit] = useState(null);
//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const {name, value} = e.target;
//         setUser((prev) => ({
//             ...prev, [name]: value,
//         }));
//     }
//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setSubmit(user);
//     }
//   return (
//     <div>
//         <h2>Thông tin người dùng</h2>
//         <form onSubmit={handleSubmit}>
//             <input type="text" placeholder="nhập tên" onChange={handleChange}/>
//             <input type="text" placeholder="nhập email" onChange={handleChange}/>
//             <button type="submit">Gửi</button>
//         </form>
//         {submit && (
//             <div>
//                 <p><b>Tên: </b>{submit.name}</p>
//                 <p><b>Email: </b>{submit.email}</p>
//             </div>
//         )}
//     </div>
//   )
// }
import React, { useState } from "react";

export default function UserProfile() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(user);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 shadow-lg rounded">
      <h2 className="text-xl font-bold mb-4">Thông tin người dùng</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Nhập tên"
          value={user.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Nhập email"
          value={user.email}
          onChange={handleChange}
        />
        <button
          type="submit"
        >
          Gửi
        </button>
      </form>

      {submitted && (
        <>
          <p><strong>Tên:</strong> {submitted.name}</p>
          <p><strong>Email:</strong> {submitted.email}</p>
        </>
      )}
    </div>
  );
}
