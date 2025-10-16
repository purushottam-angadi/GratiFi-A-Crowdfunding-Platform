import PaymentPage from '@/components/PaymentPage'
import connectDB from '@/db/connecDb'
import User from '@/models/User'
import { notFound } from "next/navigation"

const Username = async ({ params }) => {
  await connectDB()
  const u = await User.findOne({ username: params.username })
  if (!u) {
    notFound()
  }

  return <PaymentPage username={params.username} />
}

export default Username

export async function generateMetadata({ params }) {
  
    return {
      title: `${params.username} - GratiFi`,
    }
  }