"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { fetchUser } from '@/actions/useractions'
import { fetchPayments } from '@/actions/useractions'
import { initiate } from '@/actions/useractions'
import { useSession } from 'next-auth/react'
import { get, set } from 'mongoose'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';
import connectDB from '@/db/connecDb'


const PaymentPage = ({ username }) => {
  //   const { data: session } = useSession()
  const cleanUsername = username.replace(/%20/g, " ").trim();
  const [paymentform, setpaymentform] = useState({})
  const [currentUser, setcurrentUser] = useState({})
  const [payments, setPayments] = useState([])
  const router = useRouter()

  const searchParams = useSearchParams();

  useEffect(() => {
    getdata()
  }, [])

  useEffect(() => {
    if (searchParams.get("paymentdone") == "true") {
      toast('Thanks for your donation!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    }
    router.push(`/${username}`)

  }, [])


  const handlechange = (e) => {
    setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
  }

  const getdata = async () => {
    let usernamee = await fetchUser(username)
    setcurrentUser(usernamee)
   
    let dbpayments = await fetchPayments(username)
    setPayments(dbpayments)
  
  }

  const isDisabled = !paymentform.amount || isNaN(paymentform.amount) || Number.parseInt(paymentform.amount) <= 0;



  const pay = async (amount) => {
    let a = await initiate(amount, username, paymentform)
    let orderId = a.id;
    var options = {
      "key": process.env.NEXT_PUBLIC_KEY_ID, // Enter the Key ID generated from the Dashboard
      "amount": amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      "currency": "INR",
      "name": "GratiFi",
      "description": "Test Transaction",
      "image": "https://example.com/your_logo",
      "order_id": orderId, //This is a sample Order ID. Pass the id obtained in the response of Step 1
      "callback_url": "http://localhost:3000/api/razorpay",
      "prefill": {
        "name": "Gaurav Kumar",
        "email": "gaurav.kumar@example.com",
        "contact": "9000090000"
      },
      method: {
        upi: true, // ✅ enable UPI
        card: true,
        netbanking: true,
        wallet: true,
      },

      "notes": {
        "address": "Razorpay Corporate Office"
      },
      "theme": {
        "color": "#3399cc"
      }
    };
    var rzp1 = new Razorpay(options);
    rzp1.open();



  }
  return (<>
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light" />
    {/* Same as */}
    <ToastContainer />

    <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
<div className='cover w-full bg-red-50 relative'>
                <img className='object-cover w-full h-48 md:h-[350] shadow-sm' src={currentUser.coverpic} alt="" />
                <div className='absolute -bottom-20 right-[32%] md:right-[45%] border-white overflow-hidden border-2 rounded-full size-36'>
                    <img className='rounded-full object-cover size-36' width={128} height={128} src={currentUser.profilepic} alt="" />
                </div>
            </div>
    

    <div className="details flex justify-center items-center my-24 flex-col gap-2 ">
      <div className='text-white text-lg text-center font-serif font-bold'>
        {cleanUsername}
      </div>

      <div className='text-slate-400 text-center w-[50%] font-serif font-bold'>
         "{currentUser.aboutme}"
      </div>

      <div className='text-slate-400 text-center w-[80%] '>
     Be a part of {cleanUsername}’s story, contribute what you can!

      </div>
      <div className='text-slate-400  text-center w-[80%]'>
      {payments.length} payments. ₹{payments.reduce((a, b) => a + b.amount, 0)} raised
      </div>

      <div className="payment flex flex-col md:flex-row gap-5 w-[80%] my-12  ">
        <div className="makepayment  text-white w-full md:w-1/2 rounded-xl border p-10 bg-black">
          <h1 className='text-xl pb-6 font-serif text-center font-bold '>Make Payment</h1>
          {/* input name and message */}

          <input type="text" onChange={handlechange} name="name" placeholder='Enter Name' className='w-full bg-slate-800 p-2 rounded-lg text-white mb-4' />
          <input type="text" onChange={handlechange} name="message" placeholder='Enter Message' className='w-full bg-slate-800 p-2 rounded-lg text-white mb-4' />
          <div className='flex gap-2'>
            <input type="text" onChange={handlechange} name="amount" placeholder='Enter Amount' className='w-full bg-slate-800 p-2 rounded-lg text-white mx-auto block' />
          <div> <button
  onClick={() => pay(Number.parseInt(paymentform.amount) * 100)}
  type="button"
  disabled={isDisabled}
  className={`text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 
    ${isDisabled
      ? 'bg-slate-600 cursor-not-allowed'
      : 'bg-gradient-to-br from-purple-900 to-blue-900 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800'
    }`}
>
  Pay
</button>
</div>

          </div>
          {/* Or choose these buttons */}
          <div className='flex flex-col md:flex-row gap-2 mt-4'>
            <button className='bg-slate-800 p-3 rounded-lg' onClick={() => { pay(1000) }}>Pay 10/-</button>
            <button className='bg-slate-800 p-3 rounded-lg' onClick={() => { pay(3000) }} >Pay 30/-</button>
            <button className='bg-slate-800 p-3 rounded-lg' onClick={() => { pay(5000) }}>Pay 50/-</button>
          </div>
        </div>

        <h2></h2>
        <div className="supporters  text-white w-full md:w-1/2 rounded-xl border p-10 bg-black">
          <h1 className='text-xl pb-6 font-serif text-center font-bold '>Supporters</h1>
          <ul className='text-lg'>
            {payments.length==0 && <li className="text-center">No payments yet</li>}
            {payments.map((p, i) => {
              return (<li key={i} className='flex gap-3 items-center mb-4'>
                <img width={25} className=" rounded-full border " src="profile2.png" alt="" />
                <span >{p.name} donated <span className='font-bold'> ₹{p.amount}</span> ,with a message: "{p.message}"</span>
              </li>)
            })}


          </ul>
        </div>

      </div>
    </div>



  </>)
}

export default PaymentPage
