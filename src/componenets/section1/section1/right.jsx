import React from 'react'
import Card from './card'

const Right = (props) => {
  return (
    <div id="right" className='overflow-x-auto overflow-hidden h-155 w-2/3 m-5 p-7 flex gap-5'>
      {props.arr.map((item) => (<Card img={item.img} intro={item.intro} tag={item.tag} />))}
    </div>
  )
}

export default Right
