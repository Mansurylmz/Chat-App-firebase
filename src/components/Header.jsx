import React from 'react'
import { auth } from '../firebase'

const Header = ({room,setRoom}) => {
  return (
   <header className='flex justify-between p-5 border border-gray-200 shadow-lg md:rounded overflow-hidden items-center'>
                   <p className='text-[#242424]'>{auth.currentUser.displayName}</p>
                   <p className='font-semibold'>{room}</p>
                   <button onClick={()=>setRoom(null)} className='bg-black text-white p-2 px-4 rounded-md text-sm cursor-pointer transition hover:bg-black/90'>Farklı Oda</button>
               </header>
  )
}

export default Header