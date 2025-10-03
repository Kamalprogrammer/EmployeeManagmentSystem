import { useState } from "react"
import { setLocalStorage } from "../../utils/LocaStorage"

export default function Header(props) {

console.log(props)

    //    if(data){
    //     setuserName('admin')
    //    }else{
    //     setuserName(data.firstName)
    //     // console.log(data.firstName)
    //    }

    const logOutUser = () => {
        localStorage.setItem('loggedInUser', '')
        // to make page reload 
        // console.log(props.changeUser)
        // window.location.reload()

        // making data removed after pressed logOut button 
        console.log(props)
        props.changeUser('')
    }
    return (
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-medium">Hello <br /> <span className="text-3xl font-semibold">
                userName</span></h1>
            <button onClick={logOutUser} className="bg-red-500 text-lg font-medium text-white px-5 py-2">Log Out</button>
        </div>
    )
}