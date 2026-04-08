import React from 'react'
import Navbar from './navbar'
import Pagecontent from './pagecontent'

const Section1 = (props) => {
  return (
    <div className=' bg-white h-screen w-screen'>
      <Navbar />
      <Pagecontent arr={props.arr} />
    </div>
  )
}

export default Section1
