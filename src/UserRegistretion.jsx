import axios from 'axios';
import React, { useState } from 'react'
import EmpNav from './EmpNav';
import {  useNavigate } from 'react-router-dom';


export default function UserRegistretion() {

    	let  [userid,setUserid]=useState("");
	let app=process.env.REACT_APP_SERVER_IP;
        let [firstname, setFirstname] = useState("");
        let [lastname, setLastname] = useState("");
        let [email, setEmail] = useState("");
        let [contactno, setContactno] = useState("");
        let [gender, setGender] = useState("");

        let [empid, setEmpid] = useState("");
        let [username, setUsername] = useState("");
        let [password, setPassword] = useState("");
        let [confirmpassword, setConfirmpassword] = useState("");
        let [role, setRole] = useState("");

        let[isregister,setIsregister]=useState(false);

        let navigate=useNavigate();

        


        let validation=()=>
        {
          if(
              firstname==="" || lastname==="" ||  email==="" || contactno<=0 ||
               gender==="" || empid===0 || username==="" || 
               password==="" || confirmpassword === "" || role===""
            ){
              alert("Please Fill All Fields");
              return false;
            }

          else if(!/^[A-Za-z]{2,}$/.test(firstname))
          {
              alert("Please Enter Only Charactors in firstname")
              return false;
          }
           else if(!/^[A-Za-z]{2,}$/.test(lastname))
         {
              alert("Please Enter Only Charactors in lastname")
              return false;
         }
         else if(!/^[0-9]{10}$/.test(contactno))
         {
            alert("Contact Must be have 10 digit")
            return false;
         }
        
          else if(!/^[A-Za-z0-9]+@[a-z]+\.[a-z]{2,}$/.test(email))
          {
            alert("Enter Valid Email ID");
            return false; 
          }
          else if(confirmpassword!=password)
          {
            alert("Password and confirmpassword Must be Same");
            return false;
          }
          return true;

        }

        let RegisterUser=(event)=>
        {
          event.preventDefault();
          if(validation())
          {
            axios.get(`${app}/findbyempid?empid=${empid}`)
            .then((response)=>{

                if(response.data)
                {
                    

                if(password!=confirmpassword){
                    alert("Password and confirmpassword are missmatch")
                    return;
                }

                        let user={firstname, lastname, email, contactno, gender, empid, username, password, confirmpassword, role};

                      axios.post(`${app}/registeruser`,user)
                        .then((response)=>{
                            if(response.data==="User Registretion Completed Successfully")
                            {
                                alert(response.data)
                                setIsregister(true);
                            }
                        })
                        .catch((error)=>
                        {
                            alert(" User Registretion failed");
                        })
                }else{
                    alert("Empid Not Exist")
                }

    })
    .catch((error)=>{
        alert("Error in Get Operation")
    })
}
}

  return (
    <div>
        

       
         <div className="container mt-5">
            <div className="card shadow p-4">
                <h3 className="text-center mb-4 text-primary">User Registration</h3>

                <form onSubmit={RegisterUser}>

                    

                    <input type="text" placeholder="First Name" className="form-control mb-2"
                        onChange={(event) => setFirstname(event.target.value)} />

                    <input type="text" placeholder="Last Name" className="form-control mb-2"
                        onChange={(event) => setLastname(event.target.value)} />

                    <input type="email" placeholder="Email" className="form-control mb-2"
                        onChange={(event) => setEmail(event.target.value)} />

                    <input type="text" placeholder="Contact Number" className="form-control mb-2"
                        onChange={(event) => setContactno(event.target.value)} />

                    <select className="form-control mb-2" onChange={(event) => setGender(event.target.value)}>
                        <option value="">Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>

                    <input type="text" placeholder="Employee ID" className="form-control mb-2"
                        onChange={(event) => setEmpid(event.target.value)} />

                    <input type="text" placeholder="Username" className="form-control mb-2"
                        onChange={(event) => setUsername(event.target.value)} />

                    <input type="password" placeholder="Password" className="form-control mb-2"
                        onChange={(event) => setPassword(event.target.value)} />

                    <input type="password" placeholder="Confirm Password" className="form-control mb-2"
                        onChange={(event) => setConfirmpassword(event.target.value)} />

                    <select className="form-control mb-3" onChange={(event) => setRole(event.target.value)}>
                        <option value="">Select Role</option>
                        <option value='Admin'>Admin</option>
                        <option value='Employee'>Employee</option>
                        
                    </select>

                    <button className="btn btn-primary w-100">Register</button>
                    <br /><br />

                    <div>
                        <button className="btn btn-primary w-100" onClick={()=>navigate("/login")}>Login</button>

                    </div>
                    

                </form>
            </div>
        </div>
        
    
    </div>
  )
}
