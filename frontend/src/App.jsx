import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import AddCustomer from './pages/AddCustomer'
import ViewProject from './pages/ViewProject'
import Sidebar from './components/Sidebar'
import Layout from './components/Layout'
import ProjectDetail from './pages/ProjectDetail'
import UpdateProject from './pages/UpdateProject'


const App = () => {
  return (
    <div>
      <Routes>
        {/* Home route with Navbar only */}
        <Route path="/" element={<Home />} />

        {/* Routes that should include the Sidebar */}
        <Route path="/" element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/customers" element={<AddCustomer />} />
          <Route path="/projects" element={<ViewProject />} />
          <Route path="/project-detail/:id" element={<ProjectDetail />} />
          <Route path="/edit-project/:id" element={<UpdateProject />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App


