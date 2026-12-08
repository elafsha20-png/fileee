const IMG = 'images/';
const GROUPS = {a:['التعريف والانتماء المهني','l'], b:['التخطيط والمنهج','g'], c:['التقويم والنمو المهني','p']};
const CANVA = 'https://www.canva.com/design/DAHcq9yUDN8/nwmusenBx1vLT6GBxgIilw/view';
const days = [['الأحد','مراجعة وأنشطة صفية.'],['الاثنين','شرح درس جديد وتطبيقات.'],['الثلاثاء','أوراق عمل وتقويم تكويني.'],['الأربعاء','نشاط جماعي ومتابعة الواجبات.'],['الخميس','مراجعة أسبوعية واختبار قصير.']];
const goals = ['توظيف الطالبة بالمعرفة العلمية اللازمة لحياة مثل حياتها الإبداعية','إكساب الطالبات المهارات الأساسية','تنمية الاتجاهات الإيجابية نحو التفكير الناقد والتعاوني','الاستعداد في تكوين الموارد الحضارية وتوظيفها','تنمية القدرة على المشاركة والإبداع والابتكار','تنمية الميل نحو الدراسة العلمية والمعرفية المستمرة','توجيه ميول الطالبة نحو الطموح المعرفي المستقبلي'];
const shot = (f, alt, cls = '') => `<img class="shot ${cls}" src="${IMG}${f}" alt="${alt}" data-zoom><p class="cap">اضغطي على الصورة للتكبير</p>`;

const PAGES = [
 {g:'a', t:'الرؤية والرسالة', s:'رؤية تنبع من الإبداع والتميز في صناعة الجيل', h:`
  <div class="grid"><div class="card l"><h3>رؤيتي</h3><p>أن أكون معلمة ملهمة تسهم في إعداد جيل واعٍ مبدع، قادر على التفاعل والمشاركة الفاعلة في بناء المجتمع.</p></div>
  <div class="card g"><h3>رسالتي</h3><p>تقديم تعليم نوعي قائم على القيم والمهارات الحديثة، وتنمية شخصية الطالبات علميًا وسلوكيًا في بيئة محفزة وداعمة للتفكير الناقد والإبداع.</p></div></div>`},
 {g:'a', t:'السيرة الذاتية', s:'المؤهلات والخبرات والمهام المهنية', h:`
  <div class="card"><h3>ريم عبدالعزيز سليمان المشعل</h3><p style="color:var(--mut);margin-top:0">معلمة محارس · المرحلة المتوسطة</p>
  <div class="kv"><div><b>المدرسة</b>المتوسطة 8 لتحفيظ القرآن</div><div><b>المؤهل</b>بكالوريوس في التربية والدراسات القرآنية</div><div><b>تاريخ المباشرة</b>١٤٣١هـ</div><div><b>المرحلة</b>متوسط</div></div></div>`},
 {g:'a', t:'أهداف سياسة التعليم', s:'مرتكزات القيم والمهارات والمعارف', h:
  goals.map((x,i)=>`<details ${i==0?'open':''}><summary>${String(i+1).padStart(2,'0')} · ${x.split(' ').slice(0,4).join(' ')}…</summary><p>${x}</p></details>`).join('')},
 {g:'a', t:'الدورات وخطابات الشكر', s:'البرامج التدريبية وشهادات التقدير', h:`
  <div class="card"><div class="tabs"><button class="on">الدورات التدريبية</button><button>خطابات الشكر</button></div>
  <div class="pane on"><ul class="c"><li>برنامج مدرسة الفقه المعياري التعليمية</li><li>برنامج تصميم الموافق التعليمية</li><li>برنامج المحافظة المهنية</li><li>برنامج الهيئة الصحية التكاملية</li></ul></div>
  <div class="pane"><div class="card p" style="margin:0">شكر على الانضباط ودعم الغياب، ربيع الآخر ١٤٤٨هـ.</div></div></div>`},
 {g:'b', t:'توزيع المنهج', s:'المهارات الرقمية للصف الثالث المتوسط', h:`<div class="card"><h3>المهارات الرقمية</h3>${shot('distribution.png','توزيع المنهج')}</div>`},
 {g:'b', t:'الجدول الأسبوعي', s:'الجدول المخصص لمتابعة الحصص', h:`
  <div class="grid"><div class="card">${shot('schedule.png','الجدول الأسبوعي','sm')}</div>
  <div class="card"><h3>ملاحظات اليوم</h3><div class="wk" id="wk"></div><p id="wkt" class="card l"></p></div></div>`},
 {g:'b', t:'أوراق العمل والأنشطة', s:'أوراق العمل المرفقة لدعم التعلم', h:`
  <div class="card g two">${shot('worksheets.png','أوراق العمل','sm')}<div><h3>مراجعة الباب الأول (الأعداد النسبية)</h3><p>إعداد / ريم المشعل</p><a class="btn" href="${CANVA}" target="_blank" rel="noopener">فتح أوراق العمل في المصدر</a></div></div>`},
 {g:'b', t:'الخطط الأسبوعية', s:'خطط تعلم الصف الثالث المتوسط', h:`
  <div class="card g two">${shot('weekly-plan.png','الخطة الأسبوعية','sm')}<div><h3>خطة التعلم الأسبوعية</h3><p>تقرير الخطة الرقمية والتواصل مع الطالبات وأولياء الأمور.</p><a class="btn" href="${CANVA}" target="_blank" rel="noopener">فتح الخطة في المصدر</a></div></div>`},
 {g:'c', t:'الاختبارات', s:'نماذج الاختبارات المرفقة بالملف', h:`<div class="card"><h3>نموذج الاختبار 01</h3>${shot('exam.png','نموذج الاختبار')}</div>`},
 {g:'c', t:'تحليل نتائج الاختبارات', s:'شواهد تحليل نتائج الاختبارات', h:`<div class="card"><h3>شواهد تحليل النتائج</h3>${shot('analysis.png','تحليل النتائج')}</div>`},
 {g:'c', t:'حقيبة النمو المهني', s:'حقيبة النمو المهني ومتابعة التحصيل الدراسي', h:`
  <div class="grid"><div class="card p"><h3>حقيبة النمو المهني</h3><p>المعلمة / ريم المشعل</p></div><div class="card g"><h3>متابعة التحصيل الدراسي</h3><p>المعلمة / ريم المشعل</p></div></div>
  <p><a class="btn" href="#/home">العودة إلى المحتويات</a></p>`}
];
const pad = n => String(n).padStart(2, '0');
const $ = id => document.getElementById(id);
const view = $('view');

