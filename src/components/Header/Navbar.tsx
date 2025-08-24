import { Link, NavLink } from "react-router-dom"
import "./Navbar.css"


function Navbar() {


    return (
        <nav className='navbar navbar-expand-sm bg-primary navbar-dark'>
            <div className="container">
                <div className="collapse navbar-collapse" id="collapsibleNavbar">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <img src="/images/people.png" alt='person-icon' width={"50px"} height={"50px"}></img><Link className="navbar-brand" to="/" style={{ fontSize: "24px" }}>Customer Manager</Link>
                        </li>
                        <div className="header-links">
                            <li className="nav-item" >
                                <NavLink className={({ isActive }) => isActive ? "navbar-brand background-white" : "navbar-brand background-blue"} to="/customers"
                                >Customers</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className={({ isActive }) => isActive ? "navbar-brand background-white" : "navbar-brand background-blue"} to="/orders" >Orders</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className={({ isActive }) => isActive ? "navbar-brand background-white" : "navbar-brand background-blue"} to="/about" >About</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className={({ isActive }) => isActive ? "navbar-brand background-white" : "navbar-brand background-blue"} to="/login">Login</NavLink>
                            </li>
                        </div>
                    </ul>
                </div>
            </div>

        </nav>
    )
}

export default Navbar