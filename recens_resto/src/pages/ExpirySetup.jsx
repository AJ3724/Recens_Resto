import { useState } from 'react';
import Header from '../components/Header';

const ITEMS = [
  { id: 1, name: 'milk',         icon: 'ti-droplet',  defaultDays: 5,  status: 'danger' },
  { id: 2, name: 'chicken',      icon: 'ti-feather',  defaultDays: 3,  status: 'danger' },
  { id: 3, name: 'carrot',       icon: 'ti-plant-2',  defaultDays: 10, status: 'good'   },
  { id: 4, name: 'yogurt',       icon: 'ti-bowl',     defaultDays: 4,  status: 'danger' },
  { id: 5, name: 'eggs',         icon: 'ti-egg',      defaultDays: 21, status: 'good'   },
  { id: 6, name: 'salmon',       icon: 'ti-fish',     defaultDays: 2,  status: 'danger' },
  { id: 7, name: 'spinach',      icon: 'ti-leaf',     defaultDays: 5,  status: 'warn'   },
  { id: 8, name: 'cheese',       icon: 'ti-cheese',   defaultDays: 14, status: 'good'   },
  { id: 9, name: 'strawberries', icon: 'ti-apple',    defaultDays: 4,  status: 'warn'   },
];

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function formatDate(d) {
  return DAYS[d.getDay()] + ', ' + MONTHS[d.getMonth()].slice(0,3) + ' ' + d.getDate();
}

