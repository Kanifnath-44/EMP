import React from 'react'
import AdminNav from './AdminNav'
import EmpNav from './EmpNav'

export default function Services() {
    let user = JSON.parse(localStorage.getItem("userinfo"))

    return (
        <div>
            {user.role === "Admin" ? <AdminNav /> : <EmpNav />}

            <div className="container mt-5">
                <div className="card shadow-lg rounded-4 p-4">
                    <h2 className="text-center mb-3 text-primary fw-bold">
                        Our Services
                    </h2>

                    <p className="text-muted text-center fs-6">
                        The <strong>Employee Management System</strong> provides a set of powerful services
                        designed to simplify and automate HR operations.
                    </p>

                    <div className="row mt-4 g-4">

                        {/* First row of services */}
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-3">
                                <div className="card-body text-center">
                                    <h5 className="card-title text-primary fw-semibold">Employee Management</h5>
                                    <p className="card-text fs-6">
                                        Add, update, view, and delete employee records with ease from a centralized system.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-3">
                                <div className="card-body text-center">
                                    <h5 className="card-title text-success fw-semibold">Department Management</h5>
                                    <p className="card-text fs-6">
                                        Organize employees by departments and manage roles and designations efficiently.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-3">
                                <div className="card-body text-center">
                                    <h5 className="card-title text-warning fw-semibold">Salary & Payroll Tracking</h5>
                                    <p className="card-text fs-6">
                                        Maintain salary records and track compensation details securely.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Second row of services */}
                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-3">
                                <div className="card-body text-center">
                                    <h5 className="card-title text-info fw-semibold">Secure Admin Access</h5>
                                    <p className="card-text fs-6">
                                        Role-based access ensures data security and controlled operations.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-3">
                                <div className="card-body text-center">
                                    <h5 className="card-title text-danger fw-semibold">Search & Reports</h5>
                                    <p className="card-text fs-6">
                                        Quickly search employee records and generate reports for decision-making.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card h-100 shadow-sm border-0 rounded-3">
                                <div className="card-body text-center">
                                    <h5 className="card-title text-secondary fw-semibold">System Support</h5>
                                    <p className="card-text fs-6">
                                        Reliable technical support and system maintenance for smooth performance.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    <p className="mt-4 text-center text-secondary fst-italic fs-6">
                        Our services are designed to improve efficiency, accuracy, and productivity within your organization.
                    </p>
                </div>
            </div>
        </div>
    )
}
