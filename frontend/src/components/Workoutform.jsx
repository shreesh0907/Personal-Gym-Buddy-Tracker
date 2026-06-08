import React, { useState } from 'react'
import { useWorkoutsContext } from '../hooks/useWorkoutContext'
import { useAuthContext } from '../hooks/useAuthContext'

const Workoutform = () => {
    const {dispatch} = useWorkoutsContext()
    const [title, setTitle] = useState('')
    const [load, setLoad] = useState('')
    const [reps, setReps] = useState('')
    const [error, setError] = useState(null)
    const {user} = useAuthContext()

    const handleSubmit = async(e) => {
        e.preventDefault() 
        if (!user){
          setError("User must be logged in")
          return
        }
        const workout = {title, load, reps}
        const response = await fetch('/api/workouts', {
            method: "POST",
            body: JSON.stringify(workout),
            headers: {
                "Content-Type": 'application/json',
                "Authorization": `Bearer ${user.token}`

            }
        })
        const json = await response.json();
        if(!response.ok){
            setError(json.error)
        }else{
        setError(null);
        setTitle('')
        setLoad('')
        setReps('')
        console.log("New Workout Added:", json)
        dispatch({type: 'CREATE_WORKOUT', payload: json.data})
    }
    }

  return (
    <form className='bg-white p-6 rounded-xl shadow-md border border-gray-200 flex flex-col gap-4'onSubmit={handleSubmit}>
  <h3 className='text-2xl font-bold text-gray-800 mb-2'>
    Add a New Workout
  </h3>

  <div>
    <label className='block text-gray-700 font-medium mb-1'> Exercise Title </label>
    <input type='text' value={title}
    onChange={(e) => setTitle(e.target.value)}
    className='w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500'
    />
  </div>

  <div>
    <label className='block text-gray-700 font-medium mb-1'> Load (kg) </label>
    <input type='number' value={load}
      onChange={(e) => setLoad(e.target.value)}
      className='w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500'
    />
  </div>

  <div>
    <label className='block text-gray-700 font-medium mb-1'> Reps </label>
    <input type='number'value={reps}
    onChange={(e) => setReps(e.target.value)}
      className='w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500'
    />
  </div>

  <button
    className='bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors'>
    Add Workout
  </button>

  {error && (
    <div className='bg-red-100 text-red-700 border border-red-300 rounded-lg p-3'>
    {error}
    </div>)}
</form>
  )
}

export default Workoutform