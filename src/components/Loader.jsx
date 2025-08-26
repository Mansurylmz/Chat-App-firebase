import React from 'react'

const Loader = () => {
  return (
    <div className='h-screen grid place-items-center w-full'>
         <div className='bg-white text-[#242424]  p-[50px_60px] rounded-[10px]  w-[80vw] max-w-[400px] '>
         <div className="loader">
  <div className="wrapper">
    <div className="circle"></div>
    <div className="line-1"></div>
    <div className="line-2"></div>
    <div className="line-3"></div>
    <div className="line-4"></div>
  </div>
</div>
         </div>
    </div>
  )
}

export default Loader