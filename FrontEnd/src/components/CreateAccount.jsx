import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateAccount = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        userName: "",
        email: "",
        password: "",
        role: "Customer",
    });
    const [fieldErrors, setFieldErrors] = useState({});

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setFieldErrors({ ...fieldErrors, [name]: "" });
    };

    const resetForm = () => {
        setFormData({
            userName: "",
            email: "",
            password: "",
            role: "Customer",
        });
        setFieldErrors({
            userName: "",
            email: "",
            password: "",
        });
    };

    const handleCreateAccount = async () => {
        let isValid = true;
        const newErrors = {};

        if (!formData.userName.trim()) {
            newErrors.userName = "Username is required";
            isValid = false;
        } else if (formData.userName.length < 2) {
            newErrors.userName = "Username must be at least 2 characters";
            isValid = false;
        } else if (formData.userName.length > 50) {
            newErrors.userName = "Username must be at most 50 characters";
            isValid = false;
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
            isValid = false;
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(formData.email)) {
            newErrors.email = "Invalid email address";
            isValid = false;
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
            isValid = false;
        } else if (formData.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
            isValid = false;
        }

        setFieldErrors(newErrors);

        if (!isValid) return;

        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const BASE_URL = import.meta.env.VITE_API_BASE_URL;
            const response = await fetch(`${BASE_URL}/api/Users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSuccess(true);
                resetForm();
                navigate('/login');
            } else {
                const errorData = await response.json();
                let errorMessage = 'Failed to create account.';
                if (errorData && errorData.message) {
                    errorMessage = errorData.message;
                } else if (response.status === 400) {
                    errorMessage = "Bad Request: Please check your input data.";
                }
                setError(errorMessage);
            }
        } catch (err) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div style={{ width: '100%', maxWidth: '600px', margin: '1rem', padding: '1rem', backgroundColor: '#fff', borderRadius: '0.5rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ paddingBottom: '1rem' }}>
                    <h2 style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Create Account</h2>
                    <p style={{ textAlign: 'center', color: '#6b7280' }}>Enter your details to create a new account</p>
                </div>
                <div className="space-y-6">
                    <div>
                        <label htmlFor="userName" className="block text-sm font-medium">
                            Username
                        </label>
                        <input
                            id="userName"
                            name="userName"
                            placeholder="Enter your username"
                            value={formData.userName}
                            onChange={handleChange}
                            className={fieldErrors.userName ? 'border border-red-500 rounded px-4 py-2 w-full' : 'border border-gray-300 rounded px-4 py-2 w-full'}
                        />
                        {fieldErrors.userName && (
                            <p className="text-red-500 text-sm mt-1">{fieldErrors.userName}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            className={fieldErrors.email ? 'border border-red-500 rounded px-4 py-2 w-full' : 'border border-gray-300 rounded px-4 py-2 w-full'}
                        />
                        {fieldErrors.email && (
                            <p className="text-red-500 text-sm mt-1">{fieldErrors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            className={fieldErrors.password ? 'border border-red-500 rounded px-4 py-2 w-full' : 'border border-gray-300 rounded px-4 py-2 w-full'}
                        />
                        {fieldErrors.password && (
                            <p className="text-red-500 text-sm mt-1">{fieldErrors.password}</p>
                        )}
                    </div>

                    <button
                        type="button"
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full"
                        disabled={loading}
                        onClick={handleCreateAccount}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </div>

                {error && (
                    <div style={{ marginTop: '1rem', backgroundColor: '#fecaca', borderColor: '#f87171', color: '#b91c1c', padding: '1rem', borderRadius: '0.375rem', borderWidth: '1px' }}>
                        <h3 style={{ fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Error</h3>
                        <p>{error}</p>
                    </div>
                )}
                {success && (
                    <div style={{ marginTop: '1rem', backgroundColor: '#dcfce7', borderColor: '#16a34a', color: '#15803d', padding: '1rem', borderRadius: '0.375rem', borderWidth: '1px' }}>
                        <h3 style={{ fontWeight: 'bold', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Success!</h3>
                        <p>Your account has been created successfully</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CreateAccount;
