export default function TaskListNumbers({data}){

    // console.log(data.taskCount.failed)
    return(
        <div className="flex mt-10 justify-between gap-5 screen">
            <div className="rounded-xl w-[45%]   py-6 px-9 bg-red-400" >
                <p className="text-3xl font-semibold">{data.taskCount.newTask}</p>
                <p className="text-xl font-medium">New Task</p>
            </div>
            <div className="rounded-xl w-[45%]  py-6 px-9 bg-emerald-400" >
                <p className="text-3xl font-semibold">{data.taskCount.completed}</p>
                <p className="text-xl font-medium">Completed Task</p>
            </div>
            <div className="rounded-xl w-[45%]  py-6 px-9 bg-blue-400" >
                <p className="text-3xl font-semibold">{data.taskCount.active}</p>
                <p className="text-xl font-medium">Accepted Task</p>
            </div>
            <div className="rounded-xl w-[45%]  py-6 px-9 text-black bg-orange-400" >
                <p className="text-3xl font-semibold">{data.taskCount.faild}</p>
                <p className="text-xl font-medium">FaildTask</p>
            </div>
        </div>
    )
}






//  {
//     "id": 1,
//     "firstName": "Arjun",
//     "email": "employee1@example.com",
//     "password": "123",
//     "tasks": [
//       {
//         "active": true,
//         "taskNumber": 2,
//         "newTask": true,
//         "completed": false,
//         "failed": false,
//         "taskTitle": "Fix login bug",
//         "taskDescription": "Resolve the issue with login form validation.",
//         "taskDate": "2025-09-28",
//         "category": "Development"
//       },
//       {
//         "active": false,
//         "taskNumber": 1,
//         "newTask": false,
//         "completed": true,
//         "failed": false,
//         "taskTitle": "Update user profile page",
//         "taskDescription": "Redesign the layout of the profile section.",
//         "taskDate": "2025-09-25",
//         "category": "Design"
//       },
//       {
//         "active": false,
//         "taskNumber": 3,
//         "newTask": false,
//         "completed": false,
//         "failed": true,
//         "taskTitle": "Prepare API documentation",
//         "taskDescription": "Write detailed docs for authentication APIs.",
//         "taskDate": "2025-09-20",
//         "category": "Documentation"
//       }
//     ],
//     "taskCount": {
//       "active": 1,
//       "newTask": 1,
//       "completed": 1.
//     }
//   },

