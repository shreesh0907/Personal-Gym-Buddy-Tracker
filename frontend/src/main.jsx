import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { WorkoutContextProvider } from './context/WorkoutContext'
import { AuthContextProvider } from './context/AuthContext'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContextProvider>
    <WorkoutContextProvider>
      <App />
    </WorkoutContextProvider>
    </AuthContextProvider>
  </StrictMode>,
)
