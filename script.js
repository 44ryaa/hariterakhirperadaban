// ---------- ambient floating hearts ----------
(function(){
  const wrap = document.getElementById('ambient');
  const emojis = ['💗','💕','🌸','✨','💖'];
  const count = 16;
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className = 'float-heart';
    el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    const left = Math.random()*100;
    const dur = 9 + Math.random()*10;
    const delay = Math.random()*12;
    const size = 14 + Math.random()*16;
    const drift = (Math.random()*60-30) + 'px';
    el.style.left = left+'%';
    el.style.fontSize = size+'px';
    el.style.animationDuration = dur+'s';
    el.style.animationDelay = '-'+delay+'s';
    el.style.setProperty('--drift', drift);
    wrap.appendChild(el);
  }
})();

// ---------- jar of love notes ----------
const notes = [
  "Senyum kamu itu masih jadi hal favoritku sampai sekarang.",
  "Aku suka gimana kamu selalu dengerin cerita panjangku tanpa bosan.",
  "Terima kasih udah sabar sama aku, di hari-hari susah maupun biasa aja.",
  "Kamu bikin hal paling sepele jadi terasa spesial.",
  "Aku bersyukur ketemu kamu, dari semua kemungkinan yang ada.",
  "Cara kamu peduli sama orang lain itu bikin aku pengen jadi lebih baik juga.",
  "Aku suka semua versi kamu, yang lagi semangat maupun yang lagi lelah.",
  "Ketawa kamu itu salah satu suara favoritku di dunia.",
  "Makasih udah percaya sama aku, aku bakal jaga itu baik-baik.",
  "Apapun yang terjadi, aku pengen terus ada buat kamu."
];

const jarHearts = document.getElementById('jarHearts');
const jarNote = document.getElementById('jarNote');
const jarCounter = document.getElementById('jarCounter');
let openedCount = 0;

notes.forEach((note, i)=>{
  const btn = document.createElement('button');
  btn.textContent = '💗';
  btn.setAttribute('aria-label', 'Buka pesan '+(i+1));
  btn.addEventListener('click', ()=>{
    jarNote.style.animation = 'none';
    void jarNote.offsetWidth;
    jarNote.style.animation = 'pop 0.35s ease';
    jarNote.textContent = note;
    if(!btn.classList.contains('opened')){
      btn.classList.add('opened');
      btn.textContent = '💌';
      openedCount++;
      jarCounter.textContent = openedCount + ' dari 10 pesan terbuka';
      if(openedCount === notes.length){
        jarCounter.textContent = 'Semua pesan udah kebuka! 🎉 Semoga bikin senyum ya.';
      }
    }
  });
  jarHearts.appendChild(btn);
});

// ---------- flip cards ----------
const reasons = [
  "Kamu selalu tahu cara bikin aku ngerasa tenang.",
  "Kamu jujur, bahkan di saat yang susah.",
  "Kamu perhatian ke hal-hal kecil yang orang lain suka lewatin.",
  "Kamu kuat, walau kadang nggak nyadar sekuat apa kamu.",
  "Kamu bikin rumah terasa ada, di manapun kita.",
  "Kamu sabar ngajarin aku hal-hal baru.",
  "Kamu tetap jadi diri sendiri, itu langka dan berharga.",
  "Kamu adalah alasan aku percaya lagi sama hal-hal baik."
];
const cardsScroll = document.getElementById('cardsScroll');
reasons.forEach((r, i)=>{
  const card = document.createElement('div');
  card.className = 'flip-card';
  card.innerHTML = `
    <div class="flip-inner">
      <div class="flip-face flip-front">
        <div class="num">${String(i+1).padStart(2,'0')}</div>
        <div class="lbl">ketuk untuk buka</div>
      </div>
      <div class="flip-face flip-back">${r}</div>
    </div>
  `;
  card.addEventListener('click', ()=> card.classList.toggle('flipped'));
  cardsScroll.appendChild(card);
});

// ---------- love meter ----------
const meterBtn = document.getElementById('meterBtn');
const meterFill = document.getElementById('meterFill');
const meterPct = document.getElementById('meterPct');
const meterLabel = document.getElementById('meterLabel');
const meterStages = [
  [0, "Sentuh hatinya untuk mulai mengisi ✨"],
  [15, "Baru mulai, ayo terus~"],
  [35, "Wah, mulai kerasa hangat nih"],
  [55, "Meterannya makin penuh cinta"],
  [75, "Hampir penuh, dikit lagi!"],
  [95, "Nyaris meluap nih hatinya"],
  [100, "Penuh! Cinta ini nggak muat lagi di meteran 💕"]
];
let meterVal = 0;
meterBtn.addEventListener('click', ()=>{
  if(meterVal < 100){
    meterVal = Math.min(100, meterVal + (8 + Math.random()*7));
  }
  meterFill.style.width = meterVal + '%';
  meterPct.textContent = Math.round(meterVal) + '%';
  let label = meterStages[0][1];
  for(const [thresh, text] of meterStages){
    if(meterVal >= thresh) label = text;
  }
  meterLabel.textContent = label;
  meterBtn.style.transform = 'scale(1.2)';
  setTimeout(()=> meterBtn.style.transform = '', 120);
});

