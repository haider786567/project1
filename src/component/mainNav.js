import Link from 'next/link'
import React from 'react'

const mainNav = () => {
  return (
    <div>
        <Link href="/mainlayout/home">Home</Link>
        <Link href="/mainlayout/about">About</Link>
        
    </div>
  )
}

export default mainNav
