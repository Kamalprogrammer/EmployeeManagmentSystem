export default function NewTask({data}){
    return(
         <div className="flex-shrink-0 h-full  p-2  w-[45%] bg-pink-600 rounded-xl ">
                <div className="flex justify-between items-center ">
                    <p className="bg-red-400 text-sm px-3 py-1 rounded">
                        {data.category}
                    </p>
                    <p className="text-sm">{data.taskDate}</p>
                </div>
                <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
                <p className="text-sm mt-2">{data.taskDescription}</p>
                <div className="mt-2">
                
                    <button className="bg-emerald-800rounded-full w-full text-white">Accept Task</button>
                </div>
            </div>
    )
}