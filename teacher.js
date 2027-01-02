/* =====================================================
   授課教師介紹卡（所有教材頁面共用）
   用法：頁面裡放一個  <div class="teacher-card"></div>
         深色背景（藍底）的頁面加上  data-style="dark"
         並在 </body> 前加上  <script src="teacher.js"></script>
   要修改簡介：只要改這個檔案，所有頁面會一起更新。（目前不顯示大頭貼）
   ===================================================== */
(function () {
  var T = {
    name:  '黃瀚諄 老師',
    label: '授課教師',
    title: '大仁科技大學　社會工作系　副教授',
    intro: '本課程「社會工作研究方法」的互動教材，由授課教師自行編製，供課堂教學與課後複習使用。'
    // 想加專長或學經歷，可在下面加一行，例如：
    // , extra: '專長：社會工作研究方法、長期照顧'
  };

  var css = '.tcard{display:flex;align-items:center;gap:16px;margin-top:20px;padding:14px 18px;border:1.5px solid #0a6cff;border-radius:16px;background:#fff;max-width:620px;color:#111827;text-align:left}' +
    '.tcard .tn{font-size:18px;font-weight:800;line-height:1.4}' +
    '.tcard .tn small{font-size:12.5px;font-weight:700;color:#0a6cff;background:#eef4ff;border-radius:99px;padding:2px 10px;margin-right:8px;vertical-align:2px}' +
    '.tcard .tt{font-size:14.5px;font-weight:700;color:#0a6cff;margin-top:2px}' +
    '.tcard .tb{font-size:14px;color:#4b5563;line-height:1.6;margin-top:4px}' +
    '.tcard.dk{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.45);color:#fff}' +
    '.tcard.dk .tn small{background:#fff;color:#0a6cff}' +
    '.tcard.dk .tt,.tcard.dk .tb{color:#fff}' +
    '@media (max-width:520px){.tcard{gap:12px;padding:12px}.tcard .tn{font-size:16.5px}}';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function build(el) {
    var dark = el.getAttribute('data-style') === 'dark';
    var html = '<div class="tcard' + (dark ? ' dk' : '') + '">' +
      '<div><div class="tn"><small>' + esc(T.label) + '</small>' + esc(T.name) + '</div>' +
      '<div class="tt">' + esc(T.title) + '</div>' +
      '<div class="tb">' + esc(T.intro) + (T.extra ? '<br>' + esc(T.extra) : '') + '</div></div></div>';
    el.innerHTML = html;
  }

  function run() {
    if (!document.getElementById('teacher-card-css')) {
      var st = document.createElement('style'); st.id = 'teacher-card-css'; st.textContent = css;
      document.head.appendChild(st);
    }
    var els = document.querySelectorAll('.teacher-card');
    for (var i = 0; i < els.length; i++) build(els[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
