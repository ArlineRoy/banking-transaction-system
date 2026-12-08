import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ApprovalsPage from './pages/ApprovalsPage';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path ="/login" element={<LoginPage/>}/>
      <Route path ="/register" element={<RegisterPage/>}/>
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/dashboard" element={
        <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />
        <Route path="/approvals" element={
        <ProtectedRoute allowedRoles={['EMPLOYEE', 'ADMIN']}><ApprovalsPage /></ProtectedRoute>
        } />
      </Route>
      <Route path ="/" element={<Navigate to="/login"/>}/>
    </Routes>
  )
}

export default App
