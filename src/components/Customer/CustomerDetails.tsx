import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCustomerById, type Customer } from "../../services/customerService";


export default function CustomerDetails() {
    const { id = "0" } = useParams();
    let [customer, setCustomer] = useState<Customer>({} as any);
    const navigate = useNavigate();
    useEffect(() => {
        getCustomerById(id).then((response: any) => {
            setCustomer(response[0])
        }
        )
    }, [])
    function viewAll() {
        navigate('/customers')
    }
    return (
        <>
            {id === "0" && <p className="my-5">No Customer Found</p>}
            {id !== "0" && <div className="my-5" style={{display: "flex"}}>
                <img src={`/images/${customer.gender}.png`} alt='person' width={"100px"} height={"100px"}></img>
                <div className="mx-4" >
                    <p style={{ fontSize: "20px" }}>{customer.firstName} {customer.lastName} </p>
                {/* </div>
                <div> */}
                <p className="mb-0">{customer.address} </p>
                <p className="mb-0">{customer.city}, {customer.state?.name} </p>
                </div>
            </div>
            }

            <a href="javascript:void(0)" onClick={viewAll} style={{textDecoration: "none"}}>View all Customers</a>
        </>
    )
}
