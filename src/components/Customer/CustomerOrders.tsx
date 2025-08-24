import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { getCustomerById, type Customer, type Orders } from "../../services/customerService";

export default function CustomerOrders() {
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
    let calculateTotal = (orders: Orders[]) => {
        let totalCost = 0;
        console.log(orders);
        orders?.forEach((order) => {
            totalCost = totalCost + order.itemCost;
        });
        return totalCost.toFixed(2);
    }
    return (
        <>

            {id === "0" && <p className="my-5">No Orders Found</p>}
            {id != "0" &&
                <div className="container my-5">
                    <p style={{ fontSize: "18px" }}>Orders for {customer.firstName} {customer.lastName}</p>
                    {customer.orders?.map((order: any) => {
                        return (<div className="col-md-6">
                            <p key={order.productName}>{order.productName}<span style={{ display: "block", float: "right" }}>{order.itemCost}</span></p>
                        </div>
                        );
                    })}
                    <hr className="col-md-6 mb-0"></hr>
                    <div className="col-md-6"><p style={{ float: "right" }} className="py-2">{customer.orders?.length && calculateTotal(customer.orders)}</p></div>
                </div>}
            <br />
            <a className="mx-3" href="javascript:void(0)" onClick={viewAll} style={{ textDecoration: "none" }}>View all Customers</a>
        </>

    )
}
