import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/AdminNavbar'
import DriversPage from './components/DriversPage'
import VehiclesPage from './components/VehiclesPage'
import BookingsPage from './components/BookingsPage'
import StatsOverview from './components/StatsOverviewPage'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/admin/drivers-management' element={<DriversPage />} />
        <Route path='/admin/vehicles-management' element={<VehiclesPage />} />
        <Route path='/' element={<BookingsPage />} />
        <Route path='/admin/stats-overview' element={<StatsOverview />} />
      </Routes>
    </>  
  )
}

export default App
