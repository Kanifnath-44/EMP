import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserLogin() {
let app=process.env.REACT_APP_SERVER_IP;
  let [username, setUsername] = useState("");
  let [password, setPassword] = useState("");

       let navigate= useNavigate();

  let login=(event)=>
  {
    event.preventDefault();
    let logindata={username,password};

    axios.post(`${app}/loginuser`,logindata)
    .then((response)=>
    {
        //local storage
         //object have in response.data and json.stringfy convert into string and store in localstorage and using setitem methode we store in (userinfo)
         //localstorage concet use for login page 
        localStorage.setItem("userinfo",JSON.stringify(response.data));


      if(response.data.role=='Admin')
      {
        navigate("/admindashboard")
      }
      else
      {
        navigate("/empdashboard")
      }
    })
      .catch((error)=>
    {
        if(error.response.data)
        {
            alert(error.response.data)
        }
    })
    
  }

  return (
    <div>
     <div className="container mt-5">
            <div className="card shadow p-4">
    <div style={{ width: "300px", margin: "100px auto" }}>
      <h2 className="text-center mb-4 text-primary">User Login</h2>

      <form onSubmit={login}>
                    <input type="text" placeholder="Username" className="form-control mb-2"
                        onChange={(event) => setUsername(event.target.value)} />

                    <input type="password" placeholder="Password" className="form-control mb-2"
                        onChange={(event) => setPassword(event.target.value)} />


              <button className="btn btn-primary w-100">Login</button>

    <br /> <br />

                  <div>
                    <button className="btn btn-primary w-100" onClick={()=>navigate("/registeruser")}>Register</button>

                </div>
      </form>
    </div>
    </div>
    </div>
    </div>
    
  );
}
