import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneHeader from '../components/PhoneHeader';
import BottomNav from '../components/BottomNav';
import TrafficMap from '../components/TrafficMap';
import { WarningIcon, CarIcon, ChevronIcon } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import * as api from '../data/api';

const ICONS = { warning: WarningIcon, car: CarIcon };

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good Morning';
  if (h < 18) return 'Good Afternoon';
  return 'Good Evening';
}

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    api.fetchHome().then((d) => alive && setData(d));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <PhoneHeader leftIcon="pin" />
      <div className="phone__body">
        <div style={{ padding: '18px 20px 4px' }}>
          <h1 style={{ fontSize: '1.4rem', margin: '0 0 8px' }}>
            {greeting()}, {user?.name || 'there'}!
          </h1>
          <p className="muted" style={{ margin: 0 }}>
            You are near <strong style={{ color: 'var(--ink-100)' }}>{data?.nearestArea || '…'}</strong>.
          </p>
        </div>

        <button
          className="row-between"
          style={{
            background: 'var(--navy-800)',
            border: 'none',
            color: 'var(--ink-100)',
            padding: '14px 20px',
            margin: '14px 0 0',
            fontWeight: 700,
            cursor: 'pointer',
          }}
          onClick={() => navigate('/route')}
        >
          Suggested routes <ChevronIcon width={18} height={18} />
        </button>

        <TrafficMap />

        <div style={{ padding: '16px 20px 8px' }}>
          {(data?.alerts || []).map((alert, i) => {
            const Icon = ICONS[alert.icon] || WarningIcon;
            return (
              <div key={alert.id}>
                <div className="row gap-12" style={{ padding: '10px 0' }}>
                  <div className="badge-icon">
                    <Icon width={20} height={20} />
                  </div>
                  <div>
                    <p style={{ margin: '0 0 4px', fontWeight: 700 }}>{alert.title}</p>
                    {alert.lines.map((l) => (
                      <p key={l} className="small muted" style={{ margin: 0 }}>
                        {l}
                      </p>
                    ))}
                  </div>
                </div>
                {i < data.alerts.length - 1 && <hr className="divider" />}
              </div>
            );
          })}
        </div>

        <div style={{ padding: '4px 20px 20px', marginTop: 'auto' }}>
          <button className="btn btn-primary" onClick={() => navigate('/route')}>
            Start Navigation
          </button>
        </div>
      </div>
      <BottomNav />
    </>
  );
}
