// ===================== GetEmployee.js =====================

import axios from 'axios';
import React, { useEffect, useState } from 'react';
import AdminNav from './AdminNav';

export default function GetEmployee() {

  let [employee, setEmployee] = useState([]);
  let [reload, setReload] = useState(false);

  let [firstname, setFirstname] = useState("");
  let [lastname, setLastname] = useState("");
  let [department, setDepartment] = useState("");
  let [salary, setSalary] = useState(0);
  let [email, setEmail] = useState("");
  let [contactno, setContactno] = useState(0);
  let [joiningdate, setJoiningdate] = useState("");
  let [dob, setDob] = useState("");
  let [designation, setDesignation] = useState("");
  let [exp, setExp] = useState(0);
  let [address, setAddress] = useState("");
  let [gender, setGender] = useState("");
  let [status, setStatus] = useState("");
  let [profile, setProfile] = useState("");
  let [reportingmanager, setReportingmanager] = useState("");
  let [aadharno, setAadharno] = useState(0);
  let [panno, setPanno] = useState("");

  let [empid, setEmpid] = useState(0);
  let [isvisiable, setIsvisiable] = useState(false);

  let [searchby, setSearchby] = useState("");
  let [keyword, setKeyword] = useState("");
  let [searchresult, setSearchresult] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/findemployee")
      .then((response) => {
        setEmployee(response.data);
      })
      .catch(() => {
        alert("Error in get Method");
      })
  }, [reload]);

  let deleteEmployee = (empid) => {
    axios.delete(`http://localhost:8080/deleteemployee?empid=${empid}`)
      .then((response) => {
        alert(response.data);
        setReload(!reload);
      })
      .catch(() => {
        alert("Error In Delete Operation.");
      })
  }

  let updateEmployee = (emp) => {
    setEmpid(emp.empid);
    setFirstname(emp.firstname);
    setLastname(emp.lastname);
    setDepartment(emp.department);
    setSalary(emp.salary);
    setEmail(emp.email);
    setContactno(emp.contactno);
    setJoiningdate(emp.joiningdate);
    setDob(emp.dob);
    setDesignation(emp.designation);
    setExp(emp.exp);
    setAddress(emp.address);
    setGender(emp.gender);
    setStatus(emp.status);
    setProfile(emp.profile);
    setReportingmanager(emp.reportingmanager);
    setAadharno(emp.aadharno);
    setPanno(emp.panno);
    setIsvisiable(true);
  }

  let handleprofile = (event) => {
    let file = event.target.files[0];
    if (file) {
      setProfile(`./img/${file.name}`);
    }
  }

  let update = (event) => {
    event.preventDefault();

    let empl = {
      firstname, lastname, department, salary, email, contactno,
      joiningdate, dob, designation, exp, address, gender, status,
      profile, reportingmanager, aadharno, panno
    };

    axios.put(`http://localhost:8080/updateemployee?empid=${empid}`, empl)
      .then((response) => {
        alert(response.data);
        setReload(!reload);
        setIsvisiable(false);
      })
      .catch(() => {
        alert("Error in Update Operation");
      })
  }

  let searchemployee = () => {
    let url = "";
    if (searchby == 'firstname') {
      url = `http://localhost:8080/findbyfirstname?firstname=${keyword}`;
    }
    else if (searchby == "lastname") {
      url = `http://localhost:8080/findbylastname?lastname=${keyword}`
    }
    else if (searchby == 'designation') {
      url = `http://localhost:8080/designation?designation=${keyword}`
    }
    else if (searchby == 'department') {
      url = `http://localhost:8080/department?department=${keyword}`
    }

    axios.get(url)
      .then((response) => {
        if (response.data.length == 0) {
          alert(`No record found for given ${searchby}`)
        } else {
          setSearchresult(response.data)
        }
      })
      .catch(() => {
      })
  }

  return (
    <div>
      <AdminNav></AdminNav>
      <div className='d-flex gap-2'>
        Select searching
        <select onChange={(event) => { setSearchby(event.target.value) }}>
          <option>Search By</option>
          <option value='firstname'>Firstname</option>
          <option value="lastname">Lastname</option>
          <option value="designation">Designation</option>
          <option value="department">Department</option>
        </select>
      </div>

      {
        searchby && <div>
          <input type="text" placeholder={`Enter ${searchby}`} onChange={(event) => { setKeyword(event.target.value) }} />
          <button onClick={searchemployee}>Search</button>
        </div>
      }

      <div className="container-fluid">
        <div className="row">
          {(searchresult.length > 0 ? searchresult : employee).map((emp) => (
            <div className="col-3">
              <div className="card">
                <img src={emp.profile} className="card-img-top" alt="profile" height='200px' />
                <div className="card-body">
                  <h5 className="card-title">{emp.firstname} {emp.lastname}</h5>
                  <p>Email: <strong>{emp.email}</strong></p>
                  <p>Contact: <strong>{emp.contactno}</strong></p>
                  <p>Department: <strong>{emp.department}</strong></p>
                  <p>Designation: <strong>{emp.designation}</strong></p>
                  <div className="d-flex gap-2">
                    <button className="btn btn-danger" onClick={() => deleteEmployee(emp.empid)}>Delete</button>
                    <button className="btn btn-warning" onClick={() => updateEmployee(emp)}>Update</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