export default function ExpirySetup() {
  const [state, setState] = useState(() => {
    const init = {};
    ITEMS.forEach(it => init[it.id] = { confirmed: false, date: null });
    return init;
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [activeItemId, setActiveItemId] = useState(null);
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(5);
  const [calSelected, setCalSelected] = useState(18);

  const confirmedCount = Object.values(state).filter(s => s.confirmed).length;
  const total = ITEMS.length;
  const pct = Math.round((confirmedCount / total) * 100);

  function setDefault(id) {
    const item = ITEMS.find(i => i.id === id);
    const d = new Date();
    d.setDate(d.getDate() + item.defaultDays);
    setState(prev => ({ ...prev, [id]: { confirmed: true, date: formatDate(d) } }));
  }

  function unconfirm(id) {
    setState(prev => ({ ...prev, [id]: { confirmed: false, date: null } }));
  }

  function openModal(id) {
    setActiveItemId(id);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setActiveItemId(null);
  }

  function confirmDate() {
    if (activeItemId !== null) {
      const d = new Date(calYear, calMonth, calSelected);
      setState(prev => ({ ...prev, [activeItemId]: { confirmed: true, date: formatDate(d) } }));
    }
    closeModal();
  }

  function changeMonth(dir) {
    let m = calMonth + dir;
    let y = calYear;
    if (m > 11) { m = 0; y++; }
    if (m < 0) { m = 11; y--; }
    setCalMonth(m);
    setCalYear(y);
  }

  function selectDay(d) {
    setCalSelected(d);
  }

  const todayDate = 11, todayMonth = 5, todayYear = 2026;
  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const calCells = [];
  for (let i = 0; i < firstDay; i++) calCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calCells.push(d);

  const selectedDateObj = new Date(calYear, calMonth, calSelected);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: 'var(--beige-100)', color: 'var(--brown-900)', minHeight: '100vh' }}>
      <style>{`
        :root {
          --brown-900: #2E1A0E; --brown-800: #4A2C18; --brown-700: #5C3D2E;
          --brown-600: #7A5040; --brown-500: #8B5E3C; --brown-400: #A67C5B; --brown-300: #C49A6C;
          --beige-900: #8B7355; --beige-700: #B8956A; --beige-500: #D4B896;
          --beige-400: #DFC9AB; --beige-300: #EDD9C0; --beige-200: #F3E8D8;
          --beige-100: #F8F1E7; --beige-50: #FDF9F4;
          --danger-text: #9B3A1A; --danger-bg: #FAEAE2;
          --good-text: #3D6634; --good-bg: #EAF4E5;
          --warn-text: #7A5510; --warn-bg: #FDF3DC;
        }
        .es-page { max-width: 860px; margin: 0 auto; padding: 32px 20px 60px; }
        .es-page-header { margin-bottom: 28px; }
        .es-page-header h1 { font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 500; color: var(--brown-800); margin-bottom: 4px; }
        .es-page-header p { font-size: 14px; color: var(--brown-400); }
        .es-progress-bar-wrap { background: var(--beige-50); border: 1px solid var(--beige-300); border-radius: 12px; padding: 14px 18px; display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
        .es-progress-label { font-size: 13px; color: var(--brown-500); white-space: nowrap; }
        .es-progress-track { flex: 1; height: 6px; background: var(--beige-300); border-radius: 99px; overflow: hidden; }
        .es-progress-fill { height: 100%; background: var(--brown-500); border-radius: 99px; transition: width 0.4s ease; }
        .es-progress-pct { font-size: 13px; font-weight: 600; color: var(--brown-700); min-width: 36px; text-align: right; }
        .es-items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 14px; }
        .es-item-card { background: var(--beige-50); border: 1px solid var(--beige-300); border-radius: 14px; padding: 16px; transition: box-shadow 0.15s, border-color 0.15s; }
        .es-item-card:hover { border-color: var(--beige-500); box-shadow: 0 2px 12px rgba(92,61,46,0.07); }
        .es-item-card.confirmed { border-color: var(--good-text); background: var(--good-bg); }
        .es-card-top { display: flex; align-items: flex-start; gap: 14px; }
        .es-item-thumb { width: 56px; height: 56px; border-radius: 10px; background: var(--beige-200); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 22px; color: var(--beige-700); border: 1px solid var(--beige-300); }
        .es-item-info { flex: 1; }
        .es-item-name-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
        .es-item-name { font-size: 16px; font-weight: 600; color: var(--brown-800); text-transform: capitalize; }
        .es-badge { font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 20px; letter-spacing: 0.03em; text-transform: lowercase; }
        .es-badge-danger { background: var(--danger-bg); color: var(--danger-text); }
        .es-badge-good   { background: var(--good-bg);   color: var(--good-text);   }
        .es-badge-warn   { background: var(--warn-bg);    color: var(--warn-text);   }
        .es-item-default { font-size: 12px; color: var(--brown-400); display: flex; align-items: center; gap: 4px; }
        .es-item-default i { font-size: 13px; }
        .es-date-display { font-size: 12px; color: var(--brown-600); font-weight: 500; margin-top: 4px; }
        .es-card-actions { display: flex; gap: 8px; margin-top: 12px; }
        .es-btn { flex: 1; padding: 9px 0; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; border: none; transition: background 0.15s, color 0.15s, opacity 0.15s; font-family: 'DM Sans', sans-serif; }
        .es-btn-primary { background: var(--brown-700); color: var(--beige-50); }
        .es-btn-primary:hover { background: var(--brown-800); }
        .es-btn-outline { background: transparent; color: var(--brown-600); border: 1px solid var(--beige-300); }
        .es-btn-outline:hover { background: var(--beige-200); border-color: var(--beige-500); }
        .es-btn-danger { background: transparent; color: var(--danger-text); border: 1px solid var(--danger-bg); flex: 0.4; }
        .es-btn-danger:hover { background: var(--danger-bg); }
        .es-modal-bg { display: none; position: fixed; inset: 0; background: rgba(46,26,14,0.42); z-index: 200; align-items: center; justify-content: center; padding: 20px; }
        .es-modal-bg.open { display: flex; }
        .es-modal { background: var(--beige-50); border-radius: 18px; width: 100%; max-width: 340px; padding: 22px 22px 18px; box-shadow: 0 8px 40px rgba(46,26,14,0.18); }
        .es-modal-eyebrow { font-size: 12px; color: var(--brown-400); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.06em; }
        .es-modal-selected-date { font-family: 'Playfair Display', serif; font-size: 28px; color: var(--brown-800); margin-bottom: 16px; padding-bottom: 14px; border-bottom: 1px solid var(--beige-300); display: flex; align-items: center; justify-content: space-between; }
        .es-modal-selected-date i { font-size: 18px; color: var(--brown-400); cursor: pointer; }
        .es-cal-nav { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
        .es-cal-month-label { font-size: 14px; font-weight: 600; color: var(--brown-800); display: flex; align-items: center; gap: 5px; cursor: pointer; }
        .es-cal-month-label i { font-size: 14px; color: var(--brown-400); }
        .es-cal-arrows { display: flex; gap: 10px; }
        .es-cal-arrows button { background: none; border: none; cursor: pointer; color: var(--brown-500); font-size: 18px; padding: 2px 4px; border-radius: 6px; }
        .es-cal-arrows button:hover { background: var(--beige-200); }
        .es-cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; gap: 2px; margin-bottom: 16px; }
        .es-cal-dow { font-size: 11px; color: var(--brown-400); padding: 4px 0; font-weight: 600; }
        .es-cal-day { font-size: 13px; color: var(--brown-800); padding: 6px 2px; border-radius: 50%; cursor: pointer; transition: background 0.12s; width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center; margin: 0 auto; }
        .es-cal-day:hover { background: var(--beige-200); }
        .es-cal-day.today { border: 1.5px solid var(--brown-700); color: var(--brown-700); font-weight: 600; }
        .es-cal-day.selected { background: var(--brown-700); color: var(--beige-50); font-weight: 600; }
        .es-cal-day.selected:hover { background: var(--brown-800); }
        .es-modal-footer { display: flex; justify-content: flex-end; gap: 12px; padding-top: 4px; }
        .es-modal-footer button { background: none; border: none; font-size: 14px; font-weight: 600; cursor: pointer; padding: 6px 14px; border-radius: 8px; font-family: 'DM Sans', sans-serif; }
        .es-btn-cancel { color: var(--brown-400); }
        .es-btn-cancel:hover { background: var(--beige-200); }
        .es-btn-ok { color: var(--brown-700); }
        .es-btn-ok:hover { background: var(--beige-200); }
        @media (max-width: 600px) {
          .es-items-grid { grid-template-columns: 1fr; }
          .es-page { padding: 20px 14px 48px; }
          .es-page-header h1 { font-size: 24px; }
        }
      `}</style>

      <Header />

      <main className="es-page">
        <div className="es-page-header">
          <h1>Expiry Setup</h1>
          <p>Confirm or set the shelf life for each item in your fridge.</p>
        </div>

        <div className="es-progress-bar-wrap">
          <span className="es-progress-label">{confirmedCount} / {total} confirmed</span>
          <div className="es-progress-track">
            <div className="es-progress-fill" style={{ width: pct + '%' }}></div>
          </div>
          <span className="es-progress-pct">{pct}%</span>
        </div>

        <div className="es-items-grid">
          {ITEMS.map(it => {
            const s = state[it.id];
            return (
              <div key={it.id} className={'es-item-card' + (s.confirmed ? ' confirmed' : '')}>
                <div className="es-card-top">
                  <div className="es-item-thumb"><i className={`ti ${it.icon}`}></i></div>
                  <div className="es-item-info">
                    <div className="es-item-name-row">
                      <span className="es-item-name">{it.name}</span>
                      <span className={`es-badge es-badge-${it.status}`}>{it.status}</span>
                    </div>
                    <div className="es-item-default"><i className="ti ti-clock"></i> Default: {it.defaultDays} days</div>
                    {s.date && (
                      <div className="es-date-display"><i className="ti ti-calendar-check" style={{ fontSize: '12px' }}></i> Expires: {s.date}</div>
                    )}
                  </div>
                </div>
                <div className="es-card-actions">
                  {!s.confirmed ? (
                    <>
                      <button className="es-btn es-btn-primary" onClick={() => openModal(it.id)}><i className="ti ti-calendar"></i> Add Date</button>
                      <button className="es-btn es-btn-outline" onClick={() => setDefault(it.id)}><i className="ti ti-sparkles"></i> Default</button>
                    </>
                  ) : (
                    <>
                      <button className="es-btn es-btn-outline" style={{ flex: 1 }} onClick={() => openModal(it.id)}><i className="ti ti-edit"></i> Change date</button>
                      <button className="es-btn es-btn-danger" onClick={() => unconfirm(it.id)}><i className="ti ti-x"></i></button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <div className={'es-modal-bg' + (modalOpen ? ' open' : '')} onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="es-modal">
          <p className="es-modal-eyebrow">Select date</p>
          <div className="es-modal-selected-date">
            <span>{formatDate(selectedDateObj)}</span>
            <i className="ti ti-pencil"></i>
          </div>

          <div className="es-cal-nav">
            <div className="es-cal-month-label">
              <span>{MONTHS[calMonth]} {calYear}</span>
              <i className="ti ti-chevron-down"></i>
            </div>
            <div className="es-cal-arrows">
              <button onClick={() => changeMonth(-1)} aria-label="Previous month"><i className="ti ti-chevron-left"></i></button>
              <button onClick={() => changeMonth(1)} aria-label="Next month"><i className="ti ti-chevron-right"></i></button>
            </div>
          </div>

          <div className="es-cal-grid">
            {['S','M','T','W','T','F','S'].map((d, i) => <span key={i} className="es-cal-dow">{d}</span>)}
            {calCells.map((d, i) => {
              if (d === null) return <span key={i}></span>;
              const isSelected = d === calSelected;
              const isToday = d === todayDate && calMonth === todayMonth && calYear === todayYear;
              let cls = 'es-cal-day';
              if (isSelected) cls += ' selected';
              else if (isToday) cls += ' today';
              return <span key={i} className={cls} onClick={() => selectDay(d)}>{d}</span>;
            })}
          </div>

          <div className="es-modal-footer">
            <button className="es-btn-cancel" onClick={closeModal}>Cancel</button>
            <button className="es-btn-ok" onClick={confirmDate}>OK</button>
          </div>
        </div>
      </div>
    </div>
  );
}