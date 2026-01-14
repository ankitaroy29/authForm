import { Link } from "react-router-dom";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48">
    <path
      fill="#FFC107"
      d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8.1 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.9z"
    />
    <path
      fill="#FF3D00"
      d="M6.3 14.7l6.6 4.8C14.6 16.1 18.9 12 24 12c3.1 0 5.9 1.2 8.1 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4c-7.7 0-14.3 4.3-17.7 10.7z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.1 0 9.8-1.9 13.3-5.1l-6.1-5.2C29.1 35.5 26.6 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 39.7 16.3 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.6 20.1H42V20H24v8h11.3c-1.1 3-3.3 5.5-6.1 7.6l.1.1 6.1 5.2C33.1 43.6 44 36 44 24c0-1.3-.1-2.7-.4-3.9z"
    />
  </svg>
);

const SignIn = () => {
  return (
    <div className="page">
      <div className="box">
        <h2>Welcome Back</h2>
        <p className="small">Sign in to continue</p>

        <form className="form">
          <label>Email</label>
          <div className="field">
            <span>✉</span>
            <input placeholder="name@example.com" />
          </div>

          <label>Password</label>
          <div className="field">
            <span>🔒</span>
            <input type="password" />
          </div>

          <button className="btn">Sign In</button>
        </form>

        <div className="line">or</div>

        <button className="google">
          <GoogleIcon />
          Sign in with Google
        </button>

        <p className="bottom">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
