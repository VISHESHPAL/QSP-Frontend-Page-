
import { Outlet } from 'react-router-dom'
import {Toaster} from 'react-hot-toast'

function App() {

  return (
   <main className='w-full  h-screen'> 
        <Toaster />
       <Outlet />
   </main>
  )
}

export default App
