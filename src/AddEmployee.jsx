import React, { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios';
import AdminNav from './AdminNav';

export default function AddEmployee() {

  <AdminNav></AdminNav>

  let app=process.env.REACT_APP_SERVER_IP;
  let [firstname, setFirstname] = useState("");
  let [lastname, setLastname] = useState("");
  let [department, setDepartment] = useState("");
  let [salary, setSalary] = useState(0.0);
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



  let handleprofile = (event) => {

    event.preventDefault();

    console.log(event.target.files[0]);
    let file = event.target.files[0];
    let filepath = `./img/${file.name} `;
    console.log(filepath);

    setProfile(filepath);
  }

  let addemp = (event) => {
    event.preventDefault();
    let employee = {
      firstname, lastname, department, salary, email, contactno, joiningdate, dob, designation,
      exp, address, gender, status, profile, reportingmanager, aadharno, panno
    }

    if (validation()) {

      axios.post(`${app}/addemployee`, employee)

        .then((response) => {
          if (response.data === "Employee Record Added Successfully") {
            alert(response.data);


            // setFirstname("");
            // setLastname("");
            // setDepartment("");
            // setSalary(0.0);
            // setEmail("");
            // setContactno(0);
            // setJoiningdate("");
            // setDob("");
            // setDesignation("");
            // setExp(0);
            // setAddress("");
            // setGender("");
            // setStatus("");
            // setProfile("");
            // setReportingmanager("");
            // setAadharno(0);
            // setPanno("");

          }
        })
        .catch((error) => {
          alert("Error Occure in Post Operation");
        });
    }


  }

  let validation = () => {
    if (
      firstname === "" || lastname === "" || department === "" ||
      salary <= 0 || email === "" || contactno <= 0 ||
      joiningdate === "" || dob === "" || designation === "" ||
      exp < 0 || address === "" || gender === "" ||
      status === "" || profile === "" ||
      reportingmanager === "" || aadharno <= 0 || panno === ""
    ) {
      alert("Please Fill All Fields");
      return false;
    }

    else if (!/^[A-Za-z]{2,}$/.test(firstname)) {
      alert("Please enter only characters in First Name");
      return false;
    }
    else if (!/^[A-Za-z]{2,}$/.test(lastname)) {
      alert("Please enter only characters in Last Name");
      return false;
    }

    else if (salary <= 0) {
      alert("Salary Must Be Greater Than Zero (0)");
      return false;
    }
    else if (!/^[A-Za-z0-9]+@[a-z]+\.[a-z]{2,}$/.test(email)) {
      alert("Enter Valid Email ID");
      return false;
    }
    return true;

  }




  return (
    <div>
      <AdminNav></AdminNav>
      <div className="container mt-5">



        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">Add Employee</h4>
          </div>

          <div className="card-body">
            <form onSubmit={addemp}>
              <div className="row g-3">

                <div className="col-md-6">
                  <input className="form-control" type="text" placeholder="First Name" required onChange={(event) => setFirstname(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="text" placeholder="Last Name" required onChange={(event) => setLastname(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="text" placeholder="Department" onChange={(event) => setDepartment(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="text" placeholder="Designation" onChange={(event) => setDesignation(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="number" placeholder="Salary" onChange={(event) => setSalary(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="number" placeholder="Experience (Years)" onChange={(event) => setExp(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Joining Date</label>
                  <input className="form-control" type="date" onChange={(event) => setJoiningdate(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Date of Birth</label>
                  <input className="form-control" type="date" onChange={(event) => setDob(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="email" placeholder="Email" onChange={(event) => setEmail(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="number" placeholder="Contact Number" onChange={(event) => setContactno(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <select className="form-select" onChange={(event) => setGender(event.target.value)}>
                    <option>Gender</option>
                    <option value='Male'>Male</option>
                    <option value='Female'>Female</option>
                    <option value='Other'>Other</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <select className="form-select" onChange={(event) => setStatus(event.target.value)}>
                    <option>Status</option>
                    <option value='Active'>Active</option>
                    <option value='Inactive'>Inactive</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className='form-label'>Upload Profile</label>
                  <input type="file" accept='image/*' className='form-control' placeholder='Upload File' onChange={(event) => { handleprofile(event) }} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="text" placeholder="Reporting Manager" onChange={(event) => setReportingmanager(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="number" placeholder="Aadhar Card No" onChange={(event) => setAadharno(event.target.value)} />
                </div>

                <div className="col-md-6">
                  <input className="form-control" type="text" placeholder="PAN Number" onChange={(event) => setPanno(event.target.value)} />
                </div>

                <div className="col-12">
                  <textarea className="form-control" rows="3" placeholder="Address" onChange={(event) => setAddress(event.target.value)}></textarea>
                </div>

                <div className="col-12 text-center mt-3">
                  <button className="btn btn-success px-5" type="submit">
                    Add Employee
                  </button>
                </div>

              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}