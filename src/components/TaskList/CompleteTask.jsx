export default function CompletedTask({data}){
    return(
         <div className="flex-shrink-0 h-full  p-2  w-[45%] bg-blue-600 rounded-xl ">
                <div className="flex justify-between items-center ">
                    <p className="bg-red-400 text-sm px-3 py-1 rounded">{data.category}</p>
                    <p className="text-sm">{data.taskDate}</p>
                </div>
                <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
                <p className="text-sm mt-2">{data.taskDescription}</p>
            <div className="mt-2">
                <button
                className="w-full bg-amber-300 text-white rounded-full"
                >Completed Task</button>
            </div>
            
            
            </div>
    )
}