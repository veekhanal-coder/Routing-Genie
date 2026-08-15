export default function PhoneFrame({ children }) {
  return (
    <div className="app-shell">
      <div className="app-shell__brand">
        <div className="app-shell__brand-mark">RG</div>
        <div className="app-shell__brand-name">
          Routing <span>Genie</span>
        </div>
      </div>
      <p className="app-shell__caption">
        Live Bangkok traffic routing - a working demo of the mockups, running entirely in your browser.
      </p>
      <div className="phone">{children}</div>
    </div>
  );
}
