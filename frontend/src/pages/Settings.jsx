import { useNavigate } from 'react-router-dom';
import PhoneHeader from '../components/PhoneHeader';
import BottomNav from '../components/BottomNav';
import { PersonIcon, BellIcon, CompassIcon, CarIcon, ChevronIcon } from '../components/Icons';
import { useAuth } from '../context/AuthContext';

const MENU_ICON = { width: 20, height: 20, style: { color: 'var(--ink-400)' } };

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  const rows = [
    { icon: PersonIcon, label: 'Account settings' },
    { icon: BellIcon, label: 'Notification', to: '/notifications' },
    { icon: CompassIcon, label: 'Preferences' },
    { icon: CarIcon, label: 'Traffic Alert' },
    { icon: () => <span style={{ fontSize: 18 }}>?</span>, label: 'Help and support' },
  ];

  return (
    <>
      <PhoneHeader leftIcon="pin" />
      <div className="phone__body">
        <div className="row gap-12" style={{ padding: '20px' }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'var(--navy-700)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--ink-400)',
            }}
          >
            <PersonIcon width={22} height={22} />
          </div>
          <div>
            <p style={{ margin: 0, fontWeight: 700, fontSize: '1.05rem' }}>{user?.name || 'Guest'}</p>
            <p style={{ margin: 0, color: 'var(--ink-400)', fontSize: '0.85rem' }}>{user?.email}</p>
          </div>
        </div>

        <div className="card" style={{ margin: '0 20px', padding: 0, overflow: 'hidden' }}>
          {rows.map((row, i) => (
            <div key={row.label}>
              <button
                className="row-between"
                style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--ink-100)', padding: '16px', cursor: 'pointer' }}
                onClick={() => row.to && navigate(row.to)}
              >
                <span className="row gap-12">
                  <row.icon {...MENU_ICON} />
                  {row.label}
                </span>
                <ChevronIcon width={16} height={16} style={{ color: 'var(--ink-500)' }} />
              </button>
              {i < rows.length - 1 && <hr className="divider" />}
            </div>
          ))}
        </div>

        <div style={{ padding: '20px', marginTop: 'auto' }}>
          <button className="btn btn-primary" onClick={handleLogout}>
            Log Out
          </button>
        </div>
      </div>
      <BottomNav />
    </>
  );
}
