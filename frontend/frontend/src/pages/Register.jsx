import axios from 'axios'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (name === 'confirm' || name === 'password') setError('')
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }

    axios.post("http://localhost:3000/auth/register", {
      username: form.username,
      email: form.email,
      password: form.password
    }, { withCredentials: true })
    .then(response => {
      console.log("Registration successful:", response.data);

      // user details ko localStorage me save karo
      localStorage.setItem("user", JSON.stringify({
        username: form.username,
        email: form.email
      }));

      // Profile page pe redirect
      navigate("/profile");
    })
    .catch(error => {
      console.error("Registration error:", error.response ? error.response.data : error.message);
      setError(error.response?.data?.message || "Something went wrong");
    });
  }

  return (
    <div className="screen">
      <div className="container">
        <div className="card form-card">
          <div className="form-header">
            <h1>Create your account</h1>
            <p className="muted">Join the community in seconds.</p>
          </div>

          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input id="username" name="username" type="text"
                value={form.username} onChange={handleChange} required />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email"
                value={form.email} onChange={handleChange} required />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password"
                value={form.password} onChange={handleChange} required minLength={6} />
            </div>

            <div className="field">
              <label htmlFor="confirm">Confirm password</label>
              <input id="confirm" name="confirm" type="password"
                value={form.confirm} onChange={handleChange} required minLength={6} />
              {error ? <div className="error">{error}</div> : null}
            </div>

            <button type="submit" className="btn-block">Create account</button>
          </form>

          <div className="form-footer">
            <span>Already have an account? </span>
            <Link to="/login">Login</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
