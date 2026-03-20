import React from 'react'
import AdminNav from './AdminNav'

export default function AdminDashbord() {
  return (
    <div className='admindash' style={{height:'800px' ,} }>
        <AdminNav></AdminNav>
        <h1 className='text-danger bg-secondary fs-1 text-center'>Welcome to Admin DashBoard</h1>

        

    </div>
  )
}
