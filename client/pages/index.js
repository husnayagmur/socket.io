import React, { useState } from 'react'
import Chat from './components/Chat'
import Room from './components/Room'
import io from 'socket.io-client'

const socket=io.connect('http://localhost:5000');//bağlantı kurulacak adres.

const Index = () => {
  const [username,setUsername]=useState('')
    const [room,setRoom]=useState('')
        const [chatScreen,setChatScreen]=useState('')
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200">
      <div className="w-full max-w-4xl p-6 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl">
       {
        !chatScreen ?  <Room username={username}  room={room} setUsername={setUsername} setRoom={setRoom} setChatScreen={setChatScreen} socket={socket}/> :
        <Chat socket={socket} username={username}  room={room}/>
       }
      </div>
    </div>
  )
}

export default Index
