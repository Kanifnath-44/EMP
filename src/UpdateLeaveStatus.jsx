import axios from 'axios';
import React, { useEffect, useState } from 'react';
import AdminNav from './AdminNav';

export default function UpdateLeaveStatus() {
let app=process.env.REACT_APP_SERVER_IP;
    let [leaves, setLeaves] = useState([]);
    let [reload, setReload] = useState(false);

    useEffect(() => {
        axios.get(`${app}/findallleaves`)
            .then((response) => {
                if (response.data) {
                    setLeaves(response.data);
                }
            })
            .catch((error) => {
                alert("Error in FindAllLeaves");
            });
    }, [reload]);

    const updateStatus = (leaveId, status) => {
        axios.put(`${app}/updatestatus?leaveid=${leaveId}&action=${status}`)
            .then(() => {
                alert("Status Updated Successfully");
                setReload(!reload);
            })
            .catch(() => {
                alert("Error while updating status");
            });
    };

    return (
        <div>
            <AdminNav></AdminNav>
        <div className="container mt-4">

            <table className="table table-bordered table-secondary border-dark">
                <thead className="table-dark">
                    <tr>
                        <th>Name</th>
                        <th>Employee ID</th>
                        <th>Reason</th>
                        <th>From Date</th>
                        <th>To Date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        leaves.length > 0 ? (
                            leaves.map((leave) => (
                                <tr>
                                    <td>{leave.firstname}</td>
                                    <td>{leave.employee?.empid}</td>
                                    <td>{leave.reason}</td>
                                    <td>{leave.fromdate}</td>
                                    <td>{leave.todate}</td>
                                    <td>{leave.status}</td>
                                    <td>
                                        <button
                                            className="btn btn-success btn-sm me-2"
                                            onClick={() => updateStatus(leave.id, "APPROVED")}
                                        >
                                            Approve
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => updateStatus(leave.id, "REJECTED")}
                                        >
                                            Reject
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="text-center">
                                    No Leave Records Found
                                </td>
                            </tr>
                        )
                    }
                </tbody>

            </table>
            </div>

        </div>
    );
}
