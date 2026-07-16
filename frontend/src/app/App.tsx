import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import Dashboard from '../views/dashboard'
import Placeholder from '../views/placeholders'

import './app.module.css'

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
