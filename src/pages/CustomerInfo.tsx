import { NavLink, Outlet } from "react-router-dom"
import "./CustomerInfo.css"


function CustomerInfo() {
  return (
    <>
    <div className="container">
      <h4 className="my-4"><i className="fa fa-user" aria-hidden="true"></i> Customer Information</h4>
      <NavLink className={({ isActive }) => isActive ? "highlighted" : "non-highlighted"} to="./details"><i className="fa fa-list" aria-hidden="true"></i> Customer Details</NavLink>
      <NavLink className={({ isActive }) => isActive ? "highlighted" : "non-highlighted"} to="./orders"><i className="fa fa-tags" aria-hidden="true"></i> Customer Orders</NavLink>
      <NavLink className={({ isActive }) => isActive ? "highlighted" : "non-highlighted"} to="./edit"><i className="fa fa-pencil-square-o" aria-hidden="true"></i> Edit Customer</NavLink>

      <Outlet></Outlet>
      </div>
    </>

  )
}

export default CustomerInfo