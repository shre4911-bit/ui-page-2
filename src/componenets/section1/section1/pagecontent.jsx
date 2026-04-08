import React from 'react'
import Right from './right'
import Left from './left'

const Pagecontent = (props) => {
  return (
    <div className='flex gap-10 overflow-x-hidden'>
      <Left />
      <Right arr={props.arr} />
    </div>
  )
}

export default Pagecontent
