import {LOGO_URL} from "../utils/constants";
import { useState }  from "react";


const HeaderLayout =()=>{
    const [btnname ,setbtname] = useState("Login");
    return(
        <div className='header'>
            <div className='logo-container'>
                <img  className='logo'
                 src={LOGO_URL}
                 alt="Food Delivery Logo"
                 />
            </div>
            <div className='nav-item'>
                <ul>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Cart</li>
                    <button className="btn"  onClick={() =>{
                        // Toggle between Login and Logout
                        setbtname(btnname === "Login" ? "Logout" : "Login");
                    }}> 
                        {btnname}
                    </button>
                </ul>
            </div>
        </div>
    )
}


export default HeaderLayout;