import { collection, onSnapshot,query,where,orderBy } from 'firebase/firestore'
import React, { useEffect, useRef, useState } from 'react'
import { auth, db } from '../firebase'
import Message from './Message'

const Main = ({room}) => {
  const lastMsgref=useRef()
  const containerref=useRef()
  
  const [isAtBottom,setIsAtBottom]=useState(true)
  const [messages,setMessages]=useState([])
  useEffect(()=>{
   const collectionRef=collection(db,"messages")
   const q=query(collectionRef,where("room","==",room),orderBy("createdAt","asc"))
   const unsub=onSnapshot(q,(data)=>{
    const temp=[]
    data.docs.forEach((doc)=>{
      temp.push(doc.data())
    })
    setMessages(temp)
   
   })
   return ()=>unsub()
  },[])

//scrollun yerini tespit et
  useEffect(()=>{
    const handleScroll=()=>{
     if(containerref.current){
       const {scrollTop,scrollHeight,clientHeight}=containerref.current
       setIsAtBottom(scrollTop+clientHeight>=scrollHeight-200)
     }
    }
    if(containerref.current){
       containerref.current.addEventListener("scroll",handleScroll)
    }
   },[])


  // her yeni mesaj geldiginde son dive odaklan
  useEffect(() => {
    if (messages.length > 0) {
      const lastMsg = messages[messages.length - 1];

      if (lastMsg.author.id === auth.currentUser.uid) {
        // eğer son mesajı oturumu açık kullanıcı attıysa attıysa her koşulda en aşşağıya kaydır:
        scrollToBottom();
      } else if (isAtBottom) {
        // eğer son mesajı farklı bir kullanıcı attıysa sadece isAtBottom true ise en aşşağıya kaydır
        scrollToBottom();
      }
    }
  }, [messages]);

  const scrollToBottom=()=>{
    lastMsgref.current.scrollIntoView()
  }

  
 
  return (
    <main ref={containerref} className='flex-1 p-3 flex flex-col gap-3 w-full overflow-y-auto overflow-x-hidden relative '>
      {messages?.length<1 ? <div className='h-full grid place-items-center text-zinc-400'><p>Sohbete ilk mesajı gönderin</p></div> : messages.map((i,key)=><Message data={i} key={key} />)}
      <div ref={lastMsgref} />
      {!isAtBottom && <button onClick={()=>scrollToBottom()} className='sticky bottom-0 end-0 ml-auto bg-zinc-400 rounded-lg p-2'><img src="/arrow.svg" alt="" className='w-4' /></button> }
    </main>
  )
}

export default Main