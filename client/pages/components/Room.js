import React from 'react'

const Room = ({room,username,setRoom,setUsername,setChatScreen,socket}) => {

    const sendRoom=()=>{

        socket.emit('room',{message:'deneme mesajı'})
        setChatScreen(true)
    }
  return (
    <div className="flex flex-col justify-center items-center w-full h-full text-center">
      <h1 className="text-4xl font-bold text-blue-900 drop-shadow-lg mb-4">
        💬 Welcome To Chat
      </h1>
      <p className="text-lg text-blue-900 mb-8">
        Connect • Talk • Enjoy 🚀
      </p>

      <div className="flex flex-col gap-4 w-80">
        <input
        value={username}
        onChange={(e)=>setUsername(e.target.value)}
          type="text"
          placeholder="Username"
          className="p-3 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-md"
        />
        <input
        value={room}
         onChange={(e)=>setRoom(e.target.value)}
          type="text"
          placeholder="Room"
          className="p-3 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-md"
        />

        <button onClick={sendRoom} className="mt-4 bg-blue-900 hover:bg-blue-950 text-white font-semibold py-2 px-6 rounded-lg shadow-lg transition duration-200">
          Join Chat 💫
        </button>
      </div>
    </div>
  )
}

export default Room
