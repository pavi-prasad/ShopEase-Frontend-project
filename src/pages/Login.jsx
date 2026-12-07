import React from 'react'
import { useState } from 'react'
import { useContext } from 'react'
import AuthContext from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import ThemeContext from '../contexts/ThemeContext'
import { Link } from 'react-router-dom';

const Login = () => {

  const nav = useNavigate()
  const {darkmode} = useContext(ThemeContext)
  const {loginUser} = useContext(AuthContext)

  const [userdata,setuserData]= useState({
        
        email:"",
        password:"",
        
  })

  const handleInput =(e) =>{
      const {name,value} = e.target
      setuserData((prev) =>({...prev,[name]:value}))
    }

    const handleSubmit = (e) =>{
      e.preventDefault()
      if(userdata.email == "" || userdata.password ==""){
        toast.error("Fill the input fields")
      }
      
      let islogged = loginUser(userdata)

      if(islogged){
        nav('/')
      }
      else{
        nav('/login')
      }

    }

  return (
<div className= {`flex justify-center min-h-[80vh]  items-center  px-4 
     ${
          darkmode
          ? 'bg-gray-900 ' 
          : 'text-gray-500'
        }`} >
    <div className={`max-w-md w-full  p-8 rounded-2xl shadow-lg border 
      ${
          darkmode
          ? 'bg-gray-900 border-gray-700 ' 
          : 'text-gray-500  border-gray-200'
        }`}>
          <div className='flex flex-col items-center mb-6'>
            <h1 className={`font-bold text-3xl text-center 
               ${
                darkmode 
                ?'text-indigo-100'
                :'text-indigo-800'
              } 
              `}>Welcome Back</h1>
              <p
              className='text-gray-500'>Sign in to access your account & cart</p>
          </div>
          
   

      <form onSubmit={handleSubmit} action=""   >
        
           
        <div className='flex flex-col gap-4'>

       
              <div>
                <label className={`block text-sm font-medium   mb-1
                  ${
                    darkmode 
                    ? 'text-gray-300'
                    :'text-gray-700'
                  }`}>Email</label>
                <input className={`w-full px-3 py-2   border   rounded-lg  outline-none focus:ring-2 focus:ring-indigo-500
                  ${
                    darkmode
                    ? 'bg-gray-700 border-gray-600 text-gray-100'
                    : 'bg-gray-50 border-gray-300 text-gray-900'
                  }`}    onInput={handleInput} name='email' value={userdata.email} type="email" placeholder='Enter Email'/>
              </div>
              <div>
                <label className={`block text-sm font-medium   mb-1
                  ${
                    darkmode 
                    ? 'text-gray-300'
                    :'text-gray-700'
                  }`}>Password</label>
                <input className={`w-full px-3 py-2   border   rounded-lg  outline-none focus:ring-2 focus:ring-indigo-500
                  ${
                    darkmode
                    ? 'bg-gray-700 border-gray-600 text-gray-100'
                    : 'bg-gray-50 border-gray-300 text-gray-900'
                  }`}  onInput={handleInput} name='password' value={userdata.password} type="password"placeholder='Enter Password' />
              </div>
            
                  <button className='w-full py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors'>Login</button>
        </div>
       </form>
            <p className={`mt-4 text-center text-sm 
              ${
                darkmode
                ?'text-gray-600'
                :'text-gray-400'
              }
            `}>
          Don't have an account? <Link to="/register" className={` font-semibold hover:underline
            ${
              darkmode 
              ? 'text-indigo-400'
              :'text-indigo-600'
            }
          `}>Register</Link>
           </p>

       </div>
    </div>
  )
}

export default Login
