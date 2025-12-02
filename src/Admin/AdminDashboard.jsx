





import { useEffect, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import "../Css/AdminDashboard.css";
import user from "../Images/user.jpg";
import logo from "../Images/logo1.jpg";
import Button from 'react-bootstrap/Button'
import { MdOutlineProductionQuantityLimits } from "react-icons/md";

import { FaBars, FaTimes, FaHome, FaPlus, FaTable,FaEdit, FaSignOutAlt } from "react-icons/fa";

const AdminDashboard = () => {
    const navigate=useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);



    useEffect(()=>{
        if(localStorage.getItem("adminname")==null)
        {
            navigate("/userlogin")
        }
    },[])

    const AdminlogOut=()=>{
        localStorage.clear()
        navigate("/userlogin")
    }
    return (
        <div id="dashboard-container">
            {/* Sidebar */}
            <div className={`sidebar ${menuOpen ? "show" : ""}`}>
                <div className="sidebar-header">
                   <p>Welcome Back Admin</p>
                    <FaTimes className="close-menu" onClick={() => setMenuOpen(false)} />
                </div>
                <ul className="sidebar-menu">
                    <li><Link to="/dashboard" className="active"><FaHome /> Dashboard</Link></li>
                    <li><Link to="insertproduct"><FaPlus /> Add Product</Link></li>
                    <li><Link to="displaycustomer"><FaTable /> Display Customers</Link></li>
                    <li><Link to="customerorders"><MdOutlineProductionQuantityLimits />Customer Orders</Link></li>
                    <li><Link to="updateproducts"><FaEdit /> Update Products</Link></li>
                    <li><Link to="updatecustomer"><FaEdit /> Update Customers</Link></li>
                <Button variant="danger" className="logout" style={{marginLeft:"55px"}} onClick={AdminlogOut}><FaSignOutAlt />Logout </Button>     
                </ul>
            </div>

            {/* Main Content */}
            <div className={`main-content ${menuOpen ? "full" : ""}`}>
                <header>
                    <FaBars className="menu-toggle" onClick={() => setMenuOpen(true)} />
                    <h3 className="user-dash" >DASHBOARD</h3>
                    <div className="user-info">
                     <Link to="/admindashboard/adminprofile"><img src={user} alt="User Icon" className="user-icon" /></Link>   
                    </div>
                </header>

                <div>

                    <Outlet />

                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;