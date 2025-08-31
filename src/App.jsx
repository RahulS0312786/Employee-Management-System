import React, {useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import { AuthContext } from  './context/AuthProvider.jsx'

const App = () => {
  const [user, setUser] = useState(null);
  const[loggedInUserData, setloggedInUserData] = useState(null);
  const authData = useContext(AuthContext);

  /*useEffect(()=>{
    getLocalStorage();
    if(authData){
      const loggedInUser = localStorage.getItem("loggedInUser");
      if(loggedInUser){
        setUser(loggedInUser.role);
      }
    }
  },[authData])*/

  useEffect(()=>{
    const loggedInUser = localStorage.getItem("loggedInUser");
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setloggedInUserData(userData.data);
      localStorage.removeItem("employees");
    }
  },[])

  const handleLogin = (email, password) => {
  if (email === "Admin@gmail.com" && password === "123") {
    setUser("Admin");
    localStorage.setItem("loggedInUser", JSON.stringify({ role: "Admin" }));
  } else {
    // get all employees from localStorage
    const employees = JSON.parse(localStorage.getItem("employees")) || [];

    // find the employee
    const employee = employees.find(
      (emp) => emp.email === email && emp.password === password
    );

    if (employee) {
      setUser("Employee");
      setloggedInUserData(employee);

      // save logged in employee data in localStorage
      localStorage.setItem("loggedInUser",JSON.stringify({ role: "Employee", data: employee }));

      // 👇 this will show employee tasks each time login happens
      console.log("Employee Tasks:", employee.tasks);
    } else {
      alert("Invalid Credentials");
    }
  }
};

  return (
    <div>
      <>
      {!user ? <Login RohanLogin={handleLogin}/>: ''}
      {user == 'Admin' && <AdminDashboard changeUser={setUser}/>}
      {user == 'Employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData}/> : null}
      </>
    </div>
  )
}

export default App