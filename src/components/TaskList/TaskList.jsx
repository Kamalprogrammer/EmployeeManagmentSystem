import AcceptTask from "./AcceptTask";
import CompletedTask from "./CompleteTask";
import FaildTask from "./FaildTask";
import NewTask from "./NewTask";

export default function TaskList({data}) {
    return (
        <div id="TaskList" className=" flex gap-5 flex-wrap overflow-x-auto h-auto w-full mt-10 justify-between" >
         {data.tasks.map((elem,idx)=>{
            // console.log(elem)


            // now we need to pass data 
            if(elem.active){
                return <AcceptTask key={idx} data={elem}/>
            }
            if(elem.newTask){
                return<NewTask  key={idx} data={elem}/>
            }
            if(elem.completed){
                return<CompletedTask  key={idx} data={data}/>
            }
            if(elem.faild){
                return <FaildTask  key={idx} data={data}/>
            }
         })}
           
           
            


        </div>
    )
}