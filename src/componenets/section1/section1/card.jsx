import React from 'react'
import { MoveRight } from 'lucide-react'



const Card = (props) => {
  return (
    <div className='h-full w-70 rounded-3xl overflow-hidden relative  shrink-0 '>
      <img className='object-cover h-full w-full' src= {props.img} />
      <div className=' absolute top-0 left-0 h-full w-full p-5 flex  flex-col'>
        <h1 className='text-2xl rounded-full bg-white w-10 h-10 flex justify-center items-center'>{props.intro}</h1>
        <p className=' mt-65 p-5 text-white'>Lorem ipsum dolor sit amet consectetur ariosam magni omnis quaerat explicabo suscipit molissimos delectus laborum quod labore fuga maiores debitis.</p>
        <div className=' flex justify-between'>
        <button className='w-fit px-5 py-2  text-black border  bg-blue-700 rounded-full mb-2'>{props.tag}</button>
        <button className='w-fit px-2 text-black border bg-blue-700 rounded-full '><MoveRight /></button>
        </div>
      </div>
    </div>
  )
}

export default Card
