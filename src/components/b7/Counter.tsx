import React, { useReducer } from 'react'

const reducer = (state, action) => {
    switch(action.type){
        case "INCREMENT":
            return {count: state.count + 1};
        case "DECREMENT":
            return {count: state.count - 1};
        default:
            return state;            
    }
}
export default function Counter() {
    const [state, dispatch] = useReducer(reducer, {count: 0});
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Số đếm: {state.count}</h1>
      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Tăng
      </button>
      <button onClick={() => dispatch({ type: "DECREMENT" })} style={{ marginLeft: "10px" }}>
        Giảm
      </button>
    </div>
  )
}
