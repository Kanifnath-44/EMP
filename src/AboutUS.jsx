import React from 'react'
import AdminNav from './AdminNav'
import EmpNav from './EmpNav'

export default function AboutUS() {
    let user=JSON.parse(localStorage.getItem("userinfo"))
  return (
    <div>
      {user.role=="Admin"?<AdminNav></AdminNav>:<EmpNav></EmpNav>} 

      <div className="container mt-5">
        <div className="card shadow-lg p-4">
          <h2 className="text-center mb-4 text-primary">
            About Employee Management System
          </h2>

          <p className="text-muted">
            The <strong>Employee Management System (EMS)</strong> is a web-based
            application designed to manage employee information efficiently and
            securely. It helps organizations streamline employee data handling
            and improve administrative productivity.
          </p>

          <h5 className="mt-4">🎯 Our Objective</h5>
          <p>
            Our goal is to provide a centralized platform where administrators
            can easily manage employee records, track departments, salaries,
            designations, and ensure accurate data storage.
          </p>

          <h5 className="mt-4">⚙️ Key Features</h5>
          <ul>
            <li>Add, update, and delete employee records</li>
            <li>Manage departments and designations</li>
            <li>Secure admin access</li>
            <li>Search and view employee details</li>
            <li>User-friendly and responsive interface</li>
          </ul>

          <h5 className="mt-4">🚀 Technologies Used</h5>
          <ul>
            <li>Frontend: React JS, Bootstrap</li>
            <li>Backend: Java / Spring Boot</li>
            <li>Database: MySQL</li>
            <li>API Communication: REST APIs</li>
          </ul>

          <p className="mt-4 text-center text-secondary">
            This system is designed to simplify workforce management and enhance
            organizational efficiency.
          </p>
        </div>
      </div>
    </div>
  )
}
