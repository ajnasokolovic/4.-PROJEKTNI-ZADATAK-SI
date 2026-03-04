@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700;800&family=DM+Serif+Display@0;1&display=swap');

:root {
  --bg: #fdf0f5;
  --s1: #ffffff;
  --s2: #fce7f3;
  --s3: #fbcfe8;
  --border: #f9a8d4;
  --a1: #db2777;
  --a2: #9333ea;
  --a3: #ec4899;
  --text: #3b1a2e;
  --muted: #9d6b8a;
  --r: 14px;
  --shadow: 0 4px 24px rgba(219,39,119,.10);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Nunito', sans-serif; background: var(--bg); color: var(--text); min-height: 100vh; }

/* ── HEADER ── */
.header { background: linear-gradient(135deg, #db2777 0%, #9333ea 100%); padding: 18px 36px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 4px 20px rgba(219,39,119,.25); }
.header-left { display: flex; align-items: center; gap: 14px; }
.header-icon { width: 44px; height: 44px; border-radius: 12px; background: rgba(255,255,255,.25); display: flex; align-items: center; justify-content: center; font-size: 1.4rem; }
.header h1 { font-family: 'DM Serif Display', serif; font-size: 1.6rem; font-weight: 400; color: #fff; }
.header .subtitle { font-size: .78rem; color: rgba(255,255,255,.75); margin-top: 2px; }
.header .badge { background: rgba(255,255,255,.2); border: 1.5px solid rgba(255,255,255,.4); color: #fff; padding: 6px 16px; border-radius: 20px; font-size: .78rem; font-weight: 700; }

/* ── LAYOUT ── */
.container { max-width: 1140px; margin: 0 auto; padding: 28px 20px; }
.grid { display: grid; grid-template-columns: 340px 1fr; gap: 22px; align-items: start; }

/* ── STATS ── */
.stats-bar { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 26px; }
.stat-item { background: var(--s1); border: 1px solid var(--border); border-radius: var(--r); padding: 18px 22px; display: flex; align-items: center; gap: 14px; box-shadow: var(--shadow); animation: fadeUp .4s ease both; }
.stat-item:nth-child(2){animation-delay:.07s} .stat-item:nth-child(3){animation-delay:.14s}
.stat-ico { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0; }
.stat-value { font-size: 1.8rem; font-weight: 800; line-height: 1; }
.stat-label { font-size: .68rem; color: var(--muted); margin-top: 4px; text-transform: uppercase; letter-spacing: .7px; font-weight: 600; }

/* ── CARD ── */
.card { background: var(--s1); border: 1px solid var(--border); border-radius: var(--r); padding: 26px; box-shadow: var(--shadow); animation: fadeUp .4s ease both; }
.card:nth-child(2) { animation-delay: .1s; }
.card-title { font-size: .72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1.1px; color: var(--a1); margin-bottom: 20px; display: flex; align-items: center; gap: 8px; }
.mode-tag { margin-left: auto; padding: 3px 10px; border-radius: 6px; font-size: .68rem; font-weight: 800; }
.mode-create { color: var(--a1); background: rgba(219,39,119,.08); border: 1px solid rgba(219,39,119,.2); }
.mode-edit   { color: var(--a2); background: rgba(147,51,234,.08); border: 1px solid rgba(147,51,234,.2); }

/* ── FORM ── */
.form-group { margin-bottom: 14px; }
label { display: block; font-size: .72rem; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: .6px; margin-bottom: 6px; }
input[type="text"], input[type="email"] { width: 100%; background: var(--s2); border: 1.5px solid var(--border); border-radius: 9px; color: var(--text); padding: 10px 14px; font-size: .93rem; font-family: 'Nunito', sans-serif; outline: none; transition: border-color .2s, box-shadow .2s; }
input:focus { border-color: var(--a1); box-shadow: 0 0 0 3px rgba(219,39,119,.12); }
input.error { border-color: var(--a2) !important; }
.field-error { color: var(--a2); font-size: .73rem; margin-top: 4px; display: none; }

/* ── BUTTONS ── */
.btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; border-radius: 9px; font-family: 'Nunito', sans-serif; font-size: .9rem; font-weight: 700; cursor: pointer; border: none; transition: all .18s; }
.btn-primary { background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; width: 100%; justify-content: center; padding: 12px; font-size: .95rem; margin-top: 4px; box-shadow: 0 4px 16px rgba(219,39,119,.3); }
.btn-primary:hover { opacity: .9; transform: translateY(-1px); box-shadow: 0 8px 22px rgba(219,39,119,.4); }
.btn-cancel { background: var(--s2); color: var(--muted); width: 100%; justify-content: center; margin-top: 8px; border: 1px solid var(--border); }
.btn-cancel:hover { background: var(--s3); color: var(--text); }
.btn-edit { background: rgba(219,39,119,.08); color: var(--a1); padding: 6px 12px; font-size: .8rem; border-radius: 7px; border: 1px solid rgba(219,39,119,.2); }
.btn-edit:hover { background: rgba(219,39,119,.16); }
.btn-delete { background: rgba(147,51,234,.08); color: var(--a2); padding: 6px 12px; font-size: .8rem; border-radius: 7px; border: 1px solid rgba(147,51,234,.2); }
.btn-delete:hover { background: rgba(147,51,234,.16); }

/* ── ALERT ── */
.alert { padding: 11px 15px; border-radius: 9px; font-size: .87rem; font-weight: 600; margin-bottom: 16px; display: none; }
.alert-success { background: rgba(219,39,119,.07); border: 1px solid rgba(219,39,119,.25); color: var(--a1); }
.alert-error   { background: rgba(147,51,234,.07); border: 1px solid rgba(147,51,234,.25); color: var(--a2); }

/* ── SEARCH ── */
.search-bar { display: flex; gap: 10px; margin-bottom: 18px; }
.search-bar input { flex: 1; }

/* ── TABLE ── */
.table-wrap { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: .88rem; }
thead tr { background: var(--s2); }
th { padding: 11px 15px; text-align: left; font-size: .68rem; text-transform: uppercase; letter-spacing: .8px; color: var(--muted); font-weight: 700; }
td { padding: 13px 15px; border-bottom: 1px solid var(--border); vertical-align: middle; }
tbody tr { transition: background .12s; }
tbody tr:hover { background: rgba(219,39,119,.04); }
.td-actions { display: flex; gap: 6px; }
.user-avatar { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: .75rem; flex-shrink: 0; color: #fff; }
.av0{background:linear-gradient(135deg,#db2777,#9333ea)} .av1{background:linear-gradient(135deg,#ec4899,#db2777)}
.av2{background:linear-gradient(135deg,#9333ea,#6366f1)} .av3{background:linear-gradient(135deg,#f472b6,#ec4899)}
.av4{background:linear-gradient(135deg,#db2777,#f472b6)} .av5{background:linear-gradient(135deg,#a855f7,#9333ea)}
.av6{background:linear-gradient(135deg,#f9a8d4,#ec4899)} .av7{background:linear-gradient(135deg,#ec4899,#a855f7)}
.name-cell { display: flex; align-items: center; gap: 10px; }
.id-mono { font-family: monospace; font-size: .78rem; color: var(--muted); }
.email-cell { font-family: monospace; font-size: .8rem; color: var(--muted); }

/* ── PAGINATION ── */
.pagination { display: flex; justify-content: center; gap: 5px; margin-top: 18px; flex-wrap: wrap; }
.page-btn { width: 34px; height: 34px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--s1); color: var(--text); font-family: 'Nunito', sans-serif; font-size: .85rem; font-weight: 700; cursor: pointer; transition: all .15s; display: flex; align-items: center; justify-content: center; }
.page-btn:hover, .page-btn.active { background: var(--a1); border-color: var(--a1); color: #fff; }
.page-btn:disabled { opacity: .35; cursor: not-allowed; }

/* ── EMPTY / LOADING ── */
.empty-state { text-align: center; padding: 44px 20px; color: var(--muted); }
.empty-state .icon { font-size: 2rem; margin-bottom: 10px; }
.loading { text-align: center; padding: 32px; color: var(--muted); }

@keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }
.row-in { animation: fadeUp .3s ease both; }

@media(max-width:820px){.grid{grid-template-columns:1fr}.header{padding:14px 18px}}
@media(max-width:500px){.stats-bar{grid-template-columns:1fr 1fr}.stat-item:last-child{grid-column:1/-1}.header .badge{display:none}}
