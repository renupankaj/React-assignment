import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Login {
    email: string;
    password: string;
}


function Login() {
    let [form, setForm] = useState<Login>({ email: "", password: "" });
    let [errors, setErrors] = useState<Partial<Login>>({});
    const navigate = useNavigate();

    function validateForm() {
        let errors: Partial<Login> = {};

        if (!form.email) errors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = "Invalid email";

        if (!form.password) errors.password = "Password is required";
        else if (form.password.length < 6) errors.password = "Must be at least 6 characters";

        return errors;
    }

    let onLogin = (e: React.FormEvent) => {
        console.log("Login successful");
        e.preventDefault();
        let validationErrors = validateForm();
        if(Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            localStorage.setItem("user", JSON.stringify({ email: form.email }));
            navigate('/customers/0/edit')
        }
    }
    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
            setForm({...form, [e.target.name]: e.target.value});
    }
    
    return (
        <>
            <div className="container">
                <h4 className="my-4"><i className="fa fa-lock" aria-hidden="true"></i> Login</h4>
                <form onSubmit={onLogin}>
                    <p><label>Email:   </label> <input className="mx-4" type="email" name="email" value={form.email} onChange={handleChange} /></p>
                    {errors.email && <p className="error">{errors.email}</p>}
                    <p> <label> Password: </label><input type="password" name="password" value={form.password} onChange={handleChange} /></p>
                    {errors.password && <p className="error">{errors.password}</p>}
                    <button className="btn btn-success">Login</button>
                </form>
            </div>
        </>

    )
}

export default Login