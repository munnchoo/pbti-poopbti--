import { QUESTIONS, TRAIT_LABELS, calculateResult } from './data.js';
import { POOPERS } from './poopers.js';

const app = document.getElementById('app');
const state = { answers: new Array(20).fill(null), idx: 0, result: null };

const tpl = (id) => document.getElementById(id).content.cloneNode(true);
function mount(node) { app.innerHTML = ''; app.appendChild(node); window.scrollTo(0, 0); }

/* ---------- 首页 ---------- */
function renderHome() {
  const n = tpl('tpl-home');
  n.querySelector('[data-action="start-intro"]').onclick = renderIntro;
  mount(n);
}

/* ---------- 介绍页 ---------- */
function renderIntro() {
  const n = tpl('tpl-intro');
  n.querySelector('[data-action="start-quiz"]').onclick = () => {
    state.answers = new Array(20).fill(null); state.idx = 0; renderQuiz();
  };
  mount(n);
}

/* ---------- 答题页 ---------- */
function renderQuiz() {
  const n = tpl('tpl-quiz');
  mount(n);
  n === n; // noop
  document.querySelector('[data-action="quiz-back"]').onclick = () => {
    if (state.idx === 0) return renderIntro();
    state.idx--; drawQuestion();
  };
  drawQuestion();
}

const LETTERS = ['A', 'B', 'C', 'D'];
function drawQuestion() {
  const q = QUESTIONS[state.idx];
  const bar = document.getElementById('progress-bar');
  const txt = document.getElementById('progress-text');
  bar.style.width = ((state.idx + 1) / 20 * 100) + '%';
  txt.textContent = (state.idx + 1) + '/20';
  const body = document.getElementById('quiz-body');
  body.classList.remove('quiz-enter'); void body.offsetWidth; body.classList.add('quiz-enter');
  body.innerHTML = `<h2 class="quiz-q">${q.q}</h2><div class="opts"></div>`;
  const box = body.querySelector('.opts');
  q.options.forEach((opt, i) => {
    const b = document.createElement('button');
    b.className = 'opt' + (state.answers[state.idx] === i ? ' selected' : '');
    b.innerHTML = `<span class="badge">${LETTERS[i]}</span><span>${opt.text}</span>`;
    b.onclick = () => {
      state.answers[state.idx] = i;
      box.querySelectorAll('.opt').forEach(el => el.classList.remove('selected'));
      b.classList.add('selected');
      setTimeout(() => {
        if (state.idx < 19) { state.idx++; drawQuestion(); }
        else renderLoading();
      }, 240);
    };
    box.appendChild(b);
  });
}

/* ---------- 加载页 ---------- */
function renderLoading() {
  const n = tpl('tpl-loading');
  mount(n);
  const texts = [
    '解屎官正在读取你的如厕密码……',
    '正在分析你和马桶的关系……',
    '你这泡快调好了……',
    '最后一冲，倒计时……'
  ];
  const bar = document.getElementById('load-bar');
  const label = document.getElementById('load-text');
  let p = 0, ti = 0;
  const timer = setInterval(() => {
    p = Math.min(100, p + Math.random() * 9 + 4);
    bar.style.width = p + '%';
    const nt = Math.min(texts.length - 1, Math.floor(p / 100 * texts.length));
    if (nt !== ti) { ti = nt; label.textContent = texts[ti]; }
    if (p >= 100) { clearInterval(timer); setTimeout(renderResult, 400); }
  }, 320);
}

/* ---------- 结果页 ---------- */
function starStr(n) { return '⭐'.repeat(n) + '<span class="opacity-20">⭐</span>'.repeat(5 - n); }

