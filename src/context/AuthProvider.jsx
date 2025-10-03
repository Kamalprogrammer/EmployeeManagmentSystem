import React, { createContext, useEffect, useState } from "react"
import { getLocalStorage, setLocalStorage } from "../utils/LocaStorage"

export const AuthContext = createContext()

export default function AuthProvider({ children }) {



// to store data from localStorage
const [userData, setUserData]  = useState(null)

// this object will store the data comming from locaStorage

useEffect(()=>{
    setLocalStorage()
    const {employees} = getLocalStorage()
    setUserData(employees)
},[])





// const data =getLocalStorage()
// console.log(data.employees)
// it will give all the data now we will stor it into the setUserData


// setUserData(getLocalStorage())



    return (
        <div>
            <AuthContext.Provider value={[userData, setUserData]}>
            {children}
            </AuthContext.Provider>
        </div>
    )
}