// ---------- quiz ----------
const quizData = [
  {
    q: "Kalau lagi capek, hal yang paling bikin aku semangat lagi itu...",
    opts: ["Denger suara kamu", "Bayangin ketemu kamu", "Chat receh dari kamu"],
    fb: "Jawaban manapun, jawabannya tetap kamu. 💗"
  },
  {
    q: "Tempat favorit buat ngobrol lama sama kamu?",
    opts: ["Sambil telepon malam-malam", "Jalan santai berdua", "Duduk diem aja bareng"],
    fb: "Asal sama kamu, tempatnya nggak penting-penting amat. 🌸"
  },
  {
    q: "Kalau boleh ngasih satu hadiah buat kamu sekarang, itu adalah...",
    opts: ["Waktu buat istirahat", "Peluk yang lama", "Hari tanpa beban pikiran"],
    fb: "Dicatat ya, nanti diusahain beneran. ✨"
  }
];
let quizIndex = 0;
const quizBox = document.getElementById('quizBox');

function renderQuiz(){
  quizBox.innerHTML = '';
  if(quizIndex >= quizData.length){
    quizBox.innerHTML = `
      <div class="quiz-q">Segitu dulu kuisnya~</div>
      <div class="quiz-feedback">Makasih udah main, walau receh gini 😄</div>
      <div class="quiz-progress">Selesai (${quizData.length}/${quizData.length})</div>
    `;
    return;
  }
  const item = quizData[quizIndex];
  const q = document.createElement('div');
  q.className = 'quiz-q';
  q.textContent = item.q;
  const opts = document.createElement('div');
  opts.className = 'quiz-opts';
  const feedback = document.createElement('div');
  feedback.className = 'quiz-feedback';
  const progress = document.createElement('div');
  progress.className = 'quiz-progress';
  progress.textContent = `Pertanyaan ${quizIndex+1} dari ${quizData.length}`;

  item.opts.forEach(optText=>{
    const b = document.createElement('button');
    b.textContent = optText;
    b.addEventListener('click', ()=>{
      if(b.dataset.locked) return;
      opts.querySelectorAll('button').forEach(x=> x.dataset.locked = "1");
      b.classList.add('correct');
      feedback.textContent = item.fb;
      setTimeout(()=>{
        quizIndex++;
        renderQuiz();
      }, 1100);
    });
    opts.appendChild(b);
  });

  quizBox.appendChild(q);
  quizBox.appendChild(opts);
  quizBox.appendChild(feedback);
  quizBox.appendChild(progress);
}
renderQuiz();

// ---------- hug button ----------
const hugBtn = document.getElementById('hugBtn');
const hugBox = document.getElementById('hugBox');
const hugMsg = document.getElementById('hugMsg');
const hugMessages = [
  "Peluk erat dari jauh 🤗 semoga harimu jadi lebih ringan.",
  "Ini pelukan virtual, tapi rasa sayangnya beneran 💗",
  "*meluk sambil bisikin: aku bangga sama kamu*",
  "Nggak peduli seberapa jauh, pelukan ini tetap sampai kok."
];
let hugTapCount = 0;
hugBtn.addEventListener('click', (e)=>{
  hugTapCount++;
  hugMsg.textContent = hugMessages[(hugTapCount-1) % hugMessages.length];
  const emojis = ['💗','✨','🌸','💕'];
  for(let i=0;i<8;i++){
    const b = document.createElement('div');
    b.className = 'burst';
    b.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    const rect = hugBtn.getBoundingClientRect();
    const boxRect = hugBox.getBoundingClientRect();
    b.style.left = (rect.left - boxRect.left + rect.width/2) + 'px';
    b.style.top = (rect.top - boxRect.top + rect.height/2) + 'px';
    const angle = Math.random()*Math.PI*2;
    const dist = 60 + Math.random()*60;
    b.style.setProperty('--bx', Math.cos(angle)*dist + 'px');
    b.style.setProperty('--by', Math.sin(angle)*dist - 40 + 'px');
    hugBox.appendChild(b);
    setTimeout(()=> b.remove(), 1000);
  }
});