function renderResult() {
  const r = calculateResult(state.answers);
  const p = POOPERS[r.key];
  state.result = { ...r, pooper: p };
  // 副标签优先用答题得出的 topTraits，不足则补 PRD 推荐
  let traits = [...r.topTraits];
  p.traits.forEach(t => { if (!traits.includes(t)) traits.push(t); });
  traits = traits.slice(0, 3);

  const traitHtml = traits.map(t => {
    const info = TRAIT_LABELS[t] || { name: t, emoji: '🧻' };
    return `<span class="trait-chip">${info.emoji} ${info.name}</span>`;
  }).join('');

  const radarHtml = Object.entries(p.radar).map(([k, v]) =>
    `<div class="radar-row"><span class="radar-label">${k}指数</span>
     <div class="radar-track"><div class="radar-fill" data-w="${v * 20}" style="background:${p.color}"></div></div>
     <span class="radar-val">${starStr(v)}</span></div>`).join('');

  app.innerHTML = `
  <section class="flex-1 flex flex-col pb-10 fade-in">
    <div class="result-hero flex flex-col items-center pt-9 pb-6 px-6 text-center" style="background:linear-gradient(180deg,${p.color}22,transparent)">
      <div class="text-[13px] font-bold tracking-widest mb-2" style="color:${p.accent}">你的屎格是 · ${p.code}</div>
      <img src="${p.img}" alt="${p.name}" class="result-img pop mb-3" />
      <h1 class="text-[27px] font-black leading-tight">${p.name}</h1>
      <div class="text-[15px] font-bold text-ink/50 mb-3">${p.cn} Pooper</div>
      <p class="text-[15px] font-semibold leading-relaxed max-w-[300px]" style="color:${p.accent}">「${p.slogan}」</p>
    </div>

    <div class="px-6 space-y-5">
      <div class="section-card">
        <div class="text-[13px] font-black text-ink/40 mb-2">人格解析</div>
        <p class="text-[14.5px] leading-[1.85] text-ink/80">${p.intro}</p>
      </div>

      <div class="section-card">
        <div class="text-[13px] font-black text-ink/40 mb-3">你的副标签 Top 3</div>
        <div class="flex flex-wrap gap-2">${traitHtml}</div>
      </div>

      <div class="section-card">
        <div class="text-[13px] font-black text-ink/40 mb-4">四项指数</div>
        ${radarHtml}
      </div>

      <div class="flex gap-3">
        <div class="buddy-card buddy-good">
          <div class="text-[12px] font-black text-avocado mb-1">💚 最佳搭子</div>
          <div class="text-[15px] font-black mb-1">${p.good}</div>
          <div class="text-[12px] text-ink/60 leading-snug">${p.goodReason}</div>
        </div>
        <div class="buddy-card buddy-bad">
          <div class="text-[12px] font-black text-brick mb-1">💥 最差搭子</div>
          <div class="text-[15px] font-black mb-1">${p.bad}</div>
          <div class="text-[12px] text-ink/60 leading-snug">${p.badReason}</div>
        </div>
      </div>

      <div class="section-card text-center" style="background:${p.color};border-color:#1A1A1A;color:#fff">
        <div class="text-[13px] font-bold opacity-90 mb-1">你击败了全国</div>
        <div class="beat-num">${p.beat}%</div>
        <div class="text-[13px] font-bold opacity-90 mt-1">的 ${p.cn} Pooper</div>
      </div>

      <div class="space-y-3 pt-1">
        <button data-action="poster" class="btn-primary w-full" style="padding-left:0;padding-right:0">生成分享海报</button>
        <button data-action="restart" class="btn-ghost">重新测一次</button>
      </div>

      <footer class="text-center text-[11px] text-ink/40 pt-2">
        <p>由 <a href="https://with.woa.com/" style="color:#8A2BE2" target="_blank">With</a> 通过自然语言生成</p>
      </footer>
    </div>
  </section>`;

  window.scrollTo(0, 0);
  requestAnimationFrame(() => {
    document.querySelectorAll('.radar-fill').forEach(el => { el.style.width = el.dataset.w + '%'; });
  });
  document.querySelector('[data-action="restart"]').onclick = renderHome;
  document.querySelector('[data-action="poster"]').onclick = renderPoster;
}

/* ---------- 分享海报 ---------- */
function renderPoster() {
  const p = state.result.pooper;
  app.innerHTML = `
  <section class="flex-1 flex flex-col items-center px-6 py-8 fade-in">
    <div class="poster-wrap w-full border-2 border-ink p-6 text-center" style="box-shadow:5px 5px 0 #1A1A1A">
      <div class="text-[13px] font-black tracking-widest text-ink/40 mb-1">PBTI · 屎格测试</div>
      <div class="text-[12px] text-ink/40 mb-4">我的如厕人格是</div>
      <img src="${p.img}" alt="${p.name}" class="w-44 h-44 object-contain mx-auto mb-2" style="filter:drop-shadow(0 10px 16px rgba(0,0,0,.15))" />
      <h2 class="text-[24px] font-black" style="color:${p.accent}">${p.name}</h2>
      <div class="text-[14px] font-bold text-ink/50 mb-3">${p.cn} Pooper · ${p.code}</div>
      <p class="text-[14px] font-semibold leading-relaxed text-ink/80 mb-5 px-2">「${p.slogan}」</p>
      <div class="inline-block px-4 py-1.5 rounded-full text-white text-[13px] font-black mb-5" style="background:${p.color}">击败了 ${p.beat}% 的同类</div>
      <div class="flex items-center justify-between border-t-2 border-dashed border-ink/15 pt-4">
        <div class="text-left">
          <div class="text-[12px] font-black">扫码测你的屎格</div>
          <div class="text-[11px] text-ink/40 mt-0.5">你是一种什么 Pooper？</div>
        </div>
        <div class="qr-fake"></div>
      </div>
    </div>

    <div class="w-full mt-6 space-y-3">
      <div class="section-card">
        <div class="text-[13px] font-black text-ink/40 mb-2">📋 朋友圈文案（长按复制）</div>
        <p id="share-copy" class="text-[14px] leading-relaxed text-ink/80">${p.share}</p>
      </div>
      <button data-action="copy" class="btn-primary w-full" style="padding-left:0;padding-right:0">复制文案</button>
      <button data-action="back-result" class="btn-ghost">返回结果</button>
      <button data-action="restart2" class="btn-ghost">重新测一次</button>
    </div>

    <footer class="text-center text-[11px] text-ink/40 pt-6">
      <p>由 <a href="https://with.woa.com/" style="color:#8A2BE2" target="_blank">With</a> 通过自然语言生成</p>
    </footer>
  </section>`;
  window.scrollTo(0, 0);
  document.querySelector('[data-action="back-result"]').onclick = renderResult;
  document.querySelector('[data-action="restart2"]').onclick = renderHome;
  document.querySelector('[data-action="copy"]').onclick = (e) => {
    const text = p.share;
    const done = () => { e.target.textContent = '已复制 ✓'; setTimeout(() => e.target.textContent = '复制文案', 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done).catch(done);
    else done();
  };
}

renderHome();