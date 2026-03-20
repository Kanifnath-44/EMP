import axios from 'axios';
import React, { useEffect, useState } from 'react';
import EmpNav from './EmpNav';

export default function LeaveApplication() {

  let app = process.env.REACT_APP_SERVER_IP;

  let [empid, setEmpid] = useState(0);
  let [firstname, setFirstname] = useState("");
  let [lastname, setLastname] = useState("");
  let [reason, setReason] = useState("");
  let [fromdate, setFromdate] = useState("");
  let [todate, setTodate] = useState("");
  let [status, setStatus] = useState("pending");

  let user = JSON.parse(localStorage.getItem("userinfo"));

  useEffect(() => {
    if (user != null) {
      setFirstname(user.firstname);
      setLastname(user.lastname);
      setEmpid(user.empid);
    }
  }, []);

  let today = new Date().toISOString().split("T")[0];

  let applyforleave = (event) => {
    event.preventDefault();

    // error fix: today.getDate() removed
    if (fromdate < today) {
      alert("Fromdate must be equal or greater than today");
      return;
    }

    // error fix: condition corrected
    if (!fromdate || !todate) {
      alert("Please select From date and to date");
      return;
    }

    if (fromdate > todate) {
      alert("From date can not be greater than To Date");
      return;
    }

    let leave = {
      firstname,
      lastname,
      reason,
      fromdate,
      todate,
      status,
      employee: { empid }
    };

    axios.post(`${app}/applyforleave`, leave)
      .then((response) => {
        if (response.data) {
          alert("Leave Applied Successfully ✅");
        }
      })
      .catch((error) => {
        alert("Error while applying leave ❌");
        console.log(error);
      });
  };

  return (
    <div>
      <EmpNav />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">

            <div className="card shadow-lg border-0">
              <div className="card-header bg-primary text-white text-center">
                <h4 className="mb-0">Leave Application</h4>
              </div>

              <div className="card-body p-4">
                <form onSubmit={applyforleave}>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label">First Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={firstname}
                        readOnly
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">Last Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={lastname}
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Employee ID</label>
                    <input
                      type="text"
                      className="form-control"
                      value={empid}
                      readOnly
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Reason for Leave</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <div className="row mb-4">
                    <div className="col-md-6">
                      <label className="form-label">From Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={fromdate}
                        min={today}
                        onChange={(e) => setFromdate(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label">To Date</label>
                      <input
                        type="date"
                        className="form-control"
                        value={todate}
                        onChange={(e) => setTodate(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="d-grid">
                    <button type="submit" className="btn btn-primary btn-lg">
                      Apply Leave
                    </button>
                  </div>

                </form>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
