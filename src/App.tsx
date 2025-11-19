

import type { JSX } from 'react'
import './App.css'
import { Sandwich } from './sandwich/Sandwich'

function App():JSX.Element {
  
  return (
     <div className="min-h-screen bg-amber-200 p-10 flex flex-col items-center">
       <Sandwich/>
    </div>
     
  )
}

export default App
