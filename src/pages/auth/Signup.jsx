import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfilePicker from './ProfilePicker'
import { signup } from '../../services/userService'
import { toast } from 'react-toastify'
import { isValidEmail } from '../../utils/emailValidation'

const DEFAULT_PROFILE_IMAGE = 'https://picsum.photos/300/300'

function Signup() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'ASSIGNEE',
        profile: ''
    })

    const [showPicker, setShowPicker] = useState(true)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleProfileSelect = (imageUrl) => {
        setFormData(prev => ({
            ...prev,
            profile: imageUrl
        }))
        setShowPicker(false)
        setError("")
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const normalizedEmail = formData.email.trim()

        if (!formData.name || !formData.email || !formData.password) {
            toast.error('Please fill in all required fields')
            return
        }

        if (!isValidEmail(normalizedEmail)) {
            toast.error('Please enter a valid email address')
            return
        }

        if (!formData.profile) {
            toast.error('Please select an avatar')
            return
        }

        try {
            setLoading(true)
            setError("")

            await signup({
                ...formData,
                email: normalizedEmail
            })

            toast.success('Signup successful! Please login to continue.')
            navigate('/login')

        } catch (err) {
            setError(err.message || "Signup failed. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div
            className="d-flex justify-content-center align-items-center py-5"
            style={{ background: "linear-gradient(135deg, #E8E2DB 0%, #f8f5f1 100%)", minHeight: "100vh" }}
        >
            <div className="card shadow border-0 p-4 p-md-5" style={{ width: "640px", borderRadius: "24px" }}>
                <h3 className="text-center mb-4 fw-bold" style={{ color: "#1A3263" }}>
                    Sign Up
                </h3>

                <p className="text-center text-muted mb-4" style={{ marginTop: "-8px" }}>
                    Create your account and choose a random avatar.
                </p>

                {error && <div className="alert alert-danger">{error}</div>}

                <form onSubmit={handleSubmit}>

                    {/* Profile */}
                    <div className="mb-3">
                        <div
                            className="border rounded-4 p-3 p-md-4"
                            style={{ backgroundColor: "#f8fafc", borderColor: "#d8e1ea" }}
                        >
                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                                <div>
                                    <label className="form-label fw-semibold mb-1">Profile Picture</label>
                                    <p className="text-muted mb-0" style={{ fontSize: "0.9rem" }}>
                                        Pick a random avatar for your account.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="btn btn-outline-primary"
                                    onClick={() => setShowPicker((prev) => !prev)}
                                >
                                    {showPicker ? 'Hide Avatar Picker' : 'Choose Avatar'}
                                </button>
                            </div>

                            {formData.profile && (
                                <div className="text-center mb-3">
                                    <img
                                        src={formData.profile || DEFAULT_PROFILE_IMAGE}
                                        alt="preview"
                                        className="rounded-circle border border-3 shadow-sm"
                                        style={{ width: "110px", height: "110px", objectFit: "cover", borderColor: "#547792" }}
                                    />
                                    <p className="text-muted mt-2 mb-0" style={{ fontSize: "0.9rem" }}>
                                        Selected avatar preview
                                    </p>
                                </div>
                            )}

                            {showPicker && (
                                <ProfilePicker onSelect={handleProfileSelect} />
                            )}
                        </div>
                    </div>

                    {/* Name */}
                    <div className="mb-3">
                        <label className="form-label">Name *</label>
                        <input
                            type="text"
                            className="form-control"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label className="form-label">Email *</label>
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

                    {/* Password */}
                    <div className="mb-3">
                        <label className="form-label">Password *</label>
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

                    {/* Role */}
                    <div className="mb-3">
                        <label className="form-label">Role *</label>
                        <div className="d-flex gap-3">
                            <div className="form-check">
                                <input
                                    type="radio"
                                    className="form-check-input"
                                    name="role"
                                    value="PROJECT_OWNER"
                                    checked={formData.role === "PROJECT_OWNER"}
                                    onChange={handleInputChange}
                                />
                                <label className="form-check-label">Project Owner</label>
                            </div>

                            <div className="form-check">
                                <input
                                    type="radio"
                                    className="form-check-input"
                                    name="role"
                                    value="ASSIGNEE"
                                    checked={formData.role === "ASSIGNEE"}
                                    onChange={handleInputChange}
                                />
                                <label className="form-check-label">Assignee</label>
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Signing Up..." : "Sign Up"}
                    </button>
                </form>

                <div className="mt-3 text-center">
                    <small>
                        Already have an account?{" "}
                        <a href="/login" onClick={(e) => { e.preventDefault(); navigate('/login') }}>
                            Login
                        </a>
                    </small>
                </div>
            </div>
        </div>
    )
}

export default Signup