import { useState } from 'react';
import Header from '../components/Header';

const ALERTS = [
  { type: 'spoiled', icon: 'ti-alert-triangle', title: 'Beef — Spoiled', desc: 'This item has spoiled. Remove it from the fridge immediately.', time: '11 Jun · 23:11' },
  { type: 'danger',  icon: 'ti-clock', title: 'Milk — Expiring Soon', desc: '1.8 days left. Use it soon before it spoils.', time: '11 Jun · 23:11' },
  { type: 'danger',  icon: 'ti-clock', title: 'Yogurt — Expiring Soon', desc: '0.9 days left. Use it today or discard.', time: '11 Jun · 23:11' },
  { type: 'danger',  icon: 'ti-clock', title: 'Chicken — Expiring Soon', desc: '1.2 days left. Cook or freeze as soon as possible.', time: '11 Jun · 22:45' },
  { type: 'good',    icon: 'ti-circle-check', title: 'Carrot — Good', desc: '9 days remaining. No action needed.', time: '11 Jun · 21:00' },
  { type: 'good',    icon: 'ti-circle-check', title: 'Cheese — Good', desc: '14 days remaining. Stored correctly.', time: '11 Jun · 21:00' },
  { type: 'good',    icon: 'ti-circle-check', title: 'Apple — Good', desc: '20 days remaining. Freshness confirmed.', time: '11 Jun · 21:00' },
  { type: 'good',    icon: 'ti-circle-check', title: 'Orange — Good', desc: '13 days remaining. No action needed.', time: '11 Jun · 21:00' },
];

const INITIAL_MISSING = [
  { name: 'Milk',    desc: 'Milk has been out of the fridge for 1h 25m.',    time: '1h 25m' },
  { name: 'Tomato',  desc: 'Tomato has been out of the fridge for 1h 25m.',  time: '1h 25m' },
  { name: 'Spinach', desc: 'Spinach has been out of the fridge for 45m.',    time: '45m'    },
  { name: 'Chicken', desc: 'Chicken has been out of the fridge for 2h 10m.', time: '2h 10m' },
];

const ICON_CLASS = { danger: 'al-icon-danger', spoiled: 'al-icon-spoiled', good: 'al-icon-good', accept: 'al-icon-accept' };
const TYPE_LABEL = { all: 'All', good: 'Good', accept: 'Acceptable', danger: 'Danger', spoiled: 'Spoiled' };

