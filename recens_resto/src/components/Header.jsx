import { useNavigate, useLocation } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const navLinks = [
    { path: '/',       icon: 'ti-calendar-event', label: 'Expiry'  },
    { path: '/fridge', icon: 'ti-fridge',          label: 'Fridge'  },
    { path: '/alerts', icon: 'ti-bell',            label: 'Alerts'  },
  ];

  return (
    <>
      <style>{`
        .rh-topbar {
          background: var(--brown-700);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          height: 60px;
          position: sticky;
          top: 0;
          z-index: 100;
          gap: 16px;
        }
        .rh-logo {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          color: var(--beige-50);
          letter-spacing: 0.02em;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
          user-select: none;
        }
        .rh-logo span {
          color: var(--beige-400);
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          margin-left: 6px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .rh-nav {
          display: flex;
          gap: 4px;
          flex: 1;
          justify-content: center;
        }
        .rh-nav-link {
          font-size: 13px;
          color: var(--beige-300);
          text-decoration: none;
          padding: 7px 14px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: background 0.15s, color 0.15s;
          cursor: pointer;
          border: none;
          background: transparent;
          font-family: 'DM Sans', sans-serif;
          white-space: nowrap;
        }
        .rh-nav-link:hover {
          background: rgba(255,255,255,0.10);
          color: var(--beige-50);
        }
        .rh-nav-link.active {
          background: rgba(255,255,255,0.15);
          color: var(--beige-50);
          font-weight: 500;
        }
        .rh-actions {
          display: flex;
          gap: 8px;
          align-items: center;
          flex-shrink: 0;
        }
        .rh-icon-btn {
          width: 36px;
          height: 36px;
          background: rgba(255,255,255,0.10);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          color: var(--beige-200);
          font-size: 18px;
          transition: background 0.15s;
          position: relative;
          flex-shrink: 0;
        }
        .rh-icon-btn:hover {
          background: rgba(255,255,255,0.20);
        }
        .rh-icon-btn.active {
          background: rgba(255,255,255,0.20);
          color: var(--beige-50);
        }
        .rh-notif-dot {
          position: absolute;
          top: 7px;
          right: 7px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #E87B4A;
          border: 1.5px solid var(--brown-700);
        }
        @media (max-width: 640px) {
          .rh-nav { display: none; }
          .rh-topbar { padding: 0 16px; }
        }
      `}</style>

      <header className="rh-topbar">
        <div className="rh-logo" onClick={() => navigate('/')}>
          Recens Resto
        </div>

        <nav className="rh-nav">
          {navLinks.map(({ path, icon, label }) => (
            <button
              key={path}
              className={'rh-nav-link' + (location.pathname === path ? ' active' : '')}
              onClick={() => navigate(path)}
            >
              <i className={`ti ${icon}`} aria-hidden="true"></i>
              {label}
            </button>
          ))}
        </nav>

        <div className="rh-actions">
          <button
            className={'rh-icon-btn' + (location.pathname === '/reports' ? ' active' : '')}
            title="Reports"
            onClick={() => navigate('/reports')}
          >
            <i className="ti ti-chart-bar"></i>
          </button>

          <button
            className={'rh-icon-btn' + (location.pathname === '/settings' ? ' active' : '')}
            title="Settings"
            onClick={() => navigate('/settings')}
          >
            <i className="ti ti-settings"></i>
          </button>

          <button className="rh-icon-btn" title="Notifications" onClick={() => navigate('/alerts')}>
            <i className="ti ti-bell"></i>
            <span className="rh-notif-dot"></span>
          </button>
        </div>
      </header>
    </>
  );
}