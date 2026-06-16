export default function Reports() {
  const months = [
    { label: 'Jan', val: 0 }, { label: 'Feb', val: 0 }, { label: 'Mar', val: 0 },
    { label: 'Apr', val: 0 }, { label: 'May', val: 0 }, { label: 'Jun', val: 1 },
  ];
  const maxVal = Math.max(...months.map(m => m.val), 1);
  const MAX_H = 60;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: 'var(--beige-100)', color: 'var(--brown-900)', minHeight: '100vh' }}>
      <style>{`
        :root {
          --brown-900: #2E1A0E; --brown-800: #4A2C18; --brown-700: #5C3D2E;
          --brown-600: #7A5040; --brown-500: #8B5E3C; --brown-400: #A67C5B; --brown-300: #C49A6C;
          --beige-900: #8B7355; --beige-700: #B8956A; --beige-600: #C9A87A;
          --beige-500: #D4B896; --beige-400: #DFC9AB; --beige-300: #EDD9C0;
          --beige-200: #F3E8D8; --beige-100: #F8F1E7; --beige-50: #FDF9F4;
          --good-text: #3D6634; --good-bg: #EAF4E5;
          --accept-text: #7A5510; --accept-bg: #FDF3DC;
          --danger-text: #9B3A1A; --danger-bg: #FAEAE2;
          --danger-active: #C0622A;
        }
        .rp-topbar { background: var(--brown-700); display: flex; align-items: center; justify-content: space-between; padding: 0 24px; height: 60px; position: sticky; top: 0; z-index: 100; }
        .rp-topbar-left { display: flex; align-items: center; gap: 14px; }
        .rp-topbar-back { width: 36px; height: 36px; background: rgba(255,255,255,0.10); border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; border: none; color: var(--beige-200); font-size: 18px; text-decoration: none; transition: background 0.15s; }
        .rp-topbar-back:hover { background: rgba(255,255,255,0.20); }
        .rp-topbar-logo { font-family: 'Playfair Display', serif; font-size: 20px; color: var(--beige-50); letter-spacing: 0.02em; }
        .rp-topbar-nav { display: flex; gap: 6px; }
        .rp-topbar-nav a { font-size: 13px; color: var(--beige-300); text-decoration: none; padding: 6px 14px; border-radius: 20px; transition: background 0.15s, color 0.15s; }
        .rp-topbar-nav a:hover, .rp-topbar-nav a.active { background: rgba(255,255,255,0.13); color: var(--beige-50); }
        .rp-page { max-width: 860px; margin: 0 auto; padding: 32px 20px 60px; }
        .rp-page-header { margin-bottom: 24px; }
        .rp-page-header h1 { font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 500; color: var(--brown-800); margin-bottom: 2px; }
        .rp-page-header p { font-size: 14px; color: var(--brown-400); }
        .rp-stat-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 22px; }
        .rp-stat { border-radius: 14px; padding: 16px 12px 12px; border: 1px solid var(--beige-300); text-align: center; }
        .rp-stat i { font-size: 24px; margin-bottom: 8px; display: block; }
        .rp-stat-num { font-size: 26px; font-weight: 600; color: var(--brown-800); display: block; margin-bottom: 2px; }
        .rp-stat-label { font-size: 12px; color: var(--brown-400); }
        .rp-rstat-temp { background: var(--good-bg); }
        .rp-rstat-temp i { color: var(--good-text); }
        .rp-rstat-saved { background: var(--good-bg); }
        .rp-rstat-saved i { color: var(--good-text); }
        .rp-rstat-range { background: var(--accept-bg); }
        .rp-rstat-range i { color: var(--accept-text); }
        .rp-rstat-range .rp-stat-num { color: var(--accept-text); }
        .rp-card { background: var(--beige-50); border: 1px solid var(--beige-300); border-radius: 16px; padding: 18px; margin-bottom: 16px; }
        .rp-card-header { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; flex-wrap: wrap; }
        .rp-card-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
        .rp-icon-temp { background: var(--good-bg); color: var(--good-text); }
        .rp-icon-waste { background: var(--good-bg); color: var(--good-text); }
        .rp-icon-intel { background: #EEE8FF; color: #6B4EBB; }
        .rp-card-title { font-size: 16px; font-weight: 600; color: var(--brown-800); }
        .rp-card-sub { font-size: 12px; color: var(--brown-400); }
        .rp-card-nav { margin-left: auto; display: flex; align-items: center; gap: 6px; }
        .rp-nav-btn { background: var(--beige-200); border: 1px solid var(--beige-300); border-radius: 8px; padding: 5px 10px; cursor: pointer; color: var(--brown-500); display: flex; align-items: center; gap: 4px; font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 500; }
        .rp-nav-btn i { font-size: 14px; }
        .rp-alert-badge { display: inline-flex; align-items: center; gap: 5px; background: var(--accept-bg); color: var(--accept-text); border-radius: 8px; padding: 5px 10px; font-size: 12px; font-weight: 500; margin-bottom: 10px; }
        .rp-in-range-label { font-size: 12px; color: var(--brown-400); text-align: right; margin-bottom: 6px; }
        .rp-temp-chart-wrap { position: relative; height: 100px; margin-bottom: 8px; }
        .rp-temp-chart-line { position: absolute; top: 30px; left: 0; right: 0; height: 2px; background: var(--danger-active); border-radius: 2px; }
        .rp-temp-chart-fill { position: absolute; top: 32px; left: 0; right: 0; bottom: 0; background: linear-gradient(to bottom, rgba(192,98,42,0.12), rgba(192,98,42,0.02)); border-radius: 0 0 8px 8px; }
        .rp-temp-chart-dot { position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 10px; height: 10px; border-radius: 50%; background: var(--danger-active); border: 2px solid var(--beige-50); }
        .rp-chart-axis { display: flex; justify-content: space-between; font-size: 11px; color: var(--brown-400); margin-bottom: 10px; }
        .rp-minmax-row { display: flex; justify-content: center; gap: 10px; margin-bottom: 12px; }
        .rp-minmax-pill { background: var(--beige-200); border-radius: 20px; padding: 4px 14px; font-size: 12px; color: var(--brown-600); }
        .rp-minmax-pill span { font-weight: 600; color: var(--brown-800); }
        .rp-show-daily-btn { display: flex; margin: 0 auto; background: var(--beige-200); border: 1px solid var(--beige-300); border-radius: 20px; padding: 7px 18px; font-size: 13px; color: var(--brown-600); cursor: pointer; font-family: 'DM Sans', sans-serif; align-items: center; gap: 6px; }
        .rp-show-daily-btn:hover { background: var(--beige-300); }
        .rp-waste-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 18px; }
        .rp-waste-stat { border-radius: 12px; padding: 12px 10px; text-align: center; }
        .rp-waste-stat i { font-size: 20px; display: block; margin-bottom: 4px; }
        .rp-waste-stat-num { font-size: 22px; font-weight: 600; }
        .rp-waste-stat-label { font-size: 11px; }
        .rp-ws-spoiled { background: var(--danger-bg); }
        .rp-ws-spoiled i, .rp-ws-spoiled .rp-waste-stat-num, .rp-ws-spoiled .rp-waste-stat-label { color: var(--danger-text); }
        .rp-ws-leftout { background: var(--good-bg); }
        .rp-ws-leftout i, .rp-ws-leftout .rp-waste-stat-num, .rp-ws-leftout .rp-waste-stat-label { color: var(--good-text); }
        .rp-ws-total { background: var(--good-bg); }
        .rp-ws-total i, .rp-ws-total .rp-waste-stat-num, .rp-ws-total .rp-waste-stat-label { color: var(--good-text); }
        .rp-bar-chart { display: flex; align-items: flex-end; justify-content: space-around; height: 80px; margin-bottom: 6px; padding: 0 10px; }
        .rp-bar-col { display: flex; flex-direction: column; align-items: center; gap: 4px; flex: 1; }
        .rp-bar-val { font-size: 11px; color: var(--brown-500); font-weight: 600; }
        .rp-bar { width: 28px; border-radius: 4px 4px 0 0; transition: height 0.3s; }
        .rp-bar-empty { background: var(--beige-300); height: 4px; }
        .rp-bar-active { background: var(--danger-active); }
        .rp-bar-month { font-size: 11px; color: var(--brown-400); }
        .rp-bar-axis { border-top: 1px solid var(--beige-300); margin-bottom: 10px; }
        .rp-best-worst { display: flex; gap: 14px; font-size: 12px; flex-wrap: wrap; }
        .rp-best-worst span { display: flex; align-items: center; gap: 5px; color: var(--brown-500); }
        .rp-best-worst i { font-size: 14px; }
        .rp-empty-state { text-align: center; padding: 32px 16px; color: var(--brown-400); font-size: 14px; }
        .rp-empty-state i { font-size: 36px; display: block; margin-bottom: 10px; opacity: 0.3; }
        @media (max-width: 600px) {
          .rp-topbar-nav { display: none; }
          .rp-page { padding: 20px 14px 48px; }
          .rp-page-header h1 { font-size: 24px; }
          .rp-card-nav { margin-left: 0; width: 100%; justify-content: flex-start; }
        }
      `}</style>

      <header className="rp-topbar">
        <div className="rp-topbar-left">
          <a href="/alerts" className="rp-topbar-back" title="Back"><i className="ti ti-arrow-left"></i></a>
          <span className="rp-topbar-logo">FreshKeep</span>
        </div>
        <nav className="rp-topbar-nav">
          <a href="/"><i className="ti ti-calendar-event"></i> Expiry</a>
          <a href="/fridge"><i className="ti ti-fridge"></i> Fridge</a>
          <a href="/alerts"><i className="ti ti-bell"></i> Alerts</a>
          <a href="#"><i className="ti ti-tools-kitchen-2"></i> Recipes</a>
          <a href="#"><i className="ti ti-settings"></i> Settings</a>
        </nav>
        <span style={{ width: '36px' }}></span>
      </header>

      <main className="rp-page">
        <div className="rp-page-header">
          <h1>Reports</h1>
          <p>Insights &amp; Analytics</p>
        </div>

        <div className="rp-stat-row">
          <div className="rp-stat rp-rstat-temp">
            <i className="ti ti-temperature"></i>
            <span className="rp-stat-num">8.9°C</span>
            <span className="rp-stat-label">Avg Temp</span>
          </div>
          <div className="rp-stat rp-rstat-saved">
            <i className="ti ti-leaf"></i>
            <span className="rp-stat-num">0</span>
            <span className="rp-stat-label">Items Saved</span>
          </div>
          <div className="rp-stat rp-rstat-range">
            <i className="ti ti-rosette-discount-check"></i>
            <span className="rp-stat-num" style={{ color: 'var(--accept-text)' }}>0%</span>
            <span className="rp-stat-label">In Range</span>
          </div>
        </div>

        <div className="rp-card">
          <div className="rp-card-header">
            <div className="rp-card-icon rp-icon-temp"><i className="ti ti-temperature"></i></div>
            <div>
              <p className="rp-card-title">Fridge Temperature</p>
              <p className="rp-card-sub">Hourly — 11 Jun 2026</p>
            </div>
            <div className="rp-card-nav">
              <button className="rp-nav-btn"><i className="ti ti-chevron-left"></i></button>
              <button className="rp-nav-btn"><i className="ti ti-calendar"></i> Today</button>
              <button className="rp-nav-btn"><i className="ti ti-chevron-right"></i></button>
            </div>
          </div>

          <div className="rp-alert-badge"><i className="ti ti-alert-triangle" style={{ fontSize: '14px' }}></i> Avg 8.9°C — out of range</div>
          <div className="rp-in-range-label">0% in range</div>

          <div className="rp-temp-chart-wrap">
            <div className="rp-temp-chart-line"></div>
            <div className="rp-temp-chart-fill"></div>
            <div className="rp-temp-chart-dot"></div>
          </div>
          <div className="rp-chart-axis"><span>08:00</span><span>09:00</span></div>
          <div className="rp-minmax-row">
            <div className="rp-minmax-pill">Min <span>5.0°C</span></div>
            <div className="rp-minmax-pill">Max <span>13.0°C</span></div>
          </div>
          <button className="rp-show-daily-btn"><i className="ti ti-layout-columns"></i> Show daily view</button>
        </div>

        <div className="rp-card">
          <div className="rp-card-header">
            <div className="rp-card-icon rp-icon-waste"><i className="ti ti-leaf"></i></div>
            <div>
              <p className="rp-card-title">Waste Reduced</p>
              <p className="rp-card-sub">Spoiled &amp; left-out items per month</p>
            </div>
            <div className="rp-card-nav">
              <button className="rp-nav-btn"><i className="ti ti-chevron-left"></i></button>
              <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--brown-700)', padding: '0 6px' }}>June 2026</span>
              <button className="rp-nav-btn"><i className="ti ti-chevron-right"></i></button>
            </div>
          </div>

          <div className="rp-waste-stats">
            <div className="rp-waste-stat rp-ws-spoiled">
              <i className="ti ti-circle-x"></i>
              <span className="rp-waste-stat-num">1</span>
              <span className="rp-waste-stat-label">Spoiled</span>
              <div style={{ fontSize: '11px', color: 'var(--danger-text)', marginTop: '2px' }}>+1 ▲</div>
            </div>
            <div className="rp-waste-stat rp-ws-leftout">
              <i className="ti ti-door-exit"></i>
              <span className="rp-waste-stat-num">0</span>
              <span className="rp-waste-stat-label">Left Out</span>
            </div>
            <div className="rp-waste-stat rp-ws-total">
              <i className="ti ti-archive"></i>
              <span className="rp-waste-stat-num">10</span>
              <span className="rp-waste-stat-label">Total Items</span>
            </div>
          </div>

          <div className="rp-bar-chart">
            {months.map((m, i) => {
              const h = m.val > 0 ? Math.max(Math.round((m.val / maxVal) * MAX_H), 8) : 4;
              const active = m.val > 0;
              return (
                <div className="rp-bar-col" key={i}>
                  <span className="rp-bar-val">{m.val}</span>
                  <div className={'rp-bar ' + (active ? 'rp-bar-active' : 'rp-bar-empty')} style={{ height: h + 'px' }}></div>
                  <span className="rp-bar-month">{m.label}</span>
                </div>
              );
            })}
          </div>
          <div className="rp-bar-axis"></div>
          <div className="rp-best-worst">
            <span><i className="ti ti-trophy" style={{ color: 'var(--accept-text)' }}></i> Best: May 2026</span>
            <span><i className="ti ti-alert-triangle" style={{ color: 'var(--danger-text)' }}></i> Worst: June 2026</span>
          </div>
        </div>

        <div className="rp-card">
          <div className="rp-card-header">
            <div className="rp-card-icon rp-icon-intel"><i className="ti ti-brain"></i></div>
            <div>
              <p className="rp-card-title">Food Intelligence</p>
              <p className="rp-card-sub">Personalised insights from your fridge</p>
            </div>
          </div>
          <div className="rp-empty-state"><i className="ti ti-bulb"></i>No data for this period.</div>
        </div>
      </main>
    </div>
  );
}