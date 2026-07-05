import { useState } from "react"
import ProfileCard from "./ProfileCard"

export default function Profile() {
    const [stu,setStu]=useState({
        name:"",
        degree:""
    })
    
    
        
    

    const [students, setStudents] = useState([

        { name: "Swetha", degree: "BE" },
        { name: "Gomathi", degree: "BE" },
        { name: "Jegatheeswari", degree: "BE" },
        { name: "Pooja", degree: "BE" }
    ])
    function handlechange(e){
        e.preventDefault()
        setStu({...stu,[e.target.name]:e.target.value})

    }
    function handleClick(){
        setStudents([...students,stu])
        alert("Add student successfully")
        setStu({name:"",
        degree:"" })
    }
    

     return (
        <>
        <div>
            Name:<input type="text" name="name" value={stu.name} onChange={handlechange}/><br></br>
            Degree:<input type="text" name="degree" value={stu.degree} onChange={handlechange}/><br></br>
            <button onClick={handleClick}>Add student</button>
        </div>
            
            <table>
                <tr>
                    <th>S.no</th>
                    <th>Name</th>
                    <th>Degree</th>
                </tr>
                {students.map((stu, index) =>  <ProfileCard  id={index + 1} name={stu.name} degree={stu.degree} 
                    />
                )}
            </table>

        </>
    )
}