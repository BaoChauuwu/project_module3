import React, { createContext, useEffect, useReducer } from "react";


export const MotoContext = createContext();
const initialState = {
    Motorbikes: [],
    UserAccounts:[],
}

const reducer = (state,action) => {
    switch (action.type) {
        case 'SET_DATA' :
            return{
                ...state,
                Motorbikes: action.payload,
                UserAccounts: action.payload
            }

            default:
                return state;
    }
}

export const MotoProvider = ({children})=> {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    fetch('http://localhost:5000/Motorbikes') // ✅ sửa URL
      .then(res => res.json())
      .then(data => {
        dispatch({ type: 'SET_DATA', payload: data });
      });
  }, []);

  return (
    <MotoContext.Provider value={{ state, dispatch }}>
      {children}
    </MotoContext.Provider>
  );
};