export default function Alerts() {
  const [tab, setTab] = useState('status');
  const [filter, setFilter] = useState('all');
  const [missing, setMissing] = useState(INITIAL_MISSING);

  const counts = { good: 0, accept: 0, danger: 0, spoiled: 0 };
  ALERTS.forEach(a => { if (counts[a.type] !== undefined) counts[a.type]++; });

  const filteredAlerts = filter === 'all' ? ALERTS : ALERTS.filter(a => a.type === filter);
  const heading = filter === 'all' ? `All alerts (${filteredAlerts.length})` : `${TYPE_LABEL[filter]} alerts (${filteredAlerts.length})`;

  function dismissMissing(idx) {
    setMissing(prev => prev.filter((_, i) => i !== idx));
  }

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
          --spoiled-text: #5C3D2E; --spoiled-bg: #EDE0D4;
          --fridge-inner: #5C3D2E;
        }
        .al-page { max-width: 860px; margin: 0 auto; padding: 32px 20px 60px; }
        .al-page-header { margin-bottom: 22px; }
        .al-page-header h1 { font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 500; color: var(--brown-800); margin-bottom: 2px; }
        .al-page-header p { font-size: 14px; color: var(--brown-400); }
        .al-fridge-status-card { background: var(--brown-700); border-radius: 18px; padding: 20px; margin-bottom: 22px; display: flex; align-items: center; gap: 20px; }
        .al-fridge-illustration { width: 72px; height: 90px; flex-shrink: 0; background: var(--fridge-inner); border-radius: 10px; border: 2px solid var(--brown-500); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 8px; }
        .al-fridge-illustration i { font-size: 22px; color: var(--beige-300); }
        .al-fridge-shelf { width: 100%; height: 3px; background: var(--brown-500); border-radius: 2px; }
        .al-fridge-handle { width: 18px; height: 4px; background: var(--beige-500); border-radius: 2px; margin-top: 4px; }
        .al-fridge-info { flex: 1; }
        .al-fridge-label { font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--beige-400); margin-bottom: 12px; }
        .al-fridge-metrics { display: flex; gap: 12px; margin-bottom: 12px; }
        .al-fridge-metric { background: rgba(255,255,255,0.10); border-radius: 10px; padding: 10px 16px; flex: 1; }
        .al-fridge-metric-label { font-size: 11px; color: var(--beige-400); display: flex; align-items: center; gap: 4px; margin-bottom: 4px; }
        .al-fridge-metric-label i { font-size: 13px; }
        .al-fridge-metric-val { font-size: 22px; font-weight: 600; color: var(--beige-50); }
        .al-fridge-online { display: inline-flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.10); border-radius: 20px; padding: 5px 12px; font-size: 12px; color: var(--beige-200); }
        .al-online-dot { width: 7px; height: 7px; border-radius: 50%; background: #6EC97A; }
        .al-tabs-row { background: var(--beige-50); border: 1px solid var(--beige-300); border-radius: 14px; padding: 6px; display: flex; gap: 4px; margin-bottom: 18px; }
        .al-tab { flex: 1; padding: 9px 10px; border-radius: 10px; border: none; font-size: 13px; font-weight: 500; cursor: pointer; background: transparent; color: var(--brown-500); font-family: 'DM Sans', sans-serif; display: flex; align-items: center; justify-content: center; gap: 6px; transition: background 0.15s, color 0.15s; white-space: nowrap; }
        .al-tab:hover { background: var(--beige-200); }
        .al-tab.active { background: var(--brown-700); color: var(--beige-50); }
        .al-tab.active-orange { background: var(--danger-active); color: #fff; }
        .al-tab-badge { font-size: 11px; font-weight: 700; padding: 1px 6px; border-radius: 10px; background: var(--danger-active); color: #fff; }
        .al-tab.active .al-tab-badge, .al-tab.active-orange .al-tab-badge { background: rgba(255,255,255,0.25); }
        .al-tab-warn-badge { font-size: 11px; font-weight: 700; padding: 1px 6px; border-radius: 10px; background: var(--accept-bg); color: var(--accept-text); }
        .al-stat-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 18px; }
        .al-stat-box { border-radius: 12px; padding: 14px 10px 10px; text-align: center; cursor: pointer; border: 2px solid transparent; transition: border-color 0.15s, transform 0.1s; }
        .al-stat-box:hover { transform: translateY(-1px); }
        .al-stat-box.active-filter { border-color: var(--brown-600); }
        .al-stat-num { font-size: 26px; font-weight: 600; display: block; margin-bottom: 3px; line-height: 1; }
        .al-stat-label { font-size: 12px; font-weight: 500; }
        .al-stat-good { background: var(--good-bg); }
        .al-stat-good .al-stat-num, .al-stat-good .al-stat-label { color: var(--good-text); }
        .al-stat-accept { background: var(--accept-bg); }
        .al-stat-accept .al-stat-num, .al-stat-accept .al-stat-label { color: var(--accept-text); }
        .al-stat-danger { background: var(--danger-bg); }
        .al-stat-danger .al-stat-num, .al-stat-danger .al-stat-label { color: var(--danger-text); }
        .al-stat-danger.active-filter { background: var(--danger-active); }
        .al-stat-danger.active-filter .al-stat-num, .al-stat-danger.active-filter .al-stat-label { color: #fff; }
        .al-stat-spoiled { background: var(--spoiled-bg); }
        .al-stat-spoiled .al-stat-num, .al-stat-spoiled .al-stat-label { color: var(--spoiled-text); }
        .al-filter-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
        .al-pill { padding: 7px 18px; border-radius: 20px; border: 1px solid var(--beige-300); background: var(--beige-50); font-size: 13px; font-weight: 500; color: var(--brown-600); cursor: pointer; font-family: 'DM Sans', sans-serif; transition: background 0.15s, color 0.15s, border-color 0.15s; }
        .al-pill:hover { background: var(--beige-200); }
        .al-pill.active { background: var(--brown-700); color: var(--beige-50); border-color: var(--brown-700); }
        .al-pill.active-danger { background: var(--danger-active); color: #fff; border-color: var(--danger-active); }
        .al-alerts-heading { font-size: 13px; font-weight: 600; color: var(--brown-500); margin-bottom: 12px; }
        .al-alerts-list { display: flex; flex-direction: column; gap: 10px; }
        .al-alert-card { background: var(--beige-50); border-radius: 12px; border-left: 4px solid transparent; border-top: 1px solid var(--beige-300); border-right: 1px solid var(--beige-300); border-bottom: 1px solid var(--beige-300); padding: 14px 16px; display: flex; gap: 14px; align-items: flex-start; transition: box-shadow 0.15s; }
        .al-alert-card:hover { box-shadow: 0 2px 12px rgba(92,61,46,0.08); }
        .al-alert-card.danger { border-left-color: var(--danger-active); }
        .al-alert-card.spoiled { border-left-color: var(--brown-500); }
        .al-alert-card.good { border-left-color: #5A7A4A; }
        .al-alert-card.accept { border-left-color: #B8860B; }
        .al-alert-icon-wrap { width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 18px; }
        .al-icon-danger { background: var(--danger-bg); color: var(--danger-active); }
        .al-icon-spoiled { background: var(--spoiled-bg); color: var(--brown-600); }
        .al-icon-good { background: var(--good-bg); color: var(--good-text); }
        .al-icon-accept { background: var(--accept-bg); color: var(--accept-text); }
        .al-alert-body { flex: 1; }
        .al-alert-title { font-size: 15px; font-weight: 600; color: var(--brown-800); margin-bottom: 3px; }
        .al-alert-title.danger { color: var(--danger-text); }
        .al-alert-title.spoiled { color: var(--brown-700); }
        .al-alert-desc { font-size: 13px; color: var(--brown-500); line-height: 1.5; margin-bottom: 5px; }
        .al-alert-time { font-size: 11px; color: var(--beige-700); }
        .al-awaiting-label { font-size: 13px; font-weight: 600; color: var(--brown-500); margin-bottom: 12px; }
        .al-missing-list { display: flex; flex-direction: column; gap: 12px; }
        .al-missing-card { background: var(--beige-50); border: 1px solid var(--beige-300); border-radius: 14px; padding: 16px; transition: opacity 0.3s, transform 0.3s; }
        .al-missing-card-top { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 14px; }
        .al-missing-icon { width: 42px; height: 42px; border-radius: 12px; background: var(--accept-bg); display: flex; align-items: center; justify-content: center; font-size: 20px; color: var(--accept-text); flex-shrink: 0; }
        .al-missing-info { flex: 1; }
        .al-missing-name-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 5px; }
        .al-missing-name { font-size: 16px; font-weight: 600; color: var(--brown-800); text-transform: capitalize; }
        .al-missing-badges { display: flex; gap: 6px; }
        .al-badge-critical { background: var(--danger-bg); color: var(--danger-text); font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 20px; }
        .al-badge-time { background: var(--accept-bg); color: var(--accept-text); font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 20px; display: flex; align-items: center; gap: 4px; }
        .al-missing-desc { font-size: 13px; color: var(--brown-500); margin-bottom: 3px; }
        .al-missing-question { font-size: 12px; color: var(--brown-400); font-style: italic; }
        .al-missing-action-row { border-top: 1px solid var(--beige-200); padding-top: 12px; margin-bottom: 12px; }
        .al-action-option { display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; background: var(--beige-100); border: 1px solid var(--beige-300); border-radius: 10px; cursor: pointer; transition: background 0.15s; }
        .al-action-option:hover { background: var(--beige-200); }
        .al-action-option-left { display: flex; align-items: center; gap: 10px; }
        .al-action-option-left i { font-size: 18px; color: var(--brown-500); }
        .al-action-option-title { font-size: 14px; font-weight: 600; color: var(--brown-700); }
        .al-action-option-sub { font-size: 12px; color: var(--brown-400); }
        .al-action-option i.ti-chevron-right { font-size: 16px; color: var(--beige-700); }
        .al-missing-btns { display: flex; gap: 10px; }
        .al-btn-returned { flex: 1; padding: 10px; border-radius: 9px; border: 1px solid var(--beige-400); background: transparent; color: var(--brown-600); font-size: 13px; font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif; display: flex; align-items: center; justify-content: center; gap: 6px; transition: background 0.15s; }
        .al-btn-returned:hover { background: var(--beige-200); }
        .al-btn-finished { flex: 1; padding: 10px; border-radius: 9px; border: 1px solid var(--danger-bg); background: var(--danger-bg); color: var(--danger-text); font-size: 13px; font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif; display: flex; align-items: center; justify-content: center; gap: 6px; transition: background 0.15s; }
        .al-btn-finished:hover { background: #f7d9cf; }
        .al-empty-state { text-align: center; padding: 32px 16px; color: var(--brown-400); font-size: 14px; }
        .al-empty-state i { font-size: 36px; display: block; margin-bottom: 10px; opacity: 0.3; }
        @media (max-width: 640px) {
          .al-page { padding: 20px 14px 48px; }
          .al-page-header h1 { font-size: 24px; }
          .al-stat-row { grid-template-columns: repeat(2, 1fr); }
          .al-fridge-status-card { flex-direction: column; align-items: flex-start; }
          .al-fridge-illustration { display: none; }
        }
      `}</style>

      <Header />

      <main className="al-page">
        <div className="al-page-header">
          <h1>Alerts</h1>
          <p>{ALERTS.length} active alerts</p>
        </div>

        <div className="al-fridge-status-card">
          <div className="al-fridge-illustration">
            <i className="ti ti-snowflake"></i>
            <div className="al-fridge-shelf"></div>
            <div className="al-fridge-shelf"></div>
            <div className="al-fridge-handle"></div>
          </div>
          <div className="al-fridge-info">
            <p className="al-fridge-label">Fridge Status</p>
            <div className="al-fridge-metrics">
              <div className="al-fridge-metric">
                <div className="al-fridge-metric-label"><i className="ti ti-temperature"></i> Temp</div>
                <div className="al-fridge-metric-val">4°C</div>
              </div>
              <div className="al-fridge-metric">
                <div className="al-fridge-metric-label"><i className="ti ti-droplet"></i> Humidity</div>
                <div className="al-fridge-metric-val">72%</div>
              </div>
            </div>
            <span className="al-fridge-online"><span className="al-online-dot"></span> Online · Normal range</span>
          </div>
        </div>

        <div className="al-tabs-row">
          <button className={'al-tab' + (tab === 'status' ? ' active' : '')} onClick={() => setTab('status')}>
            <i className="ti ti-chart-bar"></i> Status <span className="al-tab-badge">{ALERTS.length}</span>
          </button>
          <button className={'al-tab' + (tab === 'missing' ? ' active-orange' : '')} onClick={() => setTab('missing')}>
            <i className="ti ti-search"></i> Missing <span className="al-tab-warn-badge">{missing.length}</span>
          </button>
          <button className={'al-tab' + (tab === 'incompatible' ? ' active' : '')} onClick={() => setTab('incompatible')}>
            <i className="ti ti-alert-triangle"></i> Incompatible
          </button>
        </div>

        {tab === 'status' && (
          <div>
            <div className="al-stat-row">
              <div className={'al-stat-box al-stat-good' + (filter === 'good' ? ' active-filter' : '')} onClick={() => setFilter('good')}>
                <span className="al-stat-num">{counts.good}</span>
                <span className="al-stat-label">Good</span>
              </div>
              <div className={'al-stat-box al-stat-accept' + (filter === 'accept' ? ' active-filter' : '')} onClick={() => setFilter('accept')}>
                <span className="al-stat-num">{counts.accept}</span>
                <span className="al-stat-label">Accept.</span>
              </div>
              <div className={'al-stat-box al-stat-danger' + (filter === 'danger' ? ' active-filter' : '')} onClick={() => setFilter('danger')}>
                <span className="al-stat-num">{counts.danger}</span>
                <span className="al-stat-label">Danger</span>
              </div>
              <div className={'al-stat-box al-stat-spoiled' + (filter === 'spoiled' ? ' active-filter' : '')} onClick={() => setFilter('spoiled')}>
                <span className="al-stat-num">{counts.spoiled}</span>
                <span className="al-stat-label">Spoiled</span>
              </div>
            </div>

            <div className="al-filter-row">
              {['all','good','accept','danger','spoiled'].map(f => (
                <button
                  key={f}
                  className={'al-pill' + (filter === f ? (f === 'danger' ? ' active-danger' : ' active') : '')}
                  onClick={() => setFilter(f)}
                >
                  {TYPE_LABEL[f]}
                </button>
              ))}
            </div>

            <p className="al-alerts-heading">{heading}</p>
            <div className="al-alerts-list">
              {filteredAlerts.map((a, i) => (
                <div className={`al-alert-card ${a.type}`} key={i}>
                  <div className={`al-alert-icon-wrap ${ICON_CLASS[a.type] || 'al-icon-good'}`}>
                    <i className={`ti ${a.icon}`} aria-hidden="true"></i>
                  </div>
                  <div className="al-alert-body">
                    <p className={`al-alert-title ${a.type}`}>{a.title}</p>
                    <p className="al-alert-desc">{a.desc}</p>
                    <p className="al-alert-time">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'missing' && (
          <div>
            <p className="al-awaiting-label">Awaiting response ({missing.length})</p>
            <div className="al-missing-list">
              {missing.map((m, i) => (
                <div className="al-missing-card" key={m.name + i}>
                  <div className="al-missing-card-top">
                    <div className="al-missing-icon"><i className="ti ti-help-circle"></i></div>
                    <div className="al-missing-info">
                      <div className="al-missing-name-row">
                        <span className="al-missing-name">{m.name}</span>
                        <div className="al-missing-badges">
                          <span className="al-badge-critical">Critical</span>
                          <span className="al-badge-time"><i className="ti ti-clock" style={{ fontSize: '11px' }}></i> {m.time}</span>
                        </div>
                      </div>
                      <p className="al-missing-desc">{m.desc}</p>
                      <p className="al-missing-question">What happened to this item?</p>
                    </div>
                  </div>
                  <div className="al-missing-action-row">
                    <div className="al-action-option">
                      <div className="al-action-option-left">
                        <i className="ti ti-clock"></i>
                        <div>
                          <div className="al-action-option-title">Will Be Returned</div>
                          <div className="al-action-option-sub">Keep tracking — I'll put it back</div>
                        </div>
                      </div>
                      <i className="ti ti-chevron-right"></i>
                    </div>
                  </div>
                  <div className="al-missing-btns">
                    <button className="al-btn-returned" onClick={() => dismissMissing(i)}><i className="ti ti-arrow-back-up"></i> Returned</button>
                    <button className="al-btn-finished" onClick={() => dismissMissing(i)}><i className="ti ti-circle-check"></i> Finished</button>
                  </div>
                </div>
              ))}
              {missing.length === 0 && (
                <div className="al-empty-state"><i className="ti ti-circle-check"></i>All caught up — nothing missing.</div>
              )}
            </div>
          </div>
        )}

        {tab === 'incompatible' && (
          <div className="al-empty-state"><i className="ti ti-alert-triangle"></i>No incompatible combinations detected.</div>
        )}
      </main>
    </div>
  );
}