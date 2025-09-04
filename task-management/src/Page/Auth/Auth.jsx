import React, { useState } from 'react'
import "./Auth.css";
import Signin from './Signin';
import Signup from './Signup';

const Auth = () => {
    const [isRegister,setIsRegister]=useState(false);
    const togglePanel=()=>{
        setIsRegister(!isRegister)
    }
  return (
    <div className='flex justify-center h-screen items-center overflow-hidden'>
  
    <div className='box lg:max-w-4xl'> 
        <div className={`cover ${isRegister?"rotate-active":""}`}>
<div className='front'>
    {/* <img src='https://images.pexels.com/photos/13073600/pexels-photo-13073600.
    jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
     alt=''/> */}
<img src='https://t3.ftcdn.net/jpg/03/70/92/84/360_F_370928450_R6g8c0j5cey86PUXE32W7KMiqIUe1fOI.jpg'
     alt=''/>
     <div className='text'>
        {/* <span className='text-1'>
            Success is built upon well-organized tasks</span>
        <span className='text-2 text-xs'>Let's get connected</span> */}
        </div>
     </div>
     <div className='back'>
        <img src='https://img.freepik.com/free-photo/sign-up-register-online-internet-web-concept_53876-133557.jpg'
        alt=''
        />
      </div>
      </div>
        <div className='forms h-full'>
            <div className='form-content h-full'>
                <div className='login-form'>
               <Signin togglePanel={togglePanel}/>
                </div>
                <div className='signup-form'>
                <Signup togglePanel={togglePanel}/>
                </div>

            </div>

        </div>

      </div>        
    </div>
  );
};

export default Auth