import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneHeader from '../components/PhoneHeader';
import BottomNav from '../components/BottomNav';
import { PedestrianIcon, YieldIcon, WarningIcon, CarIcon, RouteIcon } from '../components/Icons';
import * as api from '../data/api';

const ICONS = {
  pedestrian: PedestrianIcon,
  yield: YieldIcon,
  warning: WarningIcon,
  car: CarIcon,
  route: RouteIcon,
};

export default function Notifications() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.fetchNotifications().then((n) => {
      setItems(n);
      setLoading(false);
    });
  }, []);

  return (
    <>
      <PhoneHeader leftIcon="pin" />
      <div className="phone__body">
        <div className="row-between" style={{ padding: '18px 20px 10px' }}>
          <h1 style={{ margin: 0, fontSize: '1.3rem' }}>Notifications</h1>
          {items.length > 0 && (
            <button
              className="pill"
              style={{ border: 'none', cursor: 'pointer' }}
              onClick={() => {
                setItems([]);
                api.clearNotifications().catch(() => {});
              }}
            >
              clear all
            </button>
          )}
        </div>

        <div style={{ padding: '4px 20px 8px', flex: 1 }}>
          {loading && <p className="muted small">Loading…</p>}
          {!loading && items.length === 0 && (
            <p className="muted small" style={{ marginTop: 20 }}>
              You're all caught up - no notifications right now.
            </p>
          )}
          {items.map((n) => {
            const Icon = ICONS[n.icon] || WarningIcon;
            return (
              <div key={n.id} className="card" style={{ marginBottom: 10 }}>
                <div className="row gap-12" style={{ alignItems: 'flex-start' }}>
                  <Icon width={20} height={20} style={{ color: 'var(--ink-400)', marginTop: 2 }} />
                  <div style={{ flex: 1 }}>
                    <div className="row-between">
                      <p style={{ margin: 0, fontWeight: 700 }}>{n.title}</p>
                      <span className="small muted" style={{ flexShrink: 0, marginLeft: 8 }}>
                        {n.time}
                      </span>
                    </div>
                    {n.lines.map((l) => (
                      <p key={l} className="small muted" style={{ margin: '4px 0 0' }}>
                        • {l}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ padding: '4px 20px 20px' }}>
          <button className="btn btn-primary" onClick={() => navigate('/search')}>
            Search
          </button>
        </div>
      </div>
      <BottomNav />
    </>
  );
}
