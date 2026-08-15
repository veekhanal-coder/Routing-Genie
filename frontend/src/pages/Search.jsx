import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneHeader from '../components/PhoneHeader';
import BottomNav from '../components/BottomNav';
import { SearchIcon, PinIcon, ChevronIcon } from '../components/Icons';
import * as api from '../data/api';

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState([]);
  const [popular, setPopular] = useState([]);
  const [results, setResults] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api.fetchDestinations().then(({ recent, popular }) => {
      setRecent(recent);
      setPopular(popular);
    });
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults(null);
      return;
    }
    const handle = setTimeout(() => {
      api.searchDestination(query).then(setResults);
    }, 200);
    return () => clearTimeout(handle);
  }, [query]);

  function goToRoute(destinationName) {
    navigate('/route', { state: { destination: destinationName } });
  }

  const list = results !== null ? results : popular;

  return (
    <>
      <PhoneHeader leftIcon="pin" />
      <div className="phone__body">
        <div style={{ padding: '18px 20px 8px' }}>
          <div className="row gap-8" style={{ background: 'var(--navy-800)', border: '1px solid var(--navy-700)', borderRadius: 'var(--radius-sm)', padding: '10px 14px' }}>
            <SearchIcon width={18} height={18} style={{ color: 'var(--ink-400)' }} />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelected(null);
              }}
              placeholder="Enter a destination…."
              style={{ background: 'transparent', border: 'none', color: 'var(--ink-100)', flex: 1, fontSize: '0.95rem', outline: 'none' }}
              aria-label="Enter a destination"
            />
          </div>
        </div>

        {results === null && recent.length > 0 && (
          <div style={{ padding: '10px 20px 4px' }}>
            <p className="small" style={{ color: 'var(--ink-400)', fontWeight: 700, margin: '0 0 8px' }}>
              Recent searches
            </p>
            {recent.map((r) => (
              <button
                key={r}
                className="row gap-12"
                style={{ width: '100%', textAlign: 'left', background: 'var(--navy-800)', border: 'none', borderRadius: 'var(--radius-sm)', color: 'var(--ink-100)', padding: '12px 14px', marginBottom: 8, cursor: 'pointer' }}
                onClick={() => setQuery(r)}
              >
                <SearchIcon width={16} height={16} style={{ color: 'var(--ink-400)' }} />
                {r}
              </button>
            ))}
          </div>
        )}

        <div style={{ padding: '6px 20px 8px' }}>
          <p className="small" style={{ color: 'var(--ink-400)', fontWeight: 700, margin: '4px 0 8px' }}>
            {results !== null ? 'Results' : 'Popular destinations'}
          </p>
          {list.length === 0 && <p className="muted small">No destinations match "{query}".</p>}
          {list.map((d) => (
            <button
              key={d.id}
              className="row-between"
              style={{
                width: '100%',
                textAlign: 'left',
                background: selected === d.id ? 'var(--teal-700)' : 'var(--navy-800)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--ink-100)',
                padding: '12px 14px',
                marginBottom: 8,
                cursor: 'pointer',
              }}
              onClick={() => setSelected(d.id)}
            >
              <span className="row gap-12">
                <PinIcon width={16} height={16} style={{ color: 'var(--ink-400)' }} />
                {d.name}
              </span>
              <ChevronIcon width={16} height={16} style={{ color: 'var(--ink-400)' }} />
            </button>
          ))}
        </div>

        <div style={{ padding: '4px 20px 20px', marginTop: 'auto' }}>
          <button
            className="btn btn-primary"
            disabled={!selected && !query.trim()}
            onClick={() => {
              const name = list.find((d) => d.id === selected)?.name || query.trim();
              goToRoute(name);
            }}
          >
            Search
          </button>
        </div>
      </div>
      <BottomNav />
    </>
  );
}
