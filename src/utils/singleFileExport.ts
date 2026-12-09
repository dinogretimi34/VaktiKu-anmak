import { DailyWisdom, McqQuestion, WrittenQuestion } from '../types';
import {
  FARZ_SORT_ITEMS,
  REKAT_MATCH_PAIRS,
  TOPIC_SECTIONS,
} from '../data/namazCurriculum';

interface ExportPayload {
  mcqs: McqQuestion[];
  written: WrittenQuestion[];
  wisdomPool: DailyWisdom[];
}

export function buildStandaloneIndexHtml(payload: ExportPayload): string {
  const safeData = JSON.stringify({
    wisdom: payload.wisdomPool,
    topics: TOPIC_SECTIONS,
    mcqs: payload.mcqs,
    written: payload.written,
    sortItems: FARZ_SORT_ITEMS,
    matchPairs: REKAT_MATCH_PAIRS,
  }).replace(/<\/script>/gi, '<\\/script>');

  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>5. Sınıf Namaz Atölyesi (Tek Dosya Sürümü)</title>
  <style>
    :root {
      --bg: #FAF9F6;
      --card: #FFFFFF;
      --ink: #0F172A;
      --muted: #475569;
      --line: #E7E5E4;
      --teal: #115E59;
      --teal-dark: #0F5132;
      --gold: #B45309;
      --ok: #047857;
      --err: #B91C1C;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.55;
    }
    .wrap { max-width: 1120px; margin: 0 auto; padding: 16px; }
    .topbar {
      background: var(--card);
      border-bottom: 1px solid var(--line);
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      position: sticky;
      top: 0;
      z-index: 20;
    }
    .brand { font-weight: 700; font-size: 18px; color: var(--teal); }
    .btn {
      min-height: 44px;
      padding: 10px 16px;
      border-radius: 10px;
      border: 1px solid var(--line);
      background: var(--card);
      color: var(--ink);
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
    }
    .btn-primary { background: var(--teal); color: #fff; border-color: var(--teal); }
    .btn-gold { background: var(--gold); color: #fff; border-color: var(--gold); }
    .card {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 16px;
    }
    .grid { display: grid; gap: 16px; }
    @media (min-width: 900px) {
      .layout { display: grid; grid-template-columns: 240px 1fr; gap: 24px; align-items: start; }
      .grid-2 { grid-template-columns: 1fr 1fr; }
    }
    .nav-btn {
      width: 100%;
      text-align: left;
      min-height: 44px;
      padding: 10px 14px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      font-weight: 600;
      font-size: 14px;
      color: var(--muted);
      cursor: pointer;
      margin-bottom: 4px;
    }
    .nav-btn.active { background: var(--teal); color: #fff; }
    input, textarea, select {
      width: 100%;
      min-height: 44px;
      padding: 10px 12px;
      border: 1px solid #CBD5E1;
      border-radius: 10px;
      font-size: 14px;
      font-family: inherit;
    }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { border-bottom: 1px solid var(--line); padding: 10px 8px; text-align: left; }
    .opt-btn {
      display: block; width: 100%; text-align: left; margin-top: 8px;
      min-height: 44px; padding: 10px 14px; border-radius: 10px;
      border: 1px solid var(--line); background: #fff; cursor: pointer;
    }
    .opt-btn.selected { border-color: var(--teal); background: #F0FDFA; font-weight: 600; }
    .hidden { display: none; }
    .muted { color: var(--muted); font-size: 13px; }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">5. Sınıf Namaz Atölyesi</div>
    <div id="userBar" class="hidden" style="align-items:center;gap:10px;">
      <span id="userLabel" class="muted"></span>
      <button class="btn" onclick="logout()">Çıkış Yap</button>
    </div>
  </header>

  <main class="wrap">
    <section id="loginView" class="card" style="max-width:460px;margin:32px auto;">
      <h1 style="margin-top:0;">Giriş Yap</h1>
      <p class="muted">Öğrenci veya öğretmen kullanıcı adı ve şifrenizle giriş yapın.</p>
      <div style="display:grid;gap:12px;margin-top:16px;">
        <div>
          <label class="muted">Kullanıcı Adı</label>
          <input id="loginUser" placeholder="ogrenci veya ogretmen" />
        </div>
        <div>
          <label class="muted">Şifre</label>
          <input id="loginPass" type="password" placeholder="1234" />
        </div>
        <div id="loginErr" style="color:var(--err);font-size:13px;"></div>
        <button class="btn btn-primary" onclick="doLogin()">Giriş Yap</button>
        <div style="display:flex;gap:8px;">
          <button class="btn" style="flex:1;" onclick="fillDemo('ogrenci','1234')">Örnek Öğrenci</button>
          <button class="btn" style="flex:1;" onclick="fillDemo('ogretmen','1234')">Örnek Öğretmen</button>
        </div>
      </div>
    </section>

    <section id="appView" class="hidden layout">
      <aside id="sidebar" class="card" style="padding:12px;"></aside>
      <div id="contentArea"></div>
    </section>
  </main>

  <script>
    const DATA = ${safeData};
    const STORAGE_ACC = 'namaz5_single_accounts';
    const STORAGE_PROG = 'namaz5_single_progress';

    function getAccounts() {
      try {
        const raw = localStorage.getItem(STORAGE_ACC);
        if (raw) return JSON.parse(raw);
      } catch(e) {}
      return [
        { username: 'ogretmen', password: '1234', fullName: 'Din Kültürü Öğretmeni', role: 'teacher' },
        { username: 'ogrenci', password: '1234', fullName: 'Ahmet Yılmaz', role: 'student' },
        { username: 'zeynep', password: '1234', fullName: 'Zeynep Kaya', role: 'student' }
      ];
    }

    function getProgress() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_PROG) || '{}');
      } catch(e) { return {}; }
    }

    function saveProgress(obj) {
      try { localStorage.setItem(STORAGE_PROG, JSON.stringify(obj)); } catch(e) {}
    }

    let currentUser = null;
    let activeTab = 'daily';
    let testAnswers = {};

    function fillDemo(u, p) {
      document.getElementById('loginUser').value = u;
      document.getElementById('loginPass').value = p;
    }

    function doLogin() {
      const u = document.getElementById('loginUser').value.trim().toLowerCase();
      const p = document.getElementById('loginPass').value.trim();
      const acc = getAccounts().find(a => a.username.toLowerCase() === u && a.password === p);
      if (!acc) {
        document.getElementById('loginErr').textContent = 'Kullanıcı adı veya şifre hatalı.';
        return;
      }
      currentUser = acc;
      activeTab = acc.role === 'teacher' ? 'overview' : 'daily';
      document.getElementById('loginView').classList.add('hidden');
      document.getElementById('appView').classList.remove('hidden');
      const bar = document.getElementById('userBar');
      bar.classList.remove('hidden');
      bar.style.display = 'flex';
      document.getElementById('userLabel').textContent = acc.fullName + (acc.role === 'teacher' ? ' · Öğretmen' : ' · Öğrenci');
      renderSidebar();
      renderContent();
    }

    function logout() {
      currentUser = null;
      document.getElementById('appView').classList.add('hidden');
      const bar = document.getElementById('userBar');
      bar.classList.add('hidden');
      bar.style.display = 'none';
      document.getElementById('loginView').classList.remove('hidden');
    }

    function renderSidebar() {
      const tabs = currentUser.role === 'teacher'
        ? [
            { id: 'overview', label: 'Sınıf Özeti' },
            { id: 'students', label: 'Öğrenci Ekle' },
            { id: 'daily', label: 'Günlük Ayet & Hadis' }
          ]
        : [
            { id: 'daily', label: 'Günlük Ayet & Hadis' },
            { id: 'topics', label: 'Konu Çalışma' },
            { id: 'pretest', label: 'Ön Test' },
            { id: 'written', label: 'Yazılı Hazırlık' },
            { id: 'posttest', label: 'Son Test' },
            { id: 'games', label: 'Oyunlar' }
          ];
      document.getElementById('sidebar').innerHTML = tabs.map(t =>
        '<button class="nav-btn ' + (activeTab === t.id ? 'active' : '') + '" onclick="switchTab(\\'' + t.id + '\\')">' + t.label + '</button>'
      ).join('');
    }

    function switchTab(id) {
      activeTab = id;
      testAnswers = {};
      renderSidebar();
      renderContent();
    }

    function getTodaysWisdom() {
      const now = new Date();
      const start = new Date(now.getFullYear(), 0, 0);
      const day = Math.floor((now - start) / 86400000);
      return DATA.wisdom[day % DATA.wisdom.length];
    }

    function renderContent() {
      const el = document.getElementById('contentArea');
      if (activeTab === 'daily') {
        const w = getTodaysWisdom();
        el.innerHTML =
          '<div class="card">' +
            '<div class="muted">' + new Date().toLocaleDateString('tr-TR', { dateStyle: 'full' }) + ' · ' + w.theme + '</div>' +
            '<h2 style="margin:8px 0 16px;">Bugünün Ayeti ve Hadisi</h2>' +
            '<div class="grid grid-2">' +
              '<div class="card" style="margin:0;background:#FAF9F6;"><strong>Ayet-i Kerime</strong><p style="font-size:17px;">“' + w.ayahText + '”</p><div class="muted">' + w.ayahSource + '</div></div>' +
              '<div class="card" style="margin:0;background:#FAF9F6;"><strong>Hadis-i Şerif</strong><p style="font-size:17px;">“' + w.hadithText + '”</p><div class="muted">' + w.hadithSource + '</div></div>' +
            '</div>' +
            '<div style="margin-top:16px;padding:14px;border-radius:12px;background:#F0FDFA;border:1px solid #CCFBF1;"><strong>Çocuklar İçin Not:</strong> ' + w.childLesson + '</div>' +
          '</div>';
      } else if (activeTab === 'topics') {
        el.innerHTML = DATA.topics.map(t =>
          '<div class="card">' +
            '<div class="muted">Bölüm ' + t.order + '</div>' +
            '<h2 style="margin:4px 0 8px;">' + t.title + '</h2>' +
            '<p>' + t.summary + '</p>' +
            t.keyPoints.map(k => '<p><strong>' + k.title + ':</strong> ' + k.detail + '</p>').join('') +
            (t.rekatTable ? '<table><thead><tr><th>Namaz</th><th>İlk Sünnet</th><th>Farz</th><th>Son Sünnet</th><th>Toplam</th></tr></thead><tbody>' +
              t.rekatTable.map(r => '<tr><td>' + r.prayer + '</td><td>' + r.firstSunnah + '</td><td>' + (r.fard || r.wajib) + '</td><td>' + r.lastSunnah + '</td><td><strong>' + r.total + '</strong></td></tr>').join('') +
            '</tbody></table>' : '') +
          '</div>'
        ).join('');
      } else if (activeTab === 'pretest' || activeTab === 'posttest') {
        const type = activeTab === 'pretest' ? 'pre' : 'post';
        const qs = DATA.mcqs.filter(q => q.testType === type);
        el.innerHTML = '<div class="card"><h2>' + (type === 'pre' ? 'Ön Test' : 'Son Test') + '</h2>' +
          qs.map((q, idx) =>
            '<div style="padding:14px 0;border-top:1px solid var(--line);">' +
              '<strong>' + (idx + 1) + '. ' + q.question + '</strong>' +
              q.options.map((opt, oi) =>
                '<button class="opt-btn ' + (testAnswers[q.id] === oi ? 'selected' : '') + '" onclick="pickOpt(\\'' + q.id + '\\',' + oi + ')">' + opt + '</button>'
              ).join('') +
            '</div>'
          ).join('') +
          '<button class="btn btn-primary" style="margin-top:16px;" onclick="gradeTest(\\'' + type + '\\')">Testi Bitir ve Puanla</button>' +
          '<div id="testResult" style="margin-top:12px;font-weight:700;"></div>' +
        '</div>';
      } else if (activeTab === 'written') {
        el.innerHTML = '<div class="card"><h2>Yazılı Hazırlık Provası</h2>' +
          DATA.written.map((w, i) =>
            '<div style="padding:12px 0;border-top:1px solid var(--line);">' +
              '<strong>' + (i + 1) + '. ' + w.prompt + ' (' + w.points + ' puan)</strong>' +
              '<p class="muted" style="margin-top:6px;">Cevap Anahtarı: ' + w.answerKey + '</p>' +
            '</div>'
          ).join('') +
        '</div>';
      } else if (activeTab === 'games') {
        el.innerHTML = '<div class="card"><h2>Namazın Farzlarını Ayırma Oyunu</h2><p class="muted">Her maddenin Dışındaki Şart mı, İçindeki Rükün mü olduğunu seçin.</p>' +
          DATA.sortItems.map(item =>
            '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-top:1px solid var(--line);gap:8px;flex-wrap:wrap;">' +
              '<span><strong>' + item.label + '</strong> <span class="muted">(' + item.hint + ')</span></span>' +
              '<span style="display:flex;gap:8px;">' +
                '<button class="btn" onclick="checkSort(this, \\'' + item.category + '\\', \\'dis\\')">Dışındaki</button>' +
                '<button class="btn" onclick="checkSort(this, \\'' + item.category + '\\', \\'ic\\')">İçindeki</button>' +
              '</span>' +
            '</div>'
          ).join('') +
        '</div>';
      } else if (activeTab === 'overview') {
        const prog = getProgress();
        const students = getAccounts().filter(a => a.role === 'student');
        el.innerHTML = '<div class="card"><h2>Sınıf Özeti</h2><table><thead><tr><th>Öğrenci</th><th>Ön Test</th><th>Son Test</th></tr></thead><tbody>' +
          students.map(s => {
            const p = prog[s.username] || {};
            return '<tr><td>' + s.fullName + '</td><td>' + (p.preScore ?? '-') + '</td><td>' + (p.postScore ?? '-') + '</td></tr>';
          }).join('') +
        '</tbody></table></div>';
      } else if (activeTab === 'students') {
        el.innerHTML = '<div class="card"><h2>Yeni Öğrenci Ekle</h2>' +
          '<div style="display:grid;gap:10px;max-width:400px;">' +
            '<input id="newFull" placeholder="Ad Soyad" />' +
            '<input id="newUser" placeholder="Kullanıcı Adı" />' +
            '<input id="newPass" placeholder="Şifre" value="1234" />' +
            '<button class="btn btn-primary" onclick="addStudent()">Kaydet</button>' +
            '<div id="addMsg" class="muted"></div>' +
          '</div></div>';
      }
    }

    function pickOpt(qid, oi) {
      testAnswers[qid] = oi;
      renderContent();
    }

    function gradeTest(type) {
      const qs = DATA.mcqs.filter(q => q.testType === type);
      let score = 0;
      qs.forEach(q => { if (testAnswers[q.id] === q.correctIndex) score++; });
      const prog = getProgress();
      prog[currentUser.username] = prog[currentUser.username] || {};
      if (type === 'pre') prog[currentUser.username].preScore = score + '/' + qs.length;
      else prog[currentUser.username].postScore = score + '/' + qs.length;
      saveProgress(prog);
      document.getElementById('testResult').textContent = 'Sonuç: ' + score + ' / ' + qs.length + ' doğru!';
    }

    function checkSort(btn, actual, picked) {
      if (actual === picked) {
        btn.style.background = '#DCFCE7';
        btn.style.borderColor = '#047857';
        btn.textContent = 'Doğru';
      } else {
        btn.style.background = '#FEE2E2';
        btn.style.borderColor = '#B91C1C';
        btn.textContent = 'Tekrar Dene';
      }
    }

    function addStudent() {
      const fullName = document.getElementById('newFull').value.trim();
      const username = document.getElementById('newUser').value.trim().toLowerCase();
      const password = document.getElementById('newPass').value.trim();
      if (!fullName || !username || !password) return;
      const list = getAccounts();
      list.push({ username, password, fullName, role: 'student' });
      localStorage.setItem(STORAGE_ACC, JSON.stringify(list));
      document.getElementById('addMsg').textContent = fullName + ' eklendi.';
    }
  </script>
</body>
</html>`;
}

export function downloadSingleIndexHtml(payload: ExportPayload): void {
  const html = buildStandaloneIndexHtml(payload);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'index.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
