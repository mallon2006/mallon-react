import { Link } from 'react-router-dom';

function Login() {
  return (
    <section className="auth-section">
      <div className="auth-card">
        <h1 className="auth-logo">coffee</h1>
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-subtext">Log in to order your next cup.</p>

        <form className="auth-form">
          <label className="auth-label" htmlFor="login-email">Email</label>
          <input className="auth-input" type="email" id="login-email" placeholder="you@example.com" required />

          <label className="auth-label" htmlFor="login-password">Password</label>
          <input className="auth-input" type="password" id="login-password" placeholder="••••••••" required />

          <button className="auth-btn" type="submit">Log In</button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
        </p>
        <Link to="/" className="auth-back">← Back to home</Link>
      </div>
    </section>
  )
}

export default Login
