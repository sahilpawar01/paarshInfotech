import { useApp } from '../context/AppContext'
import './Login.css'

export default function Login() {
  const { login } = useApp()

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <span className="logo-icon">C</span>
          <h1>ConnectHub</h1>
        </div>
        <p className="login-subtitle">Connect with friends and the world around you</p>
        <form onSubmit={(e) => { e.preventDefault(); login() }}>
          <input type="email" placeholder="Email address" defaultValue="alex@example.com" />
          <input type="password" placeholder="Password" defaultValue="password" />
          <button type="submit" className="login-btn">Log In</button>
        </form>
        <p className="login-footer">Social Networking Site Assignment Demo</p>
      </div>
    </div>
  )
}
