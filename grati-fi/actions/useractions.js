'use server'
import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDB from "@/db/connecDb"
import User from "@/models/User"



export const initiate = async (amount, to_username, paymentform) => {
await connectDB()

  let user = await User.findOne({username: to_username})
  const secret = user.razorpaysecret
  const Id = user.razorpayid

  var instance = new Razorpay({ key_id: Id, key_secret: secret })



let options= {
  amount:Number.parseInt(amount),
  currency: "INR",}

  let x= await instance.orders.create(options)

  // create a pending payment database 

  await Payment.create({
    oid:x.id, amount: amount/100, to_user: to_username, name: paymentform.name, message: paymentform.message 
  })
  return x;
}
  export const fetchUser= async (username)=>{
     await connectDB()
    let u = await User.findOne({ username: username })
    let user = u.toObject({ flattenObjectIds: true })
    return user
  }
   
    export const fetchPayments= async (username)=>{
    await connectDB()
    let payments= await Payment.find({to_user: username, done:true}).sort({amount: -1}).limit(10).lean()
    return payments;
  }
 

export const updateProfile = async (data, oldusername) => {
  await connectDB();

  if (oldusername !== data.username) {
    const existingUser = await User.findOne({ username: data.username });
    if (existingUser) {
      return { error: "Username already exists" };
    }

    await User.updateOne({ email: data.email }, data);
    await Payment.updateMany({ to_user: oldusername }, { to_user: data.username });
  } else {
    await User.updateOne({ email: data.email }, data);
  }

  return { success: true };
};


