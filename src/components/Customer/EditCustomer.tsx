import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createNewCustomer, deleteCustomer, getCustomerById, getStates, updateCustomer, type Customer, type State } from "../../services/customerService";

export default function EditCustomer() {
    const { id = "0" } = useParams();
    let [customer, setCustomer] = useState<Customer>({} as any);
    let [states, setStates] = useState([])
    const navigate = useNavigate();

    useEffect(() => {
        getStates().then((response: any) => {
            setStates(response);
        })
        if (id !== "0") {
            getCustomerById(id).then((response: any) => {
                setCustomer(response[0])
            })
        }

    }, [])
    function onDeleteCustomer() {
        deleteCustomer(id).then((response: any) => {
            navigate("/customers");
        })
    }
    function onCancel() {
        navigate("/customers");
    }
    function OnUpdateCustomer() {
        updateCustomer(id, customer).then((response: any) => {
            navigate("/customers");
        })
    }
    function OnAddNewCustomer() {
        createNewCustomer(customer).then((response: any) => {
            navigate("/customers")
        })
    }
    if (id !== "0") {
        return (
            <>
                <div className="container my-4">

                    <div className="my-4" >
                        <p className="mb-0">First Name</p>
                        <input type="text" value={customer.firstName} name="firstName" onChange={(e) => setCustomer({ ...customer, firstName: e.target.value })} style={{ width: "50%" }} />
                    </div>
                    <div className="my-4" >
                        <p className="mb-0">Last Name</p>
                        <input type="text" value={customer.lastName} name="lastName" onChange={(e) => setCustomer({ ...customer, lastName: e.target.value })} style={{ width: "50%" }} />
                    </div>
                    <div className="my-4" >
                        <p className="mb-0">Address</p>
                        <input type="text" value={customer.address} name="address" onChange={(e) => setCustomer({ ...customer, address: e.target.value })} style={{ width: "50%" }} />
                    </div>
                    <div className="my-4" >
                        <p className="mb-0">City</p>
                        <input type="text" value={customer.city} name="city" onChange={(e) => setCustomer({ ...customer, city: e.target.value })} style={{ width: "50%" }} />
                    </div>
                    <div className="my-4" >
                        <p className="mb-0">State</p>
                        <select name="state" value={customer.state && customer.state.name} onChange={(e) => setCustomer({ ...customer, state: { ...customer.state, name: e.target.value } })} style={{ width: "50%" }}>
                            {states.map((state: State) => <option key={state.id} value={state.name}>{state.name}</option>
                            )}
                        </select>
                    </div>
                    <div className="col-md-6">
                        <button className="btn btn-danger " onClick={onDeleteCustomer}>Delete</button>
                        <button className="btn btn-success mx-2" onClick={OnUpdateCustomer} style={{float: "right"}}>Update</button>
                        <button className="btn btn-light mx-2" onClick={onCancel} style={{float: "right"}}>Cancel</button>
                    </div>
                </div>

            </>

        )
    } else {
        return (
            <>
                <div className="container my-5">

                    <div className="my-4" >
                        <p className="mb-0">First Name</p>
                        <input type="text" value={customer.firstName} name="firstName" onChange={(e) => setCustomer({ ...customer, firstName: e.target.value })} style={{ width: "50%" }} />
                    </div>
                    <div className="my-4" >
                        <p className="mb-0">Last Name</p>
                        <input type="text" value={customer.lastName} name="lastName" onChange={(e) => setCustomer({ ...customer, lastName: e.target.value })} style={{ width: "50%" }} />
                    </div>
                    <div className="my-4" >
                        <p className="mb-0">Address</p>
                        <input type="text" value={customer.address} name="address" onChange={(e) => setCustomer({ ...customer, address: e.target.value })} style={{ width: "50%" }} />
                    </div>
                    <div className="my-4" >
                        <p className="mb-0">City</p>
                        <input type="text" value={customer.city} name="city" onChange={(e) => setCustomer({ ...customer, city: e.target.value })} style={{ width: "50%" }} />
                    </div>
                    <div className="my-4" >
                        <p className="mb-0">State</p>
                        <select name="state" value={customer.state && customer.state.name} onChange={(e) => setCustomer({ ...customer, state: { ...customer.state, name: e.target.value } })} style={{ width: "50%" }}>
                            {states.map((state: State) => <option key={state.id} value={state.name}>{state.name}</option>
                            )}
                        </select>
                    </div>
                    <div className="col-md-6">
                        <button className="btn btn-light mx-2" onClick={onCancel}>Cancel</button>
                        <button className="btn btn-success mx-2" onClick={OnAddNewCustomer} style={{float: "right"}}>Insert</button>
                    </div>
                </div>

            </>

        )
    }
}
