import logo from './logo.svg';
import './App.css';

import AddEmployee from './AddEmployee';
import GetEmployee from './GetEmployee';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ContactUS from './ContactUS';
import Services from './Services';
import AboutUS from './AboutUS';
import Home from './Home';
import AdminDashbord from './AdminDashbord';
import EmployeeDashboard from './EmployeeDashboard';
import UserRegistretion from './UserRegistretion';
import RegistrationAndLoginPage from './RegistrationAndLoginPage';
import UserLogin from './UserLogin';
import LeaveApplication from './LeaveApplication';
import ViewLeaveStatus from './ViewLeaveStatus';
import UpdateLeaveStatus from './UpdateLeaveStatus';

function App() {
  return (
    <div>
     

     
     
      
        <Routes>
          <Route path='/addemp'element={<AddEmployee></AddEmployee>} ></Route>
          <Route path='/viewemp' element={<GetEmployee></GetEmployee>} ></Route>
          <Route path='/home' element={<Home></Home>}></Route>
          <Route path='/aboutus' element={<AboutUS></AboutUS>}></Route>
          <Route path='/contactus' element={<ContactUS></ContactUS>}></Route>
          <Route path='/services' element={<Services></Services>}></Route>
          <Route path='/admindashboard' element={<AdminDashbord></AdminDashbord>}></Route>

          <Route path='/empdashboard' element={<EmployeeDashboard></EmployeeDashboard>}></Route>
          
          <Route path='/' element={<RegistrationAndLoginPage></RegistrationAndLoginPage>}></Route>
          <Route path='/login' element={<UserLogin></UserLogin>}></Route>

          <Route path='/registeruser' element={<UserRegistretion></UserRegistretion>}></Route>
          <Route path='/leaveapplication' element={<LeaveApplication></LeaveApplication>}></Route>
          <Route path='/viewleave' element={<ViewLeaveStatus></ViewLeaveStatus>}></Route>
          <Route path='/updateleavestatus' element={<UpdateLeaveStatus></UpdateLeaveStatus>}></Route>

          <Route path='*' element={<h1>404 Page Not Found</h1>}></Route> 

         
        </Routes>
      
      
    </div>
  );
}

export default App;
