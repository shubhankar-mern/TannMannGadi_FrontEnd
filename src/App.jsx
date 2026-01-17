import { useState, useEffect } from 'react'
import './App.css'
import Form from './components/Form' 
import Footers from './components/Footers' 

function App() {
  const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    email: ""
  });

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-white to-cyan-100 flex flex-col justify-between">
      
      
<main className="flex-grow flex flex-col items-center justify-center p-4 relative overflow-hidden">
  
  {/* Floating Animated Sun */}
  <div className="absolute top-10 right-10 md:right-20 animate-pulse">
    <div className="w-20 h-20 bg-yellow-400 rounded-full shadow-[0_0_50px_rgba(250,204,21,0.6)] flex items-center justify-center">
      {/* Sun Rays (Optional SVG or CSS) */}
      <div className="absolute w-24 h-24 border-4 border-dashed border-yellow-200 rounded-full animate-[spin_10s_linear_infinite]"></div>
    </div>
  </div>

  <div className="text-center mb-10 z-10">
     <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-yellow-500 drop-shadow-sm">
       Good Morning!
     </h1>
     <p className="text-gray-500 font-medium mt-2">Ready to start your day?</p>
  </div>

  <div className="w-full max-w-md z-10">
    <Form />
  </div>
</main>

      <Footers />
    </div>
  )
}

export default App