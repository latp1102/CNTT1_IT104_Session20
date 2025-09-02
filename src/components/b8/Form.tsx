import React, { useReducer } from 'react'
const initialState = {
  name: "",
  email: "",
};

// Định nghĩa reducer
function reducer(state, action) {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    default:
      return state;
  }
}
export default function Form() {
    const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", padding: "20px", borderRadius: "8px", boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center" }}>User Information Form</h2>
      
      <div>
        <label>
          Tên: <br />
          <input
            type="text"
            value={state.name}
            onChange={(e) =>
              dispatch({ type: "SET_NAME", payload: e.target.value })
            }
            style={{ width: "100%", padding: "8px", marginTop: "5px", marginBottom: "10px" }}
          />
        </label>
      </div>

      <div>
        <label>
          Email: <br />
          <input
            type="email"
            value={state.email}
            onChange={(e) =>
              dispatch({ type: "SET_EMAIL", payload: e.target.value })
            }
            style={{ width: "100%", padding: "8px", marginTop: "5px", marginBottom: "15px" }}
          />
        </label>
      </div>

      <div style={{ backgroundColor: "#f9f9f9", padding: "10px", borderRadius: "5px", borderLeft: "4px solid #007bff" }}>
        <h4>Thông tin người dùng:</h4>
        <p>
          <b>Tên:</b> {state.name || "(Chưa nhập)"}
        </p>
        <p>
          <b>Email:</b> {state.email || "(Chưa nhập)"}
        </p>
      </div>
    </div>
  )
}
