import React, { useContext, useState } from 'react'
import { context } from './Data'
import { IoMdArrowDropdown } from "react-icons/io";
import { IoMdArrowDropup } from "react-icons/io";



const App = () => {
  let data = useContext(context)
  // console.log(data)

  const [showIndex, setshowIndex] = useState(null)
  return (
    <div className='outside-parent'>
      <div className='inside-parent'>
        {data.map((elem, idx) => {
          return <div key={elem.id} className='accordion'>
            <button
              onClick={() => {
                setshowIndex(idx)
              }}>{elem.accordionHead} {showIndex == idx ? <IoMdArrowDropup /> : <IoMdArrowDropdown />}
            </button>
            {showIndex == idx && <div className='desc'>{elem.accordionDesc} </div>}
          </div>
        })}
      </div>
    </div>
  )
}

export default App