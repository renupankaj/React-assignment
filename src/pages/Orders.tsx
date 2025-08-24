import { useEffect, useState } from "react";
import { getCustomers, type Customer, type Orders } from "../services/customerService";
export default function Orders() {

    let [customers, setCustomers] = useState<Customer[]>([]);

    useEffect(() => {
        getCustomers().then((response: any) =>
            setCustomers(response)
        )
    }, [])

    let calculateTotal = (orders: Orders[]) => {
        let totalCost = 0;
        orders?.forEach((order) => {
            totalCost = totalCost + order.itemCost;
        });
        return totalCost.toFixed(2);
    }


    return (
        <>
            <div className="container">
                <h4 className="my-4"><i className="fa fa-folder-open" aria-hidden="true"></i> Orders</h4>


                {customers.map((customer: any) => {
                    return customer.orders && <>
                        <div className="px-1 py-1" key={customer.id}>
                            <h4>{customer.firstName} {customer.lastName}</h4>
                            {customer.orders?.map((order: any) => {
                                return (<div className="col-md-6">
                                    <p key={order.productName}>{order.productName}<span style={{ display: "block", float: "right" }}>{order.itemCost}</span></p>

                                </div>
                                );
                            })}
                            <hr className="col-md-6 mb-0" />
                        </div>
                        <div className="col-md-6 mb-5"><p style={{ float: "right" }} className="py-2">{calculateTotal(customer.orders)}</p></div>
                    </>
                })}
            </div>
        </>

    )
}
