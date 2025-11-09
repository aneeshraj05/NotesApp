import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router'
import Homepage from './Pages/Homepage'
import NoteDetail from './Pages/NoteDetail'
import CreateNote from './Pages/CreateNote'
import NoteUpdate from './Pages/NoteUpdate'
import MainPage from './Pages/MainPage'
import { toast } from 'react-hot-toast'
import './index.css'

const App = () => {
  return (
    <div data-theme="dark">
      
      
      <Routes>
                <Route path="/" element={<MainPage />} />

        <Route path="/home" element={<Homepage />} />
        <Route path="/create" element={<CreateNote />} />
        <Route path="/notes/:id" element={<NoteDetail />} />
          <Route path="/notes/:id" element={<NoteUpdate />} />
      </Routes>
    </div>
  )
}

export default App
