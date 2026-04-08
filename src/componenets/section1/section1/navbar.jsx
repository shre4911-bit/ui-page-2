import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between flex-col'>
      <h1 className='bg-black text-white w-1/9 flex justify-center align-middle mt-5 absolute ml-11 text-xl rounded-full'>
      Target Audience
      </h1>
      <button className='w-fit px-4 py-1 self-end mr-5 mt-5 text-black border border-gray-400 rounded-full'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
