<!DOCTYPE html>
<html lang="bs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>User Management – php-mysql-backend</title>
  <link rel="stylesheet" href="assets/style.css" />
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
</head>
<body>

<header class="header">
  <div class="header-left">
    <div class="header-icon">💗</div>
    <div>
      <h1>User Management</h1>
      <div class="subtitle">php-mysql-backend · CRUD aplikacija</div>
    </div>
  </div>
  <div class="badge">Softver inženjering 2025/26</div>
</header>

<div class="container">

  <div class="stats-bar">
    <div class="stat-item">
      <div class="stat-ico" style="background:rgba(219,39,119,.1);color:var(--a1)">👤</div>
      <div><div class="stat-value" id="total-count">—</div><div class="stat-label">Ukupno korisnika</div></div>
    </div>
    <div class="stat-item">
      <div class="stat-ico" style="background:rgba(236,72,153,.1);color:var(--a3)">✨</div>
      <div><div class="stat-value" style="color:var(--a3)">CRUD</div><div class="stat-label">Sistem aktivan</div></div>
    </div>
    <div class="stat-item">
      <div class="stat-ico" style="background:rgba(147,51,234,.1);color:var(--a2)">🔒</div>
      <div><div class="stat-value" style="color:var(--a2);font-size:1rem;padding-top:4px">PDO</div><div class="stat-label">Sigurna konekcija</div></div>
    </div>
  </div>

  <div class="grid">

    <div class="card">
      <div class="card-title">
        <span id="form-ico">✨</span>
        <span id="form-title">Dodaj korisnika</span>
        <span class="mode-tag mode-create" id="mode-tag">CREATE</span>
      </div>

      <div id="alert-box" class="alert"></div>

      <form id="user-form" novalidate>
        <div class="form-group">
          <label for="f-ime">Ime</label>
          <input type="text" id="f-ime" name="ime" placeholder="npr. Amila" autocomplete="off" />
          <div class="field-error" data-for="ime"></div>
        </div>
        <div class="form-group">
          <label for="f-prezime">Prezime</label>
          <input type="text" id="f-prezime" name="prezime" placeholder="npr. Hodžić" autocomplete="off" />
          <div class="field-error" data-for="prezime"></div>
        </div>
        <div class="form-group">
          <label for="f-email">Email adresa</label>
          <input type="email" id="f-email" name="email" placeholder="npr. amila@email.com" autocomplete="off" />
          <div class="field-error" data-for="email"></div>
        </div>
        <button type="submit" class="btn btn-primary" id="submit-btn">💗 Dodaj korisnika</button>
        <button type="button" class="btn btn-cancel" id="cancel-btn" style="display:none;">✕ Odustani</button>
      </form>
    </div>

    <div class="card">
      <div class="card-title">📋 Svi korisnici</div>
      <div class="search-bar">
        <input type="text" id="search-input" placeholder="🔍 Pretraži po imenu ili emailu..." />
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th><th>Korisnik</th><th>Email</th><th>Datum</th><th>Akcija</th>
            </tr>
          </thead>
          <tbody id="table-body">
            <tr><td colspan="5" class="loading">⏳ Učitavam korisnike...</td></tr>
          </tbody>
        </table>
      </div>
      <div id="pagination" class="pagination"></div>
    </div>

  </div>
</div>

<script src="assets/script.js"></script>
</body>
</html>
