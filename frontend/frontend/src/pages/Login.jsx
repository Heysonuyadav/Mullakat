import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState("")
  const navigate = useNavigate()

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const response = await axios.post(
        "http://localhost:3000/auth/login",
        form,
        { withCredentials: true }
      )

      console.log("Login successful:", response.data)

      // ✅ backend se jo user data mil raha hai use save karo
      localStorage.setItem("user", JSON.stringify(response.data.user))

      // ✅ Profile page pe redirect
      navigate("/profile")

    } catch (err) {
      console.error("Login error:", err.response ? err.response.data : err.message)
      setError(err.response?.data?.message || "Invalid credentials")
    }
  }

  return (
    <div className="screen">
      <div className="container">
        <div className="card form-card" role="region" aria-label="Login">
          <div className="form-header">
            <h1 style={{ margin: 0 }}>Welcome back</h1>
            <p className="muted">Sign in to continue.</p>
          </div>

          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="input"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="input"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>

            {error && <div className="error" role="alert">{error}</div>}

            <button type="submit" className="btn-block">Sign in</button>
          </form>

          <div className="form-footer">
            <span>Don’t have an account? </span>
            <Link to="/register">Register</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
