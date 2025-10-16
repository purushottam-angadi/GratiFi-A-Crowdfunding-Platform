import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className=' bg-black flex justify-center text-white items-center px-5 h-16'>
<p> Copyright &copy; {currentYear} GratiFi - All rights reserved
</p>
    </footer>
  )
}

export default Footer
