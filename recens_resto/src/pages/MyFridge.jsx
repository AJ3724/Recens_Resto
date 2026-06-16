import { useState } from 'react';
import Header from '../components/Header';

const DATA = [
  {
    category: 'Vegetables', icon: 'ti-plant-2',
    items: [
      { name: 'carrot',  icon: 'ti-plant-2', status: 'good',   shelf: '10 days', expires: 'Jun 21, 2026' },
      { name: 'spinach', icon: 'ti-leaf',    status: 'danger', shelf: '5 days',  expires: 'Jun 13, 2026' },
    ]
  },
  {
    category: 'Fruits', icon: 'ti-apple',
    items: [
      { name: 'orange', icon: 'ti-circle', status: 'good', shelf: '14 days', expires: 'Jun 25, 2026' },
      { name: 'apple',  icon: 'ti-apple',  status: 'good', shelf: '21 days', expires: 'Jul 2, 2026'  },
    ]
  },
  {
    category: 'Meats', icon: 'ti-meat',
    items: [
      { name: 'chicken', icon: 'ti-feather', status: 'danger', shelf: '3 days', expires: 'Jun 12, 2026' },
      { name: 'beef',    icon: 'ti-meat',    status: 'accept', shelf: '4 days', expires: 'Jun 14, 2026' },
    ]
  },
  {
    category: 'Dairys', icon: 'ti-droplet',
    items: [
      { name: 'milk',   icon: 'ti-droplet', status: 'danger', shelf: '5 days',  expires: 'Jun 13, 2026' },
      { name: 'yogurt', icon: 'ti-droplet', status: 'danger', shelf: '4 days',  expires: 'Jun 12, 2026' },
      { name: 'cheese', icon: 'ti-cheese',  status: 'good',   shelf: '14 days', expires: 'Jun 25, 2026' },
    ]
  },
];

const STATUS_DOT = { good: 'dot-good', danger: 'dot-danger', accept: 'dot-warn', spoiled: 'dot-spoiled' };
const STATUS_LABEL = { good: 'Good', danger: 'Danger', accept: 'Acceptable', spoiled: 'Spoiled' };
const STATUS_STYLE = {
  good:    { background: '#EAF4E5', color: '#3D6634' },
  danger:  { background: '#FAEAE2', color: '#9B3A1A' },
  accept:  { background: '#FDF3DC', color: '#7A5510' },
  spoiled: { background: '#F0EAE0', color: '#8B7355' },
};
const CAT_ICON = { 'Vegetables': 'ti-plant-2', 'Fruits': 'ti-apple', 'Meats': 'ti-meat', 'Dairys': 'ti-droplet' };

