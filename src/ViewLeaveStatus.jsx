import axios from 'axios';
import React, { useEffect, useState } from 'react';
import EmpNav from './EmpNav';

export default function ViewLeaveStatus() {

  let [leaves, setLeaves] = useState([]);
  let user = JSON.parse(localStorage.getItem("userinfo"));
  let [reload, setReload] = useState(false);

  let app=process.env.REACT_APP_SERVER_IP;

  useEffect(() => {
    if (user != null) {
      axios.get(`${app}/findleavebyempid?empid=${user.empid}`)
        .then((response) => {
          setLeaves(response.data);
        })
        .catch((error) => {
          alert("Error while fetching leave status");
          console.log(error);
        });
    }
  }, [reload]);

  return (
    <div>
      <EmpNav></EmpNav>
    <div className="container mt-5">

      <h3 className="text-center mb-4">My Leave Status</h3>

      <div className="card shadow">
        <div className="card-body">

          <table className="table table-bordered table-hover text-center">
            <thead className="table-dark">
              <tr>
                <th>From Date</th>
                <th>To Date</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {
                leaves.length > 0 ? (
                  leaves.map((leave, index) => (
                    <tr key={index}>
                      <td>{leave.fromdate}</td>
                      <td>{leave.todate}</td>
                      <td>{leave.reason}</td>
                      <td>
                        <span className={
                          leave.status === "approved"
                            ? "badge bg-success"
                            : leave.status === "rejected"
                              ? "badge bg-danger"
                              : "badge bg-warning text-dark"
                        }>
                          {leave.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-muted">
                      No leave records found
                    </td>
                  </tr>
                )
              }
            </tbody>

          </table>

        </div>
      </div>
          </div>
    </div>
  );
}
