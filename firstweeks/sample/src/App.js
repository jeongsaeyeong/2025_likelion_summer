import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Profile from './components/Profile'
import Nav from './components/Section/Nav'

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Profile />} />
            </Routes>
            <Nav />
        </BrowserRouter>
    )
}

export default App