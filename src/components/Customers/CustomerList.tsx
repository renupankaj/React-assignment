import { Link, useNavigate } from "react-router-dom";
import type { Customer, Orders } from "../../services/customerService"
import "./CustomerList.css"


function CustomerList(props: any) {
  const navigate = useNavigate();

  let calculateTotal = (orders: Orders[]) => {
    let totalCost = 0;
    console.log(orders);
    orders?.forEach((order) => {
      totalCost = totalCost + order.itemCost;
    });
    return totalCost.toFixed(2);
  }
  function onViewOrders(customer: Customer) {
    navigate(`/customers/${customer.id}/orders`)
  }
  return (
    <div className="container">
      <table className="table table-striped my-5">
        <thead>
          <tr>
            <td></td>
            <td>First Name</td>
            <td>Last Name</td>
            <td>Address</td>
            <td>City</td>
            <td>State</td>
            <td>Order Total</td>
            <td></td>
          </tr>
        </thead>
        <tbody>
          {props.customers.map((customer: Customer) => {
           return ( <tr>
            <td><img src={`/images/${customer.gender}.png`} alt='person' width={"50px"} height={"50px"}></img></td>
              <td><Link className="link-style" to={`/customers/${customer.id}/details`}>{customer.firstName}</Link></td>
              <td>{customer.lastName}</td>
              <td>{customer.address}</td>
              <td>{customer.city}</td>
              <td>{customer.state.name}</td>
              <td>{calculateTotal(customer.orders)}</td>
              <td><a className="link-style" href="javascript:void(0)" onClick={() => { onViewOrders(customer) }}>View Orders</a></td>
            </tr> )
          })
          }
        </tbody>
      </table>
    </div>
  )
}

export default CustomerList