import { signOut } from 'firebase/auth'
import React from 'react'
import { auth } from '../firebase'

const RoomPage = ({setRoom}) => {

    const handleSubmit=(e)=>{
        e.preventDefault()
        const room=(e.target[0].value.trim().toLowerCase())
        setRoom(room)
    }
    const handleLogout=(e)=>{
        e.preventDefault()
        signOut(auth)
        
    }

  return (
    <div className='h-screen w-full grid place-items-center'>
        <form onSubmit={handleSubmit} className='bg-white text-[#242424]  p-[50px_60px] rounded-[10px] flex flex-col gap-10 text-center w-[80vw] max-w-[400px]'>
            <h1 className='text-4xl'>Chat Odası</h1>
            <p className='text-gray-400'>Hangi Odaya Gireceksiniz</p>
            <input type="text" placeholder='ör:whatsApp' required className='border border-gray-300 rounded-md shadow-lg p-2 px-4' />
            <button type='submit' className='bg-zinc-700 border border-gray-300 rounded-md p-2 text-white hover:bg-zinc-800 transition  cursor-pointer'>Odaya Gir</button>
            <button type='button'  onClick={handleLogout} className='bg-red-500 border border-gray-300 rounded-md p-2 text-white hover:bg-red-600 transition  cursor-pointer'>Çıkış Yap</button>
        </form>
    </div>
  )
}

export default RoomPage