import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PhoneHeader from '../components/PhoneHeader';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('demo@routinggenie.app');
  const [password, setPassword] = useState('genie123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        if (!name.trim()) throw new Error('Please enter your name.');
        await signup(name, email, password);
      }
      const dest = location.state?.from?.pathname || '/home';
      navigate(dest, { replace: true });
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PhoneHeader leftIcon="save" />
      <div className="phone__body">
        <div
          style={{
            height: 200,
            backgroundImage:
              'linear-gradient(rgba(19,26,44,0.35), rgba(19,26,44,0.65)), url(https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800&auto=format&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(0.5)',
          }}
        />
        <form onSubmit={handleSubmit} style={{ padding: '20px 22px 24px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--mint-200)',
              fontSize: '1.3rem',
              margin: '0 0 18px',
            }}
          >
            Welcome to Routing Genie!
          </h1>

          {mode === 'signup' && (
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sabal"
                required
              />
            </div>
          )}

          <div className="field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              required
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={4}
            />
          </div>

          {error && <p className="field-error">{error}</p>}

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ marginTop: 6 }}>
            {loading ? 'Please wait…' : mode === 'login' ? 'Login' : 'Sign up'}
          </button>

          {mode === 'login' && (
            <p style={{ textAlign: 'center', marginTop: 12 }}>
              <button type="button" className="btn-ghost" onClick={() => setError('Password reset is not wired up in this demo — try demo@routinggenie.app / genie123.')}>
                Forgot password?
              </button>
            </p>
          )}

          <hr className="divider" style={{ margin: '22px 0' }} />

          <p style={{ textAlign: 'center', color: 'var(--ink-400)', fontSize: '0.85rem' }}>
            {mode === 'login' ? "Don't have an account yet?" : 'Already have an account?'}
            <br />
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setError('');
                setMode(mode === 'login' ? 'signup' : 'login');
              }}
            >
              {mode === 'login' ? 'Sign up now →' : 'Log in →'}
            </button>
          </p>

          <p className="small muted" style={{ textAlign: 'center', marginTop: 10 }}>
            Demo account: demo@routinggenie.app / genie123
          </p>
        </form>
      </div>
    </>
  );
}
