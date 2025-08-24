import { useEffect, useState } from "react";
import CustomerCard from "../components/Customers/CustomerCard";
import CustomerList from "../components/Customers/CustomerList";
import CustomerMap from "../components/Customers/CustomerMap";
import { getCustomers, type Customer } from "../services/customerService";
import { useNavigate } from "react-router-dom";


function Customers() {
    let [customerView, setCustomerView] = useState("card");

    let [customers, setCustomers] = useState<Customer[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        getCustomers().then(response =>
            setCustomers(response)
        )
    }, [])

    function showCustomerView(view: string) {
        setCustomerView(view)
    }
    function navigateToLogin() {
        if (localStorage.getItem("user") === null)
            navigate('/login');
        else
            navigate('/customers/0/edit')
    }
    return (
        <>
            <div className="container">
                <h4 className="my-4"><i className="fa fa-user" aria-hidden="true"></i> Customers</h4>
                <ul className="list-inline">
                    <li className="list-inline-item" >
                        <i className="fa fa-th-large" aria-hidden="true"></i>
                        <a className="px-1" onClick={() => showCustomerView('card')} style={{ cursor: "pointer", textDecoration: "none", color: "black" }}>Card View</a>
                    </li>
                    <li className="list-inline-item mx-4">
                        <i className="fa fa-bars" aria-hidden="true"></i>
                        <a className="px-1" onClick={() => showCustomerView('list')} style={{ cursor: "pointer", textDecoration: "none", color: "black" }}> List View </a>
                    </li>
                    <li className="list-inline-item mx-4">
                        <i className="fa fa-map-marker" aria-hidden="true"></i>
                        <a className="px-1" onClick={() => showCustomerView('map')} style={{ cursor: "pointer", textDecoration: "none", color: "black" }}> Map View</a>
                    </li>
                    <li className="list-inline-item" >
                        <i className="fa fa-plus" aria-hidden="true"></i>
                        <a className="px-1" onClick={navigateToLogin} style={{ cursor: "pointer", textDecoration: "none", color: "black" }}> New Customer </a>
                    </li>

                </ul>
            </div>
            <div>
                {customerView === "card" && <div className="container"><CustomerCard customers={customers} /></div>}
                {customerView === "list" && <div className="container"><CustomerList customers={customers} /></div>}
                {customerView === "map" && <div className="container"><CustomerMap /></div>}
            </div>
        </>
    )
}

export default Customers