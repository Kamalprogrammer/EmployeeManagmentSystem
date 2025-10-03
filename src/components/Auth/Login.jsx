import { useState } from "react";

export default function Login({handleLogin}) {
// console.log(handleLogin)

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const submithandler = (e)=>{
        e.preventDefault();
        handleLogin(email, password)
        // console.log("email is: ",email)
        // console.log("password is: ",password)
        
    }



    return (
        <div className="flex h-screen w-screen items-center justify-center border-1 border-white">

            <div className="border-2 rounded-xl p-10  border-emerald-600 ">
                <form action=""
                onSubmit={(e)=>{
                    submithandler(e)
                }}
                    className="flex flex-col items-center justify-center ">

                    <input
                    name=""
                    id=""
                        value={email}
                        onChange={(e)=>{
                            setEmail(e.target.value)
                            // console.log(email)
                        }}
                        required
                        type="email"
                        placeholder="Enter Your UserName/ Email"
                        className=" mt-3 outline-none bg-transparent border-2 border-emerald-600 py-3 px-5 rounded-full placeholder:text-gray-400"
                    />
                    <input
                        name=""
                        id=""
                        value={password}
                        onChange={(e)=>{
                            setPassword(e.target.value);
                        }}
                        className=" mt-3 outline-none bg-transparent border-2 border-emerald-600 py-3 px-5  rounded-full placeholder:text-gray-400"
                        required
                        type="password"
                        placeholder="Enter Your Password " />
                    <button
                        className="mt-5 bg-emerald-600 w-[100%]  text-white border-none py-3 px-5  outline-none hover:bg-emerald-600 rounded-full border-emerald-600     "
                    >Log In</button>


                </form>
            </div>


        </div>
    )
} 