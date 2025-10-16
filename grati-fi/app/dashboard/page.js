'use client'
import React, {useEffect} from 'react'
import Dashboard from '@/components/Dashboard';
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter } from 'next/navigation';
const page = () => {
  const { data: session } = useSession()
   useEffect(() => {
   document.title = "Dashboard - GratiFi"
   }, [])
    
  return (
   <Dashboard/>
  )
}

export default page

