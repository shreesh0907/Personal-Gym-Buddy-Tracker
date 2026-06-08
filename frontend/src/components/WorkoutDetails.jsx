import React from 'react'
import { useWorkoutsContext } from '../hooks/useWorkoutContext'
import { useAuthContext } from '../hooks/useAuthContext'

const WorkoutDetails = ({ workout }) => {
    const { dispatch } = useWorkoutsContext()
    const {user} = useAuthContext()
    const handleClick = async() => {
      if (!user){
        return
      }
        const response = await fetch('/api/workouts/' + workout._id, {
            method: 'DELETE',
            headers: {
               "Authorization": `Bearer ${user.token}`
            }
        })
        const json = await response.json()
        if(response.ok){
            dispatch({
                type: 'DELETE_WORKOUT', 
                payload: json})
        }

    }
  return (
    <div className='bg-white rounded-xl shadow-md p-5 m-5 border border-gray-200 hover:shadow-lg transition-shadow duration-300'>
      <h2 className='text-xl font-bold text-yellow-800 mb-3'>
        <u>{workout.title}</u>
      </h2>

      <p className='text-gray-700 mb-2'>
        <strong>Load (kg): </strong>{workout.load}
      </p>

      <p className='text-gray-700 mb-2'>
        <strong>Reps: </strong> {workout.reps}
      </p>

      <p className='text-sm text-gray-500'>
        {new Date(workout.createdAt).toLocaleString()}
      </p>

      <button onClick={handleClick}
      className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors duration-200"
      >Delete</button>
    </div>
  )
}

export default WorkoutDetails