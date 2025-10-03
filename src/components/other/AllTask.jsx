import { useContext } from "react"
import { AuthContext } from "../../context/AuthProvider"

export default function AllTask(){

    const [userData, setUserData]= useContext(AuthContext)
    return(
        <div className="bg-[#1c1c1c] p-5 rounded mt-5 h-60 ">

            <div className="bg-red-400 mb-2 py-2 px-4 flex justify-end rounded">
                <h2 className="w-1/5 bg-red-600">Employee Name</h2>
                <h3 className="w-1/5 bg-red-600">New Task</h3>

                <h3 className="w-1/5 bg-red-600">Active Task</h3>
                <h5 className="w-1/5 bg-red-600">Completed</h5>
                <h5 className="w-1/5 bg-red-600">Faild</h5>
            </div>


           <div className="h-[80%] overflow-auto ">
            {userData.map(function(elem,idx){
                 // console.log(elem)
            return<div key={idx} 
            className="bg-black-700 mb-2 py-2 px-4 flex justify-between rounded">
                <h2 className="w-1/5 text-red-300  text-center">{elem.firstName}</h2>
                <h3 className="w-1/5 text-blue-300 text-center">{elem.taskCount.newTask}</h3>
                <h5 className="w-1/5 text-yellow-300 text-center">{elem.taskCount.active}</h5>
                <h5 className="w-1/5 text-green-300 text-center">{elem.taskCount.completed}</h5>
                <h5 className="w-1/5 text-red-300 text-center">{elem.taskCount.faild}</h5>
            </div>
           })}
           </div>
            
        </div>
    )

}