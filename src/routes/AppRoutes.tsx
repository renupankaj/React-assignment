
import { Route, Routes } from 'react-router-dom'
import About from '../pages/About'
import Customers from '../pages/Customers'
import Login from '../pages/Login'
import Orders from '../pages/Orders'
import CustomerDetails from '../components/Customer/CustomerDetails'
import CustomerOrders from '../components/Customer/CustomerOrders'
import EditCustomer from '../components/Customer/EditCustomer'
import CustomerInfo from '../pages/CustomerInfo'

function AppRoutes() {
    return (
        <>
            <Routes>
                <Route path="/" element={< Customers />} />
                <Route path="/about" element={<About />} />
                <Route path="/customers" element={<Customers />} />
                <Route path='/customers/:id' element={<CustomerInfo />} >
                    <Route path='details' element={<CustomerDetails />} />
                    <Route path='orders' element={<CustomerOrders />} />
                    <Route path='edit' element={<EditCustomer />} />
                </Route>
                <Route path="/login" element={<Login />} />
                <Route path="/orders" element={<Orders />} />
            </Routes>
        </>
    )
}

export default AppRoutes