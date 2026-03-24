import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../services/userService'
import { isValidEmail } from '../../utils/emailValidation'

function Login() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const normalizedEmail = formData.email.trim()

        if (!isValidEmail(normalizedEmail)) {
            setError("Please enter a valid email address.")
            return
        }

        try {
            setLoading(true)
            setError("")
            const user = await login({
                ...formData,
                email: normalizedEmail
            })

            localStorage.setItem('user', JSON.stringify(user))

            if (user.role === "PROJECT_OWNER") {
                navigate('/owner/dashboard')
            } else {
                navigate('/assignee/dashboard')
            }
        } catch (err) {
            setError(err.message || "Invalid credentials. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div 
            className="d-flex justify-content-center align-items-center vh-100"
            style={{ backgroundColor: "#E8E2DB" }}
        >
            <div className="card shadow p-4" style={{ width: "400px" }}>
                <h3 className="text-center mb-4 fw-bold" style={{ color: "#1A3263" }}>
                    Login
                </h3>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email address</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Enter email"
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Password"
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <div className="mt-3 text-center">
                    <small>
                        Don’t have an account?{" "}
                        <a href="/signup" onClick={(e) => { e.preventDefault(); navigate('/signup') }}>
                            Sign up
                        </a>
                    </small>
                </div>
            </div>
        </div>
    )
}

export default Login