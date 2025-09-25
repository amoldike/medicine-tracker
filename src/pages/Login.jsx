import React, { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import './Login.css';

const Login = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!form.email) {
            newErrors.email = 'Email is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = 'Enter a valid email address.';
        }
        if (!form.password) {
            newErrors.password = 'Password is required.';
        } else if (form.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters.';
        }
        return newErrors;
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        // ...handle login logic (API call, etc.)
        alert('Login successful!');
    };

    return (
        <>
            <Navbar />
            <div className="login-container">
                <form className="login-form" onSubmit={handleSubmit} noValidate>
                    <h2 className="login-title">Login</h2>
                    <div className="login-field">
                        <label htmlFor="email" className="login-label">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="login-input"
                            value={form.email}
                            onChange={handleChange}
                            autoComplete="email"
                            required
                        />
                        {errors.email && <span className="login-error">{errors.email}</span>}
                    </div>
                    <div className="login-field">
                        <label htmlFor="password" className="login-label">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="login-input"
                            value={form.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                        />
                        {errors.password && <span className="login-error">{errors.password}</span>}
                    </div>
                    <button type="submit" className="login-btn">Sign In</button>
                </form>
            </div>
        </>
    );
};

export default Login;