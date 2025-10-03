import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocaStorage'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState([])


 // reciving data from Context 
const [userData,setUserData] = useContext(AuthContext)


// handling the userWhoLoggedIn

useEffect(()=>{
  const loggedInUser = localStorage.getItem('loggedInUser')

  if(loggedInUser){
    // console.log("User Logged In Hei ")
    const userData = JSON.parse(loggedInUser)
    setUser(userData.role)
    setLoggedInUserData(userData.data)

    console.log(userData)
  }
},[])

 
// here we are calling setLocalStorage function  to set and get data from locaStorage 
useEffect(()=>{
  setLocalStorage()
  getLocalStorage()

},[])





  const handleLogin = (email, password) => {
    if (email == 'admin@me.com' && password == '123') {
      setUser('admin')

      // setting logged in user 
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))

    }else if (userData) {
      const employee = userData.find((e)=>email==e.email && e.password==password)
      // here we will get who is logged in 
      if(employee){
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employee', data:employee}))
      }

    }
    else {
      alert("Invalid Credetials");
    }
  }
  // handleLogin('admin@me.com',123)

 


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {/* user hei to kuchh mt kholo or nahi to Login de do  */}
      {/* handling component base in creditials  */}

      {user == 'admin' ? <AdminDashboard changeUser = {setUser} /> : (user=='employee'? <EmployeeDashboard changeUser = {setUser} data={loggedInUserData}/>:null)}

      {/* <Login/> */}
      {/* <EmployeeDashboard/> */}
      {/* <AdminDashboard/> */}

    </>
  )
}

export default App


// 2:15:59
