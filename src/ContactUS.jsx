import React from 'react'
import AdminNav from './AdminNav'
import EmpNav from './EmpNav'

export default function ContactUS() {
    let user=JSON.parse(localStorage.getItem("userinfo"))
  return (
    <div>
           {user.role=="Admin"?<AdminNav></AdminNav>:<EmpNav></EmpNav>} 


      <div className="container mt-5">
        <div className="card shadow-lg p-4">
          <h2 className="text-center mb-4 text-primary">
            Contact Us
          </h2>

          <p className="text-muted text-center">
            If you have any questions, issues, or feedback regarding the
            Employee Management System, feel free to contact us.
          </p>

          <div className="row mt-4">
            <div className="col-md-6">
              <h5>📞 Contact Information</h5>
              <p><strong>Email:</strong> support@ems.com</p>
              <p><strong>Phone:</strong> +91 78230 65437</p>
              <p><strong>Office Hours:</strong> Mon – Fri, 9:00 AM – 6:00 PM</p>
              <p><strong>Address:</strong> Pune, Maharashtra, India</p>
            </div>

            <div className="col-md-6">
              <h5>📝 Send Us a Message</h5>

              <form>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Your Name"
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Your Email"
                />

                <textarea
                  className="form-control mb-3"
                  rows="4"
                  placeholder="Your Message"
                ></textarea>

                <button className="btn btn-primary w-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <p className="mt-4 text-center text-secondary">
            We usually respond within 24 hours.
          </p>
        </div>
      </div>
    </div>
  )
}
