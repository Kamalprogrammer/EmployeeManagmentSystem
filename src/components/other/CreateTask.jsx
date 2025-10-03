import { useContext, useReducer, useState } from "react"
import { compile } from "tailwindcss";
import { AuthContext } from "../../context/AuthProvider";

export default function CreateTask() {

    // two way binding 
    const [taskTitle, setTaskTitle] = useState('');
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const [userData, setUserData] = useContext(AuthContext)
    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()
        setNewTask({
            taskTitle, taskDescription,
            taskDate, category, active: false,
            newTask: true, faild: false, completed: false
        })


        const data = userData



        // const data = JSON.parse(localStorage.getItem('employees'))
        data.forEach(function (elem) {
            if (asignTo == elem.firstName) {
                elem.tasks.push(newTask)
                // elem.taskCounts.newTask = elem.taskCounts.newTask + 1

            }
        })

        setUserData(data)
        console.log(data)
        
        setTaskDate("")
        setAsignTo("")
        setCategory("")
        setTaskDescription("")
        setTaskTitle("")
    }
    return (
        <div className="p-5 bg-[#1c1c1c] mt-5 rounded">
            <form onSubmit={(e) => {
                submitHandler(e)
            }} action="" className="flex flex-wrap w-full items-start justify-between" >
                <div className="w-1/2 flex flex-col gap-3" >
                    <div>
                        <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                setTaskTitle(e.target.value)
                            }}
                            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4" type="text" placeholder="Enter Your Task " />

                    </div>
                    <div>
                        <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
                        <input
                            value={taskDate}
                            onChange={(e) => {
                                setTaskDate(e.target.value)
                            }}
                            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4" type="date" placeholder="dd/mm/yyyy" />
                    </div>
                    <div>
                        <h3 className="text-sm text-gray-300 mb-0.5">Assign to</h3>
                        <input
                            value={asignTo}
                            onChange={(e) => {
                                setAsignTo(e.target.value)
                            }}

                            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4" type="text" placeholder="employee name" />
                    </div>
                    <div>
                        <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
                        <input
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                            }}

                            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-4" type="text" placeholder="desing,dev,etc" />
                    </div>





                </div>




                <div className="w-2/5 flex flex-col items-start  ">
                    <h3 className="text-sm text-gray-300 mb-0.5 ">Discription</h3>
                    <textarea
                        value={taskDescription}
                        onChange={(e) => {
                            setTaskDescription(e.target.value)
                        }}

                        className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px]" name="" id="" cols="30" rows="10"></textarea>
                    <button className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full ">Create task</button>

                </div>












            </form>
        </div>
    )
}