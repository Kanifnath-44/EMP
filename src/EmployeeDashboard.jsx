import axios from 'axios';
import React from 'react'
import { useState,useEffect } from 'react';
import EmpNav from './EmpNav';

export default function EmployeeDashboard() {

    let app=process.env.REACT_APP_SERVER_IP;
     let [employee, setEmployee] = useState([]);
     let [reload, setReload] = useState(false);

       let [searchby,setSearchby]=useState("");;
       let [keyword,setKeyword]=useState("");
       let [searchresult,setSearchresult]=useState([])

       useEffect(() => {
    axios.get(`${app}/findemployee`)
      .then((response) => {
        setEmployee(response.data);
      })
      .catch(() => {
        alert("Error in get Method");
      })
  }, [reload]);

   let searchemployee=()=>
  {
    let url="";
    if(searchby=='firstname')
    {
      url= `${app}/findbyfirstname?firstname=${keyword}`;
    }
    else if(searchby=="lastname")
    {
      url=`${app}/findbylastname?lastname=${keyword}`
    }
    else if(searchby=='designation')
    {
      url=`${app}/designation?designation=${keyword}`
    }
    else if (searchby=='department')
    {
      url=`${app}/department?department=${keyword}`
    }

    axios.get(url)
    .then((response)=>{
      // setSearchresult(response.data)

      if(response.data.length==0)
      {
        alert(`No record found for given ${searchby}`)
      }else{
        setSearchresult(response.data)
      }

    })
    .catch((error)=>{
      // alert("Error in search Operation")
    })
  }
    

  return (

    <div> 
        <EmpNav></EmpNav>

        <h1 className='text-danger bg-secondary text-center'>Welcome to Employee Dashboard</h1>

    <div className='employeeDashboard' style={{height:'800px'}} >
        
              <div className='d-flex gap-2'>
        Select searching
        <select onChange={(event)=>{setSearchby(event.target.value)}}>
          <option>Search By</option>
          <option value='firstname'>Firstname</option>
          <option value="lastname">Lastname</option>
          <option value="designation">Designation</option>
          <option value="department">Department</option>
        </select>
      </div>

      {
        searchby && <div>
            <input type="text" placeholder={`Enter ${searchby}`}  onChange={(event)=>{setKeyword(event.target.value)}}/>
            <button onClick={searchemployee}>Search</button>
            </div>
      }

       <div className="container-fluid">

      

      <div className="row">

        {


        (searchresult.length>0?searchresult:employee).map((emp) => (
          <div className="col-3" >
            <div className="card">
              <img src={emp.profile} className="card-img-top" alt="profile" height='200px'/>
              <div className="card-body">
                <h5 className="card-title">{emp.firstname} {emp.lastname}</h5>
                <p>Email: <strong>{emp.email}</strong></p>
                <p>Contact: <strong>{emp.contactno}</strong></p>
                <p>Department: <strong>{emp.department}</strong></p>
                <p>Designation: <strong>{emp.designation}</strong></p>

                
              </div>
            </div>
          </div>
        ))
        
        }
      </div>
      </div>


            </div>

    </div>
  )
}
