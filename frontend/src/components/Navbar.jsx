import React from 'react'
import { Link } from 'react-router-dom'
import { useLogout } from '../hooks/useLogout'
import { useAuthContext } from '../hooks/useAuthContext'

const Navbar = () => {
  const {logout} = useLogout()
  const {user} = useAuthContext()

  const handleClick = () => {
    logout()
  }
  return (
    <header className='bg-amber-950'>
    <div className='text-white flex justify-between align-middle px-10 py-8 text-3xl'>
        <Link to="/">
        <h1>Workout Buddy</h1>
        </Link>
        {
          user && (
            <div>
        <span>{user.email}</span>
        <button onClick={handleClick}> Log Out </button>
        </div>
          )
        }
        {
          !user && (
            <div className="flex items-center gap-4">
      <Link to="/login" className="px-4 py-2 rounded-lg hover:bg-white/10 transition"> Login </Link>
      <Link to="/signup" className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg font-medium transition"> Sign Up </Link>
    </div>
          )
        }
    </div>
    </header>
  )
}

export default Navbar