import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, provider } from '../firebase'

const LoginPage = () => {
    
    
    const handleLogin=()=>{
        signInWithPopup(auth,provider)
        .then((res)=>{console.log(res.user)})
        .catch((err)=>console.log(err))
    }
    
  return (
    <div className='h-screen grid place-items-center w-full'>
        <div className='bg-white w-[60vw] max-md:w-[90vw] max-w-[600px] h-[50vh] rounded-[10px] flex flex-col justify-center items-center gap-[50px]   text-[#242424] ' >
            <h1 className='text-4xl'>Chat Odası</h1>
            <p className='text-gray-400'>Devam Etmek İçin Giriş Yapın </p>
            <button onClick={handleLogin} className='flex gap-7 items-center  rounded-md border-2 p-2 px-4 hover:bg-gray-100 transition cursor-ponter  shadow-lg border border-gray-300'>
                <img src="/google.png" alt="google" className='w-[30px]' />
                <span>Google İle Giriş Yap</span>
            </button>
        </div>
    </div>
  )
}

export default LoginPage