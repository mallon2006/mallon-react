import { Link } from 'react-router-dom';

function SignUp() {
  return (
    <section className="auth-section">
      <div className="auth-card">
        <h1 className="auth-logo">coffee</h1>
        <h2 className="auth-title">Create your account</h2>
        <p className="auth-subtext">Join us and discover the best coffee.</p>

        <form className="auth-form">
          <label className="auth-label" htmlFor="signup-name">Full name</label>
          <input className="auth-input" type="text" id="signup-name" placeholder="Jane Doe" required />

          <label className="auth-label" htmlFor="signup-email">Email</label>
          <input className="auth-input" type="email" id="signup-email" placeholder="you@example.com" required />

          <label className="auth-label" htmlFor="signup-password">Password</label>
          <input className="auth-input" type="password" id="signup-password" placeholder="••••••••" required />

          <button className="auth-btn" type="submit">Sign Up</button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login" className="auth-link">Log in</Link>
        </p>
        <Link to="/" className="auth-back">← Back to home</Link>
      </div>
    </section>
  )
}

export default SignUp