export default function MyFridge() {
  const [modalItem, setModalItem] = useState(null);

  const counts = { good: 0, accept: 0, danger: 0, spoiled: 0 };
  DATA.forEach(cat => cat.items.forEach(it => { if (counts[it.status] !== undefined) counts[it.status]++; }));

  const totalItems = DATA.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: 'var(--beige-100)', color: 'var(--brown-900)', minHeight: '100vh' }}>
      <style>{`
        :root {
          --brown-900: #2E1A0E; --brown-800: #4A2C18; --brown-700: #5C3D2E;
          --brown-600: #7A5040; --brown-500: #8B5E3C; --brown-400: #A67C5B; --brown-300: #C49A6C;
          --beige-900: #8B7355; --beige-700: #B8956A; --beige-600: #C9A87A;
          --beige-500: #D4B896; --beige-400: #DFC9AB; --beige-300: #EDD9C0;
          --beige-200: #F3E8D8; --beige-100: #F8F1E7; --beige-50: #FDF9F4;
          --dot-good: #5A7A4A; --dot-danger: #C0622A; --dot-warn: #B8860B; --dot-spoiled: #888; --dot-blue: #4A6FA5;
        }
        .mf-page { max-width: 860px; margin: 0 auto; padding: 32px 20px 60px; }
        .mf-page-header { margin-bottom: 24px; }
        .mf-page-header h1 { font-family: 'Playfair Display', serif; font-size: 30px; font-weight: 500; color: var(--brown-800); margin-bottom: 2px; }
        .mf-page-header p { font-size: 14px; color: var(--brown-400); }
        .mf-overview-card { background: var(--beige-50); border: 1px solid var(--beige-300); border-radius: 16px; padding: 20px; margin-bottom: 28px; }
        .mf-overview-title { font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--beige-900); margin-bottom: 14px; }
        .mf-overview-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .mf-stat-box { border-radius: 12px; padding: 14px 10px 10px; text-align: center; }
        .mf-stat-box .mf-stat-num { font-size: 28px; font-weight: 600; display: block; margin-bottom: 4px; line-height: 1; }
        .mf-stat-box .mf-stat-label { font-size: 12px; font-weight: 500; }
        .mf-stat-good   { background: #EAF4E5; }
        .mf-stat-good .mf-stat-num, .mf-stat-good .mf-stat-label { color: #3D6634; }
        .mf-stat-accept { background: #FDF3DC; }
        .mf-stat-accept .mf-stat-num, .mf-stat-accept .mf-stat-label { color: #7A5510; }
        .mf-stat-danger { background: #FAEAE2; }
        .mf-stat-danger .mf-stat-num, .mf-stat-danger .mf-stat-label { color: #9B3A1A; }
        .mf-stat-spoiled { background: var(--beige-200); }
        .mf-stat-spoiled .mf-stat-num { color: var(--brown-600); }
        .mf-stat-spoiled .mf-stat-label { color: var(--beige-900); }
        .mf-category-section { background: var(--beige-200); border: 1px solid var(--beige-300); border-radius: 16px; padding: 16px; margin-bottom: 16px; }
        .mf-category-header { display: flex; align-items: center; gap: 8px; margin-bottom: 14px; }
        .mf-category-tag { background: var(--beige-300); border-radius: 20px; padding: 5px 14px; display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--brown-700); }
        .mf-category-tag i { font-size: 14px; }
        .mf-category-count { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; background: var(--brown-500); color: var(--beige-50); border-radius: 50%; font-size: 11px; font-weight: 600; }
        .mf-items-row { display: flex; gap: 12px; flex-wrap: wrap; }
        .mf-item-card { background: var(--beige-50); border: 1px solid var(--beige-300); border-radius: 12px; width: 140px; cursor: pointer; transition: box-shadow 0.15s, border-color 0.15s; overflow: hidden; position: relative; }
        .mf-item-card:hover { border-color: var(--beige-500); box-shadow: 0 2px 12px rgba(92,61,46,0.08); }
        .mf-item-card-inner { padding: 12px 12px 0; position: relative; }
        .mf-status-dot { position: absolute; top: 10px; right: 10px; width: 9px; height: 9px; border-radius: 50%; }
        .mf-dot-good { background: var(--dot-good); }
        .mf-dot-danger { background: var(--dot-danger); }
        .mf-dot-warn { background: var(--dot-warn); }
        .mf-dot-spoiled { background: var(--dot-spoiled); }
        .mf-item-icon { width: 100%; height: 80px; display: flex; align-items: center; justify-content: center; font-size: 36px; color: var(--brown-400); }
        .mf-item-name-bar { border-top: 1px solid var(--beige-300); padding: 8px 12px; font-size: 13px; color: var(--brown-800); text-align: center; }
        .mf-modal-bg { display: none; position: fixed; inset: 0; background: rgba(46,26,14,0.42); z-index: 200; align-items: center; justify-content: center; padding: 20px; }
        .mf-modal-bg.open { display: flex; }
        .mf-modal { background: var(--beige-50); border-radius: 18px; width: 100%; max-width: 360px; padding: 24px; box-shadow: 0 8px 40px rgba(46,26,14,0.18); }
        .mf-modal h2 { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--brown-800); margin-bottom: 6px; text-transform: capitalize; }
        .mf-modal-meta { font-size: 13px; color: var(--brown-400); margin-bottom: 18px; padding-bottom: 16px; border-bottom: 1px solid var(--beige-300); }
        .mf-modal-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--beige-200); font-size: 14px; }
        .mf-modal-row:last-of-type { border-bottom: none; }
        .mf-modal-row-label { color: var(--brown-500); }
        .mf-modal-row-val { font-weight: 600; color: var(--brown-800); }
        .mf-modal-status-badge { font-size: 12px; font-weight: 600; padding: 3px 12px; border-radius: 20px; }
        .mf-modal-footer { margin-top: 18px; display: flex; gap: 10px; }
        .mf-btn { flex: 1; padding: 10px 0; border-radius: 9px; font-size: 14px; font-weight: 500; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif; display: flex; align-items: center; justify-content: center; gap: 6px; transition: opacity 0.15s, background 0.15s; }
        .mf-btn-primary { background: var(--brown-700); color: var(--beige-50); }
        .mf-btn-primary:hover { background: var(--brown-800); }
        .mf-btn-outline { background: transparent; color: var(--brown-600); border: 1px solid var(--beige-400); }
        .mf-btn-outline:hover { background: var(--beige-200); }
        @media (max-width: 600px) {
          .mf-page { padding: 20px 14px 48px; }
          .mf-page-header h1 { font-size: 24px; }
          .mf-overview-stats { grid-template-columns: repeat(2, 1fr); }
          .mf-item-card { width: calc(50% - 6px); }
        }
      `}</style>

      <Header />

      <main className="mf-page">
        <div className="mf-page-header">
          <h1>My Fridge</h1>
          <p>{totalItems} items across {DATA.length} categories</p>
        </div>

        <div className="mf-overview-card">
          <p className="mf-overview-title">Fridge Overview</p>
          <div className="mf-overview-stats">
            <div className="mf-stat-box mf-stat-good">
              <span className="mf-stat-num">{counts.good}</span>
              <span className="mf-stat-label">Good</span>
            </div>
            <div className="mf-stat-box mf-stat-accept">
              <span className="mf-stat-num">{counts.accept}</span>
              <span className="mf-stat-label">Acceptable</span>
            </div>
            <div className="mf-stat-box mf-stat-danger">
              <span className="mf-stat-num">{counts.danger}</span>
              <span className="mf-stat-label">Danger</span>
            </div>
            <div className="mf-stat-box mf-stat-spoiled">
              <span className="mf-stat-num">{counts.spoiled}</span>
              <span className="mf-stat-label">Spoiled</span>
            </div>
          </div>
        </div>

        {DATA.map((cat, ci) => (
          <div className="mf-category-section" key={ci}>
            <div className="mf-category-header">
              <span className="mf-category-tag">
                <i className={`ti ${CAT_ICON[cat.category]}`} aria-hidden="true"></i>
                {cat.category}
              </span>
              <span className="mf-category-count">{cat.items.length}</span>
            </div>
            <div className="mf-items-row">
              {cat.items.map((item, ii) => (
                <div className="mf-item-card" key={ii} onClick={() => setModalItem({ ...item, category: cat.category })}>
                  <div className="mf-item-card-inner">
                    <span className={`mf-status-dot mf-${STATUS_DOT[item.status] || 'dot-good'}`}></span>
                    <div className="mf-item-icon"><i className={`ti ${item.icon}`} aria-hidden="true"></i></div>
                  </div>
                  <div className="mf-item-name-bar">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>

      <div className={'mf-modal-bg' + (modalItem ? ' open' : '')} onClick={(e) => { if (e.target === e.currentTarget) setModalItem(null); }}>
        {modalItem && (
          <div className="mf-modal">
            <h2>{modalItem.name}</h2>
            <p className="mf-modal-meta">{modalItem.category} · Added recently</p>
            <div className="mf-modal-row">
              <span className="mf-modal-row-label">Category</span>
              <span className="mf-modal-row-val">{modalItem.category}</span>
            </div>
            <div className="mf-modal-row">
              <span className="mf-modal-row-label">Shelf life</span>
              <span className="mf-modal-row-val">{modalItem.shelf}</span>
            </div>
            <div className="mf-modal-row">
              <span className="mf-modal-row-label">Expires</span>
              <span className="mf-modal-row-val">{modalItem.expires}</span>
            </div>
            <div className="mf-modal-row">
              <span className="mf-modal-row-label">Status</span>
              <span className="mf-modal-status-badge" style={STATUS_STYLE[modalItem.status] || {}}>{STATUS_LABEL[modalItem.status] || modalItem.status}</span>
            </div>
            <div className="mf-modal-footer">
              <button className="mf-btn mf-btn-outline" onClick={() => setModalItem(null)}><i className="ti ti-x"></i> Close</button>
              <button className="mf-btn mf-btn-primary"><i className="ti ti-pencil"></i> Edit expiry</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}