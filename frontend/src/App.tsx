import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AdminLayout from './layout/AdminLayout'
import Dashboard from './pages/Dashboard'
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users"    element={<Placeholder name="users" />} />
          <Route path="roles"    element={<Placeholder name="roles" />} />
          <Route path="settings" element={<Placeholder name="settings" />} />
          <Route path="logs"     element={<Placeholder name="logs" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
