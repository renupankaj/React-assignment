const API_URL = "http://localhost:8080/customers";
const API_URL_STATES = "http://localhost:8080/states";

export interface State 
 {
    abbreviation: string,
    name: string,
    _id: string,
    id: string
 }
export interface Orders {
    productName: string, 
    itemCost: number
}
export interface Customer {
    id: string;
    firstName: string,
    lastName: string,
    gender: string,
    address: string,
    city: string,
    state: State,
    orders: Orders[],
    latitude: number,
    longitude: number
}

export const getCustomers = async(): Promise<Customer[]> => {
    const res = await fetch(API_URL);
    return res.json();
}
export const getStates = async(): Promise<State[]> => {
    const res = await fetch(API_URL_STATES);
    return res.json();
}

export const getCustomerById = async(id: string): Promise<Customer> => {
    const res = await fetch(API_URL+"?id="+id);
    return res.json();
}
export const createNewCustomer = async (customer: Customer): Promise<Customer> => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  });
  return res.json();
};

export const updateCustomer = async (id: string, customer: Customer): Promise<Customer> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  });
  return res.json();
};

export const deleteCustomer = async (id: string): Promise<void> => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