// build drawer + dots
let dn = '', last = '';
PAGES.forEach((p, i) => {
  if (p.g !== last) { dn += `<div class="gl">${GROUPS[p.g][0]}</div>`; last = p.g; }
  dn += `<a href="#/${i + 1}" data-i="${i + 1}"><span>${pad(i + 1)}</span>${p.t}</a>`;
});
$('dnav').innerHTML = `<a href="#/home" data-i="0"><span>⌂</span>الصفحة الرئيسية</a>` + dn;
$('dots').innerHTML = PAGES.map((p, i) => `<a href="#/${i + 1}" title="${p.t}" data-i="${i + 1}"></a>`).join('');

function home() {
  const toc = Object.keys(GROUPS).map(k => `<div class="tc ${GROUPS[k][1]}"><h2>${GROUPS[k][0]}</h2>${
    PAGES.map((p, i) => p.g === k ? `<a href="#/${i + 1}"><i>${pad(i + 1)}</i>${p.t}</a>` : '').join('')}</div>`).join('');
  return `<div class="page"><div class="hero"><div><span class="tag" style="font-size:13px;padding:0 12px">ملف الإنجاز المهني</span><h1>ملف الإنجاز</h1><p>المعلمة / ريم المشعل</p><p>المتوسطة 8 لتحفيظ القرآن الكريم</p><a class="pill" href="#/1">ابدئي التصفح ←</a></div><img src="${IMG}cover.png" alt="غلاف الملف"></div>
  <div class="toc"><div style="grid-column:1/-1"><h2 style="margin:18px 0 0;font-size:22px">المحتويات</h2></div>${toc}</div></div>`;
}
function render() {
  const m = location.hash.match(/#\/(\d+)/), n = m ? Math.min(+m[1], PAGES.length) : 0;
  if (!n) view.innerHTML = home();
  else {
    const p = PAGES[n - 1];
    view.innerHTML = `<div class="page"><div class="sh"><div class="num">${pad(n)}</div><div><span class="tag">${GROUPS[p.g][0]}</span><h1>${p.t}</h1><small>${p.s}</small></div></div>${p.h}</div>`;
  }
  document.title = (n ? PAGES[n - 1].t + ' | ' : '') + 'ملف الإنجاز | ريم المشعل';
  $('prev').classList.toggle('off', n === 0); $('next').classList.toggle('off', n === PAGES.length);
  $('prev').href = n > 1 ? `#/${n - 1}` : '#/home'; $('next').href = `#/${Math.min(n + 1, PAGES.length)}`;
  document.querySelectorAll('[data-i]').forEach(a => a.classList.toggle('on', +a.dataset.i === n));
  $('bar').style.width = (n / PAGES.length * 100) + '%';
  document.body.classList.remove('menu'); $('menuBtn').setAttribute('aria-expanded', false);
  scrollTo(0, 0); wire();
}
function wire() {
  view.querySelectorAll('.tabs').forEach(t => {
    const bs = [...t.children], ps = [...t.parentNode.querySelectorAll(':scope>.pane')];
    bs.forEach((b, i) => b.onclick = () => bs.forEach((x, j) => { x.classList.toggle('on', i === j); ps[j].classList.toggle('on', i === j); }));
  });
  const wk = $('wk'); if (wk) {
    const pick = i => { [...wk.children].forEach((d, j) => d.classList.toggle('on', i === j)); $('wkt').textContent = days[i][0] + ': ' + days[i][1]; };
    days.forEach((d, i) => { const b = document.createElement('button'); b.textContent = d[0]; b.onclick = () => pick(i); wk.appendChild(b); }); pick(0);
  }
  view.querySelectorAll('[data-zoom]').forEach(im => im.onclick = () => { $('lb').querySelector('img').src = im.src; $('lb').classList.add('on'); });
}
$('lb').onclick = () => $('lb').classList.remove('on');
$('menuBtn').onclick = () => { const o = document.body.classList.toggle('menu'); $('menuBtn').setAttribute('aria-expanded', o); };
$('scrim').onclick = () => document.body.classList.remove('menu');
$('tg').onclick = () => { const r = document.documentElement, d = matchMedia('(prefers-color-scheme: dark)').matches; r.dataset.theme = (r.dataset.theme || (d ? 'dark' : 'light')) === 'dark' ? 'light' : 'dark'; };
const go = d => { const m = location.hash.match(/#\/(\d+)/), n = m ? +m[1] : 0, t = n + d; if (t >= 0 && t <= PAGES.length) location.hash = t ? '#/' + t : '#/home'; };
addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(1); if (e.key === 'ArrowRight') go(-1); if (e.key === 'Escape') { document.body.classList.remove('menu'); $('lb').classList.remove('on'); } });
let sx = 0; addEventListener('touchstart', e => sx = e.touches[0].clientX, {passive:true});
addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 90) go(d < 0 ? 1 : -1); }, {passive:true});
addEventListener('hashchange', render); render();
