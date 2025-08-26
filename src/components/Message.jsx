import React from 'react'
import { auth } from '../firebase'
import getUserColor from '../utils/getUser';

const Message = ({data}) => {
    if (data.author.id === auth.currentUser.uid) {
        return (
          <p className="bg-black text-white rounded-[7px_7px_0_7px] self-end message">
            {data.text}
          </p>
        );
      }
  return (
    <div className="flex items-start gap-1">
        <img className='size-[40px] rounded-full' src={data.author.photo} alt="" />
        <div className='flex flex-col gap-1 w-full'>
            <span className='font-bold whitespace-nowrap text-zinc-700' style={{color:getUserColor(data.author)}}>{data.author.name}</span>
            <p className='text-zinc-800 bg-zinc-300 message'>{data.text}</p>
        </div>
    </div>
  )
}

export default Message