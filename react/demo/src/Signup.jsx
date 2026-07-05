import React, { useState } from 'react';

function Emp() {
  
  const [emp, setEmp] = useState({
    ename: "",
    edept: "",
    esalary: ""
  });

  
  const [emps, setEmps] = useState([]);

  
  function handleChange(e) {
    setEmp({
      ...emp,
      [e.target.name]: e.target.value
    });
  }

  
  function handleClick() {
    setEmps([...emps, emp]);
    alert("Employee details added successfully")
    console.log(emps); 
  }

  return (
    <div>
      
      Emp Name: 
      <input 
        name="ename" 
        value={emp.ename} 
        onChange={handleChange} 
      />

      
      Emp Dept: 
      <input 
        name="edept" 
        value={emp.edept} 
        onChange={handleChange} 
      />

      
      Salary: 
      <input 
        name="esalary" 
        value={emp.esalary} 
        onChange={handleChange} 
      />

      <button onClick={handleClick}>Add Employee</button>
    </div>
  );
}

export default Emp;
      
    