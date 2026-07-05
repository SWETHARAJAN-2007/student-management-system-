import { useState } from "react";

function Login() {
    const [uempname, setUempname] = useState("");
    const [udept, setUdept] = useState("");
    const [usalary, setUsalary] = useState("");
    // console.log(uname)
    function handleClick (){
        alert("Login Successfully")

    }
    function handleCancel(){
        setUname("")
    }

    return (
        <div>
            EmpName:<input type="text" empname="uempname" value={uempname} 
            onChange={(e) => setUempname(e.target.value)} />
            Dept:<input type="dept" empname="udeptl" value={udept} 
            onChange={(e) => setUdept(e.target.value)} />
            Salary:<input type="number" empname="usalary" value={usalary}
             onChange={(e) => setUsalary(e.target.value)} />
            <button onClick={handleClick}> Login</button>
            <button onClick={handleCancel}> Cancel</button>
        </div>
    )
}
export default Login