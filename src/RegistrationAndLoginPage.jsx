import React, { useState } from 'react'
import UserRegistretion from './UserRegistretion';
import UserLogin from './UserLogin';

export default function RegistrationAndLoginPage() {

    let[isregister,setIsregister]=useState(false);
  return (
    <div>

        {
            !isregister?<UserRegistretion></UserRegistretion>:<UserLogin></UserLogin>
        }
        
       
        
    </div>


  )
}
