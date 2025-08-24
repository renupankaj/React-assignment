

import { useNavigate } from 'react-router-dom'
import type { Customer } from '../../services/customerService'
import './CustomerCard.css'


function CustomerCard(props: any) {

  let navigate = useNavigate();

  function onEditCustomer(customer: Customer) {
    navigate(`/customers/${customer.id}/edit`)
  }
  function onViewOrders(customer: Customer) {
    navigate(`/customers/${customer.id}/orders`)
  }
  return (
    <div className="row">
      {props.customers.map((customer: Customer) =>
        <div className="col-sm-3">
          <div className="card my-4" key={customer.id} >
            <div className="card-title bg-primary px-3" style={{ color: "white", fontSize: "20px" }} >{customer.firstName} {customer.lastName}  <button className="editBtn" onClick={() => onEditCustomer(customer)}><i className="fa fa-pencil-square-o" aria-hidden="true"></i></button></div>
            <div className="card-body cardDisplay">
              <img src={`/images/${customer.gender}.png`} alt='person' width={"100px"} height={"100px"}></img>
              <div>{customer.city}, <br /> {customer.state.name}
                <br />
                <a href="javascript:void(0)" style={{ textAlign: "right" }} onClick={() => { onViewOrders(customer) }}>View Orders</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomerCard