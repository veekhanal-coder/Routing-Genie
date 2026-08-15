import { useNavigate } from 'react-router-dom';
import { WifiIcon, BatteryIcon, PersonIcon, PinIcon, SaveIcon } from './Icons';

// leftIcon: 'save' | 'pin' | null
export default function PhoneHeader({ leftIcon = 'pin', title = 'Routing Genie' }) {
  const navigate = useNavigate();

  return (
    <>
      <div className="phone__statusbar">
        <span>9:30</span>
        <div className="row gap-8">
          <WifiIcon />
          <BatteryIcon />
        </div>
      </div>
      <div className="phone__header">
        <button
          className="icon-btn"
          aria-label={leftIcon === 'save' ? 'Save' : 'Current location'}
          onClick={() => {}}
        >
          {leftIcon === 'save' ? <SaveIcon /> : <PinIcon />}
        </button>
        <div className="phone__header-title">{title}</div>
        <button
          className="icon-btn"
          aria-label="Account"
          onClick={() => navigate('/settings')}
        >
          <PersonIcon />
        </button>
      </div>
    </>
  );
}
