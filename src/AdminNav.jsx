import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function AdminNav() {

  let navigat=useNavigate();


    let logout=()=>
    {
       
        localStorage.removeItem("userinfo");
         navigat("/");
    }

  return (
    <div>
        
      <nav class="navbar navbar-expand-lg navbar-warning bg-secondary ">
  <div class="container-fluid">
    <a class="navbar-brand text-warning fs-1" href="#" >EMS</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          
          <Link to='/home' className='nav-link'>Home</Link>
          
        </li>
        <li class="nav-item">
          <Link to='/addemp' className='nav-link'>Add Employee</Link>
        </li>

         <li class="nav-item">
          <Link to='/viewemp' className='nav-link'>View Employee</Link>
        </li>

         <li class="nav-item">
          <Link to='/aboutus' className='nav-link'>About US</Link>
        </li>

         <li class="nav-item">
          <Link to='/contactus' className='nav-link'>Contact US</Link>
        </li>

         <li class="nav-item">
          <Link to='/services' className='nav-link'>Services</Link>
        </li>

        <li class="nav-item">
          <Link to='/updateleavestatus' className='nav-link'>Applied Leaves</Link>
        </li>

         

        
      </ul>
      <form class="d-flex">
        
        <button class="btn btn-outline-success bg-warning" type="submit" onClick={logout}>LogOut</button>
      </form>
    </div>
  </div>
</nav>

    </div>
  )
}
