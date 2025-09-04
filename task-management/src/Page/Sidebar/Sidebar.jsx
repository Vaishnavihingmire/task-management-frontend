import { Avatar, Button } from "@mui/material";
import React, { useState }  from "react";
import "./Sidebar.css";
import CreateNewTaskForm from "../Task/CreateTask";
import { useLocation, useNavigate } from "react-router-dom";



const menu=[
    {name:"HOME",value:"HOME",role:["ROLE_ADMIN","ROLE_CUSTOMER"]},
    {name:"DONE",value:"DONE",role:["ROLE_ADMIN","ROLE_CUSTOMER"]},
    {name:"ASSIGNED",value:"ASSIGNED",role:["ROLE_ADMIN"]},
    {name:"NOT ASSIGNED",value:"PENDING",role:["ROLE_ADMIN"]},
    {name:"Create New Task",value:"",role:["ROLE_ADMIN"]},
    {name:"Notification",value:"NOTIFICATION",role:["ROLE_CUSTOMER"]},
];

const role="ROLE_ADMIN";
const Sidebar = () => {
    const location=useLocation();
    const navigate=useNavigate();
    const [activeMenu, setActiveMenu] = useState("HOME")
      const [openCreateTaskForm, setOpenCreateTaskForm]=useState(false);
      const handleCloseCreateTaskForm=()=>{
        setOpenCreateTaskForm(false)
    
      };
      const handleOpenCreateTaskForm=()=>{
        setOpenCreateTaskForm(true);
        
    
      };
  
    const handleMenuChange=(item)=>{
        const updatedParams=new URLSearchParams(location.search);

        if(item.name=="Create New Task"){
            handleOpenCreateTaskForm()

        }
        
        else if(item.name=="HOME"){
            updatedParams.delete("filter")
            const queryString = updatedParams.toString();
            const updatedPath=queryString?`${location.pathname}?${queryString}`
            :location.pathname;
            navigate(updatedPath);



        }
        else {
            updatedParams.set("filter",item.value);
            navigate(`${location.pathname}?${updatedParams.toString()}`)
        }
        setActiveMenu(item.name)
    }
    const handleLogout=()=>{
        console.log("handle logout")
    }
    return (
        <> <div className='card min-h-[85vh] flex flex-col justify-center
        fixed w-[20vw]'>
            <div className='space-y-5 h-full'>
                <div className='flex justify-center'>
                    <Avatar 
                    sx={{width:"8rem", height:"8rem"}}
                     className='border-2 border-[#c24dd0]'
                    src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAA
                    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'/>

                </div>

                {
                    menu.filter((item)=>item.role.includes(role))
                    .map((item)=><p onClick={()=>handleMenuChange(item)} className={`py-3 px-5 rounded-full text-center
                    cursor-pointer ${activeMenu===item.name?
                    "activeMenuItem":"menuItem"}`}>
                        {item.name}

                    </p>)
                }
                <Button onClick={handleLogout} sx={{padding:".7rem",borderRadius:"2rem"}} fullWidth className='logoutButton'>
                    Logout
                </Button>

            </div>
        </div>
        <CreateNewTaskForm open={openCreateTaskForm}
         handleClose={handleCloseCreateTaskForm}/>
        </>
       
    )
}
export default Sidebar