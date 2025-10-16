'use client'
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import SupportSearch from "@/components/SupportSearch";

export default function Home() {

   const router= useRouter()
   const [showSearch, setShowSearch] = useState(false);

  return (
    <>
   <div className="flex flex-col gap-7 justify-center items-center text-white h-[44vh] px-5 my:0 md:px-0">
    <div className="font-bold text-xl md:text-3xl "> Crowdfund With Purpose</div>
      <p className="text-center w-[80%] md:w-[50%] text-lg">
     GratiFi lets creators launch dreams and fans fuel them. Set up your profile or support someone now.

      </p>
      <div className="flex gap-1">
<Link href={"/login"}>
     <button onClick={()=>{router.push('/main/profile')}} className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
<span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
Start Here
</span>
</button>
</Link>
<Link href={"/about"}>
<button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
<span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
Read More
</span>
</button>
</Link>

<button onClick={() => setShowSearch(true)} className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
<span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
  Search Creator
</span>
</button>
  </div>
       <div className="flex justify-center pb-9">
      {showSearch && <SupportSearch />}
      </div>
    </div>
   
    <div className="bg-white h-1 opacity-10"></div>

    <div className="text-white container mx-auto my-7 px-10">
      <h2 className="text-2xl font-bold text-center mb-10">Your vision, Their support</h2>
      <div className="flex gap-3 justify-center items-center md:justify-around w-full ">
       <div className="item w-[220px]  space-y-3 flex flex-col items-center justify-center ">
        <img width={88} className=" bg-[rgb(109,3,222)] rounded-full p-4" src="/man.gif" alt="" />
        <p className="text-center">Fund yourself, fearlessly</p>
       </div>
        <div className="item w-[220px]  space-y-3 flex flex-col items-center justify-center">
        <img width={88} className=" bg-[rgb(109,3,222)] rounded-full p-4" src="/coin.gif" alt="" />
        <p className="text-center">Raise more. Mean more</p>
       </div>
        <div className="item w-[220px] space-y-3 flex flex-col items-center justify-center">
        <img width={88} className=" bg-[rgb(109,3,222)] rounded-full p-4" src="/group.gif" alt="" />
        <p className="text-center">Your crowd is your capital</p>
       </div>

       
      </div>
    </div>
        <div className="bg-white h-1 opacity-10 mt-12"></div>
   

    <div className="text-white container mx-auto py-8">
      <h2 className="text-2xl font-bold text-center mb-10">Learn About Us</h2>
      <div className="flex gap-3 justify-center items-center md:justify-around  w-full">
       <div className="item w-[220px]  space-y-3 flex flex-col items-center justify-center ">
       <a href="https://www.instagram.com/puruu_angadi/" target="_blank" rel="noopener noreferrer">
  <img src="/insta.png" alt="Instagram" width={90} className="rounded-full" />
</a>
<div>Instagram</div>
       </div>
        <div className="item w-[220px]  space-y-3 flex flex-col items-center justify-center">
        <a href="https://www.linkedin.com/in/puru-angadi/" target="_blank" rel="noopener noreferrer">
  <img src="/linkedIn.png" alt="linkedIn" width={90} className="" />
</a>
<div>LinkedIn</div>
       </div>
      </div>
    </div>
  </>
  );
}




