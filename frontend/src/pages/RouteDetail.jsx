import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import PhoneHeader from '../components/PhoneHeader';
import BottomNav from '../components/BottomNav';
import TrafficMap from '../components/TrafficMap';
import { DownArrowIcon, CarIcon, SkipIcon, TargetIcon } from '../components/Icons';
import * as api from '../data/api';

export default function RouteDetail() {
  const navigate = useNavigate();
  const location = useLocation();
  const destinationName = location.state?.destination || 'Central World';

  const [index, setIndex] = useState(0);
  const [route, setRoute] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    let alive = true;
    api.fetchRoute(index, destinationName).then((r) => alive && setRoute(r));
    return () => {
      alive = false;
    };
  }, [index, destinationName]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  function showAnother() {
    setIndex((i) => i + 1);
    setToast('Showing another route…');
  }

  function skip() {
    setToast('Route skipped.');
    if (route?.id) {
      api.skipRoute(route.id).catch(() => {});
    }
    setTimeout(() => navigate('/search'), 700);
  }

  return (
    <>
      <PhoneHeader leftIcon="pin" />
      <div className="phone__body">
        <div style={{ padding: '18px 20px 6px' }}>
          <div className="row gap-16">
            <div
              style={{
                width: 34,
                height: 60,
                borderRadius: 'var(--radius-sm)',
                background: 'var(--teal-600)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--navy-950)',
                flexShrink: 0,
              }}
            >
              <DownArrowIcon width={18} height={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="row-between">
                <p style={{ margin: 0, fontWeight: 700 }}>{route?.from.name || '—'}</p>
                <span className="pill">{route ? `${route.etaMinutes} mins` : '—'}</span>
              </div>
              <p className="small muted" style={{ margin: '2px 0 10px' }}>
                • {route?.from.detail}
              </p>
              <p style={{ margin: 0, fontWeight: 700 }}>{destinationName}</p>
              <p className="small muted" style={{ margin: '2px 0 0' }}>
                • {route?.to.detail}
              </p>
            </div>
          </div>
        </div>

        <TrafficMap />

        <button
          className="row-between"
          style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--ink-100)', padding: '16px 20px', cursor: 'pointer' }}
          onClick={showAnother}
        >
          <span className="row gap-12">
            <span className="badge-icon">
              <CarIcon width={20} height={20} />
            </span>
            Show another route
          </span>
          <span style={{ color: 'var(--mint-300)' }}>›</span>
        </button>
        <hr className="divider" style={{ margin: '0 20px' }} />

        <button
          className="row-between"
          style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--ink-100)', padding: '16px 20px', cursor: 'pointer' }}
          onClick={skip}
        >
          <span className="row gap-12">
            <span className="badge-icon">
              <SkipIcon width={20} height={20} />
            </span>
            Skip this route
          </span>
          <span style={{ color: 'var(--coral-500)', fontWeight: 700 }}>✕</span>
        </button>
        <hr className="divider" style={{ margin: '0 20px' }} />

        <div className="row gap-12" style={{ padding: '16px 20px' }}>
          <span className="badge-icon">
            <TargetIcon width={20} height={20} />
          </span>
          <div>
            <p style={{ margin: 0 }}>Traffic Countdown</p>
            <p style={{ margin: 0, fontWeight: 700 }}>{route?.trafficCountdownMinutes ?? '—'} MIN</p>
          </div>
        </div>

        <div style={{ padding: '8px 20px 20px', marginTop: 'auto' }}>
          <button className="btn btn-primary" onClick={() => navigate('/search')}>
            Search
          </button>
        </div>
      </div>
      {toast && <div className="toast">{toast}</div>}
      <BottomNav />
    </>
  );
}
