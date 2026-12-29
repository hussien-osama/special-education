// ضيف أسئلتك هنا: كلمات مفتاحية ثم الرد
const answers = [
  [['انتحر', 'أموت', 'اموت', 'أأذي', 'اأذي', 'بيضربني', 'بيتحرش'],
   'أنا آسف إنك بتمر بده، وسلامتك أهم حاجة. كلم دلوقتي حد كبير بتثق فيه، أو خط نجدة الطفل 16000، ولو فيه خطر حالاً اتصل بالإسعاف 123.'],
  [['مواد', 'ملفات', 'دروس'], 'دوس على "المواد" من فوق واختار المادة، وهتلاقي ملفاتها.'],
  [['صف', 'لغات', 'ازهر', 'أزهر', 'صورة'], 'ادخل "ملفي" ودوس "تعديل"، وغيّر اللي عايزه.'],
  [['اذاكر', 'أذاكر', 'مذاكرة'], 'ذاكر 25 دقيقة وريّح 5، وبعدها اقفل الكتاب وقول اللي فهمته بصوتك.'],
  [['امتحان', 'خايف', 'قلقان'], 'القلق طبيعي. قسّم المنهج حتت صغيرة، ونام كويس، ولو القلق زايد كلم حد كبير بتثق فيه.'],
  [['ازيك', 'اهلا', 'سلام'], 'أهلاً بيك يا بطل! تحب أساعدك في إيه؟']
];

const box = document.createElement('div');
box.innerHTML = `
  <button id="aBtn" style="position:fixed;bottom:20px;right:20px">💬 حمو</button>
  <div id="aBox" hidden style="position:fixed;bottom:80px;right:20px;width:280px;max-width:85%;background:#172338;color:white;border:1px solid #D9B36C;border-radius:15px;padding:12px;z-index:10">
    <div id="aLog" style="height:220px;overflow-y:auto;text-align:right"><p>أنا مساعد الموقع، اسألني 👋</p></div>
    <form id="aForm"><input id="aIn" placeholder="اكتب سؤالك" style="width:100%;box-sizing:border-box"></form>
  </div>`;
document.body.appendChild(box);

const get = id => document.getElementById(id);
get('aBtn').onclick = () => get('aBox').hidden = !get('aBox').hidden;

function say(text) {
  const p = document.createElement('p');
  p.textContent = text;
  get('aLog').appendChild(p);
  get('aLog').scrollTop = get('aLog').scrollHeight;
}

const clean = t => t.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[؟?]/g, '').trim();

async function cloud() {
  const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const a = await import(base + 'firebase-app.js');
  const f = await import(base + 'firebase-firestore.js');
  const app = a.getApps().length ? a.getApp() : a.initializeApp({
    apiKey: 'AIzaSyAH6P_r1t5zmFRMDnIitWJ-RI9POXLpnJQ',
    authDomain: 'brand-89e56.firebaseapp.com',
    projectId: 'brand-89e56',
    appId: '1:269827073404:web:6fd131b400bb6fc877f0f9'
  });
  return { f, db: f.getFirestore(app) };
}

const clean = t => t.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[؟?]/g, '').trim();

async function cloud() {
  const base = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const a = await import(base + 'firebase-app.js');
  const f = await import(base + 'firebase-firestore.js');
  const app = a.getApps().length ? a.getApp() : a.initializeApp({
    apiKey: 'AIzaSyAH6P_r1t5zmFRMDnIitWJ-RI9POXLpnJQ',
    authDomain: 'brand-89e56.firebaseapp.com',
    projectId: 'brand-89e56',
    appId: '1:269827073404:web:6fd131b400bb6fc877f0f9'
  });
  return { f, db: f.getFirestore(app) };
}

get('aForm').onsubmit = async e => {
  e.preventDefault();
  const q = get('aIn').value.trim().slice(0, 200);
  if (!q) return;
  get('aIn').value = '';
  say('👤 ' + q);
  const found = answers.find(([words]) => words.some(w => clean(q).includes(clean(w))));
  if (found) return say('🤖 ' + found[1]);
  try {
    const { f, db } = await cloud();
    const faq = await f.getDocs(f.collection(db, 'faq'));
    const hit = faq.docs.map(d => d.data()).find(d => clean(q).includes(clean(d.q)));
    if (hit) return say('🤖 ' + hit.a);
    await f.addDoc(f.collection(db, 'questions'), { q });
    say('🤖 لسه معرفش دي، سجلت سؤالك. ولو حاجة مضايقاك كلم حد كبير بتثق فيه.');
  } catch (err) { say('🤖 حصلت مشكلة، جرب تاني.'); }
};
