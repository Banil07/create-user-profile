import React, { useState } from 'react'

const App = () => {

  const [username, setUserName] = useState('')
  const [userimage, setUserImage] = useState('')
  const [userposition, setUserPosition] = useState('')
  const [userdesc, setUserDesc] = useState('')

  const localData = JSON.parse(localStorage.getItem('all-users')) || []

  const [alluser, setAllUser] = useState(localData)
  
  const submitHandler = (e) =>{
    e.preventDefault()

    const oldUser = [...alluser]
    oldUser.push({username, userimage, userposition, userdesc})
    setAllUser(oldUser)
    localStorage.setItem('all-users',JSON.stringify(oldUser))

    setUserName('')
    setUserImage('')
    setUserDesc('')
    setUserPosition('')

  }

  const deleteHandler = (idx) =>{
    const copyUsers = [...alluser]
    copyUsers.splice(idx, 1)
    setAllUser(copyUsers)
    localStorage.setItem('all-users',JSON.stringify(copyUsers))
  }

  return (
    <div className='h-screen bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}
         className='p-4 ml-6 flex items-center flex-wrap gap-4 '>
          <input 
          value={username}
          onChange={(e)=>{
            setUserName(e.target.value)
          }}
          className='px-5 py-3 w-[47%] font-semibold text-xl border-2 mt-3 rounded' type="text" placeholder='Enter Your Name' />

          <input
          value={userimage}
          onChange={(e)=>{
            setUserImage(e.target.value)
          }}
          className='px-5 py-3 w-[47%] font-semibold text-xl border-2 mt-3 rounded' type="text" placeholder='Enter Your Image URL'/>

          <input
          value={userposition}
          onChange={(e)=>{
            setUserPosition(e.target.value)
          }}
          className='px-5 py-3 w-[47%] font-semibold text-xl border-2 mt-3 rounded' type="text" placeholder='Enter Your Position'/>

          <input 
          value={userdesc}
          onChange={(e)=>{
            setUserDesc(e.target.value)
          }}
          className='px-5 py-3 w-[47%] font-semibold text-xl border-2 mt-3 rounded' type="text" placeholder='Enter Your Description'/>

          <button className='active:scale-95 px-5 py-3 w-[95%] bg-emerald-600 font-semibold text-xl border-2 mt-3 rounded'>Create User</button>
      </form>

      <div className='flex flex-wrap gap-4 px-9 py-10'>
        {alluser.map(function(elem, idx){
          return <div key={idx} className=' w-[22vw] p-5 px-8 bg-white text-black rounded-xl text-center flex flex-col items-center  '>
        <img className='h-24 w-24 rounded-full object-cover' src={elem.userimage} alt="" />
        <h1 className='text-xl font-semibold my-3'>{elem.username}</h1>
        <h5 className='text-xl font-semibold text-blue-400 my-1'>{elem.userposition}</h5>
        <p className='text-sm text-center leading-tight font-medium my-3'>{elem.userdesc}</p>
        <button onClick={()=>{
          deleteHandler(idx)
        }} className='px-4 py-2 rounded bg-red-500 cursor-pointer active:scale-95 text-white my-1'>Remove</button>
        </div>
        })}
      </div>
    </div>
  )
}

export default App
