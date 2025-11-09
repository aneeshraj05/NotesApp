import React from 'react'
import {Link} from 'react-router'
const MainPage = () => {
  return (
    <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content text-center">
    <div className="max-w-md">
      <h1 className="text-5xl font-bold text-primary">Welcome to NexaNote</h1>
      <p className="py-6 text-base-content/80">
        Capture your thoughts, organize your ideas, and never miss a reminder again.  
        NexaNote keeps your notes simple, smart, and always within reach.
      </p>
      <Link to="/home" className="btn btn-primary">Start Creating Notes</Link>
    </div>
  </div>
</div>

  )
}

export default MainPage
