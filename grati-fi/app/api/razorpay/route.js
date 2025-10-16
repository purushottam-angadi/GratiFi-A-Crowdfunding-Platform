import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/models/Payment";
import User from "@/models/User";
import connectDB from "@/db/connecDb";  


export const POST = async (req) => {
    await connectDB();
    let body= await req.formData();
    body= Object.fromEntries(body);

    // check if razorpay order id is present in the server
   let p= await Payment.findOne({oid:body.razorpay_order_id});
    if (!p)
    {
        return NextResponse.json({success:false, messsage:"Order id not found"})
    }

 // fetch the secret of the user who is getting the payment 
    let user = await User.findOne({username: p.to_user})
    const secret = user.razorpaysecret
    
    // verify the payment
    let x= validatePaymentVerification({"order_id":body.razorpay_order_id,
    "payment_id":body.razorpay_payment_id},
      body.razorpay_signature,secret)

    if (x)
    {
        const update= await Payment.findOneAndUpdate({oid: body.razorpay_order_id},{done:"true"}, {new: true})
        return NextResponse.redirect(`http://localhost:3000/${update.to_user}/?paymentdone=true`)

    }
    else{
        NextResponse.error("Payment verification Falied")
    }
}

