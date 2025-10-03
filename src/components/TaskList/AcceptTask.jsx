export default function AcceptTask({data}){

console.log(data)

    return (
        <div className="flex-shrink-0 h-full  p-2  w-[45%] bg-red-400 rounded-xl ">
                <div className="flex justify-between items-center ">
                    <p className="bg-red-400 text-sm px-3 py-1 rounded">{data.category} </p>
                    <p className="text-sm">{data.taskDate}</p>
                </div>
                <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
                <p className="text-sm mt-2">{data.taskDescription}</p>
            <div className="flex justify-between mt-2">
                <button className="rounded-xl bg-emerald-700 text-white py-2 px-3 hover:bg-emerald-950 hover:text-shadow-indigo-400">Mark As Completed </button>
                <button className="rounded-xl bg-red-700 text-white py-1 px-2">Mark As Rejected </button>
            </div>
            
            
            </div>
    )
}