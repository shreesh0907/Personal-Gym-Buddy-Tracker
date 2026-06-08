import React, { useEffect} from 'react'
import { useSearchParams } from 'react-router-dom'
import WorkoutDetails from '../components/WorkoutDetails'
import Workoutform from '../components/Workoutform'
import { useWorkoutsContext } from '../hooks/useWorkoutContext'
import { useAuthContext } from '../hooks/useAuthContext'

const Home = () => {
  const {workouts, dispatch} = useWorkoutsContext()
  const {user} = useAuthContext()

  useEffect(() => {
    const fetchWorkouts = async() => {
      const response = await fetch('/api/workouts', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })
      const json = await response.json()
      if(response.ok){
        //setWorkout(json.data)
        dispatch({type: 'SET_WORKOUTS', payload: json.data})
      }
    }
    if (user){
      fetchWorkouts()
    }
  }, [dispatch, user])

  return (
   <div className='max-w-7xl mx-auto p-8'>
  <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

    <div className='lg:col-span-2'>
      {workouts.map((workout) => (
        <WorkoutDetails
          key={workout._id}
          workout={workout}
        />
      ))}
    </div>

    <div className='sticky top-6 h-fit'>
      <Workoutform />
    </div>

  </div>
</div>
  )
}
export default Home
