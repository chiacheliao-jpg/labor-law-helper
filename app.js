{
// ===== 介面文字（中文, 英文）=====
const UI = {
 name:['勞動法令諮詢','Labor Law Help'],skip:['跳到主要內容','Skip to content'],n_ask:['問答','Ask'],n_calc:['試算','Calculator'],n_letter:['回函','Reply letter'],n_laws:['法條','Laws'],n_about:['說明','About'],
 h1:['工作上的問題，從法條找答案','Taiwan labor law, answered from the law itself'],sub:['薪水、加班、休假、資遣、職災都能問，每個回答都附官方條文。','Ask about pay, overtime, leave, layoffs or injuries. Every answer shows its official source.'],
 q_label:['輸入勞動問題','Type a labor question'],q_ph:['例如：最低時薪是多少？','For example: What is the minimum hourly wage?'],send:['查詢','Search'],browse:['依主題找問題','Browse by topic'],
 calc_h:['權益試算','Calculator'],calc_p:['拉動滑桿或直接輸入數字，結果會立刻更新。金額是法定最低標準的估算。','Move a slider or type a number and the result updates at once. Amounts are estimates of the legal minimum.'],
 let_h:['陳情回函草稿','Draft a reply to a complaint'],let_p:['貼上陳情內容，系統會找出爭點、對應法條並產生草稿。內容只在你的瀏覽器處理，不會上傳。','Paste a complaint to find its issues, match the law and create a draft. The text stays in your browser and is not uploaded.'],let_l:['陳情內容','Complaint'],let_b:['產生草稿','Create draft'],let_demo:['換回範例','Use the example'],let_e:['草稿會出現在這裡','The draft will appear here'],
 laws_h:['法條查詢','Search the laws'],laws_q:['關鍵字或條號','Keyword or article number'],laws_ph:['例如：加班、第24條','For example: overtime, Article 24'],laws_l:['法規','Law'],more:['顯示更多','Show more'],
 foot:['生成式 AI 課程期末專案，不是政府網站。回答僅供參考，不具法律效力。','A generative AI course project, not a government website. For reference only, not legal advice.'],f1955:['勞動部 1955 專線','Ministry of Labor hotline 1955'],fmoj:['全國法規資料庫','Laws & Regulations Database'],
 asked:['你問的是','You asked'],why:['為什麼','Why'],tips:['可以怎麼做','What you can do'],src:['法規來源','Sources'],rel:['相關問題','Related questions'],copy:['複製回答','Copy answer'],copied:['已複製','Copied'],
 near:['沒有完全相符的回答，先列出最相近的問題和條文。','There is no exact answer, so here are the closest questions and articles.'],nearq:['你想問的是這些嗎？','Did you mean one of these?'],
 oos:['這個網站的資料裡找不到相關內容。','Nothing on this site matches your question.'],oos2:['這個網站可以回答工資、工時、休假、資遣、保險、職災、性別平等和勞資爭議的問題。請換個說法，或從下面的主題挑選。','This site covers pay, hours, leave, layoffs, insurance, injuries, gender equality and labor disputes. Try other words or pick a topic below.'],
 empty:['請先輸入問題','Type a question first'],mine:['依你提供的數字計算：','Based on your numbers: '],open:['在官方網站查看','View on the official site'],pend:['已公布，尚未施行的修正條文','Published amendment, not yet in force'],pendnote:['施行日期由行政院另外公布，施行前適用現行條文。','The start date will be set by the Executive Yuan. The current article applies until then.'],noen:['這一條沒有官方英譯，以下是中文。','No official English translation. The Chinese text is shown.'],
 switched:['已切換為中文','Switched to English'],loadfail:['法規資料載入失敗，請重新整理頁面。','The laws could not be loaded. Please refresh the page.'],
 sem:['正在準備語意比對，只有第一次需要等待','Preparing smart matching. This wait only happens once'],
 ai_h:['讓 AI 依條文重新說明','Have AI explain it from the articles'],ai_p:['AI 模型 Qwen3 會下載到你的瀏覽器執行，不用登入，問題也不會傳出去。第一次需要下載模型。速度看顯示卡，內建顯示卡要等一兩分鐘。','The Qwen3 AI model runs inside your browser. No sign-in, and your question is not sent anywhere. The first use downloads the model. Speed depends on the graphics card; integrated graphics may take a minute or two.'],ai_s:['較快，約 0.9 GB','Faster, about 0.9 GB'],ai_l:['較準，約 2.1 GB','More accurate, about 2.1 GB'],ai_no:['這個瀏覽器不支援在本機執行 AI，請改用電腦版 Chrome 或 Edge。上面的回答不受影響。','This browser cannot run AI locally. Use Chrome or Edge on a computer. The answer above is not affected.'],ai_load:['正在下載模型','Downloading the model'],ai_gen:['正在產生回答','Writing'],ai_warn:['以上由 AI 產生，可能有錯，請以條文為準。','Written by AI and may contain mistakes. Rely on the articles.'],ai_err:['AI 沒有順利啟動，可能是顯示卡記憶體不足。','The AI could not start. The graphics memory may be too small.'],ai_stop:['停止','Stop']
};
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
let lang = store.get('lang') || (/^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en');
const L = () => lang === 'en' ? 1 : 0, t = k => UI[k][L()], pick = a => a[L()];
const fmt = n => Math.round(n).toLocaleString('en-US');

// ===== 點擊反饋 =====
addEventListener('pointerdown', e => { const b = e.target.closest('button,nav a'); if (!b) return; const r = b.getBoundingClientRect(), s = el('span', null, 'rip'); if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; b.style.overflow = 'hidden'; s.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:${r.width * 2.2}px;height:${r.width * 2.2}px`; b.append(s); setTimeout(() => s.remove(), 520); });
let toastT; const toast = m => { $('toast').textContent = m; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 2000); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const tw = () => new Date().toLocaleTimeString('en-GB', {timeZone: 'Asia/Taipei', hour: '2-digit', minute: '2-digit'});
const tick = () => { $('c-time').textContent = tw(); };
const stamps = []; function stamp() { stamps.push(tw()); const g = $('stamps'); g.replaceChildren(); stamps.slice(-4).forEach((s, i) => { const x = document.createElementNS('http://www.w3.org/2000/svg', 'text'); x.setAttribute('x', 176); x.setAttribute('y', 83 + i * 24); x.textContent = s; g.append(x); }); }
async function copy(text, b) { try { await navigator.clipboard.writeText(text); } catch { const a = el('textarea', text); document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } b.classList.add('done'); b.firstChild.textContent = t('copied'); toast(t('copied')); setTimeout(() => { b.classList.remove('done'); b.firstChild.textContent = t('copy'); }, 1600); }
const btn = (text, cls, fn) => { const b = el('button', null, 'btn ' + cls); b.type = 'button'; b.append(el('span', text)); b.onclick = () => fn(b); return b; };

// ===== 檢索 =====
const SAME = [[/(?:被)?[炒抄]魷魚|開除|解雇|叫我走|fire了/g,'解僱'],[/薪資|工資|薪水|月薪|工錢/g,'薪水'],[/基本薪水|基本時薪/g,'最低薪水'],[/老闆|雇主|主管機關以外|慣老闆|店長/g,'公司'],[/特別休假|年假/g,'特休'],[/辭職|不幹|不做了|走人/g,'離職'],[/老婆|妻子/g,'太太'],[/產後|生小孩|生產|分娩/g,'生產'],[/放假|休假/g,'休假'],[/禮拜|星期/g,'週'],[/勞工保險/g,'勞保'],[/職業災害/g,'職災'],[/多少錢|多少/g,'多少'],[/可不可以|能不能|能否|是否/g,'可以']];
const isZh = s => /[一-鿿]/.test(s);
const STOP = new Set('a an the is are am was be been to of in on at for and or my me i you your it its do does did can could will would should if what when how much many with by from that this there have has had get as not no about'.split(' '));
const IRR = {salaries:'wage',salary:'wage',wages:'wage',pay:'wage',paid:'wage',paying:'wage',boss:'employer',company:'employer',manager:'employer',fired:'dismiss',fire:'dismiss',sacked:'dismiss',dismissed:'dismiss',dismissal:'dismiss',laid:'layoff',layoffs:'layoff',redundant:'layoff',vacation:'annual',holidays:'holiday',quit:'resign',quitting:'resign',leaving:'resign',resigning:'resign',resignation:'resign',pregnancy:'pregnant',hurt:'injury',injured:'injury',accident:'injury',female:'women',woman:'women',wife:'paternity',father:'paternity',dad:'paternity',ill:'sick',illness:'sick'};
const stem = w => IRR[w] || w.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1').replace(/(ing|ed)$/, '');
const tokens = s => { if (!isZh(s)) return (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter(w => !STOP.has(w)).map(stem); for (const [a, b] of SAME) s = s.replace(a, b); s = s.replace(/[\s，。、；：「」『』（）()！？!?,.;:\-—/]|請問|我想|想問|一下|什麼|怎麼|怎樣|如何|嗎|呢|我的|我|的|了|要|有/g, ''); return s.length < 2 ? [...s] : Array.from({length: s.length - 1}, (_, i) => s.slice(i, i + 2)); };
const count = a => { const m = new Map(); for (const x of a) m.set(x, (m.get(x) || 0) + 1); return m; };
function makeIndex(docs) {
  const tf = docs.map(d => count(tokens(d))), df = new Map(); for (const d of tf) for (const k of d.keys()) df.set(k, (df.get(k) || 0) + 1);
  const idf = k => Math.log((docs.length + 1) / ((df.get(k) || 0) + 1)) + 1, vec = m => { const v = new Map(); let s = 0; for (const [k, n] of m) { const x = n * idf(k); v.set(k, x); s += x * x; } s = Math.sqrt(s) || 1; for (const [k, x] of v) v.set(k, x / s); return v; };
  const vs = tf.map(vec), len = tf.map(d => [...d.values()].reduce((a, b) => a + b, 0)), avg = len.reduce((a, b) => a + b, 0) / docs.length || 1;
  return { cover: q => { const T = [...new Set(tokens(q))], all = T.reduce((a, k) => a + idf(k), 0) || 1; return Math.max(...tf.map(d => T.reduce((a, k) => a + (d.has(k) ? idf(k) : 0), 0))) / all; },
    cos: q => { const v = vec(count(tokens(q))); return vs.map(d => { let s = 0; for (const [k, x] of v) s += x * (d.get(k) || 0); return s; }); },
    bm: q => { const T = [...new Set(tokens(q))]; return tf.map((d, i) => T.reduce((a, k) => { const f = d.get(k) || 0; return f ? a + Math.log(1 + (docs.length - df.get(k) + .5) / (df.get(k) + .5)) * f * 2.2 / (f + 1.2 * (.25 + .75 * len[i] / avg)) : a; }, 0)); } };
}
const flat = k => QA.flatMap((x, i) => x[k].map(s => [i, s]));
const ZP = flat('zq'), EP = flat('eq'), zi = makeIndex(ZP.map(x => x[1])), ei = makeIndex(EP.map(x => x[1]));
const zb = makeIndex(QA.map(x => x.zq.join(' ') + ' ' + x.zh[0] + x.zh[1])), eb = makeIndex(QA.map(x => x.eq.join(' ') + ' ' + x.en[0] + ' ' + x.en[1]));
// 出現這些關鍵字時，加重對應的常見問題
const KEYS = [[/最低(時薪|工資|薪)|基本(工資|薪)|minimum (wage|pay|salary)/i,'minwage'],[/欠.{0,8}(薪|工資)|(薪水|薪資|工資).{0,6}(沒|未|晚|遲).{0,3}(給|發|入帳|付)|(沒|未|不)(給|發|付|領到).{0,4}(薪水|工資|薪資)|unpaid wage|(not|n't|late).{0,12}paid my|owes? me/i,'paylate'],[/(扣|罰).{0,4}(錢|薪|款|工資)|deduct|docked/i,'deduct'],[/加班費|overtime (pay|rate)/i,'overtime'],[/(休息日|週六|禮拜六|星期六|週末|saturday|weekend)/i,'restday'],[/(規定|強迫|強制|逼|拒絕|一定要|不想).{0,6}加班|責任制|(refuse|force|must|have to).{0,12}overtime/i,'refuseot'],[/颱風|地震|停班|typhoon|earthquake/i,'typhoon'],[/國定假日|過年|春節|勞動節|連假|public holiday|national holiday|lunar new year/i,'holiday'],[/(騎車|車禍|通勤|上下班|下班途中|上班途中).{0,12}(跌|摔|撞|傷|車禍|事故|職災)|commut/i,'commute'],[/健檢|體檢|健康檢查|health check|medical exam/i,'checkup'],[/過勞|(工作|上班|工地).{0,8}(受傷|跌倒|割傷|燙傷|燒傷|骨折)|職災|職業病|injur|hurt at work/i,'injury'],[/霸凌|(老闆|主管|同事).{0,4}(罵|羞辱|吼|排擠)|bull(y|ied)|yell/i,'bully'],[/性騷|摸我|harass/i,'harass'],[/簽.{0,6}(自願)?離職(書|單)?|裁員|資遣|laid off|layoff|redundan/i,'layoff'],[/資遣費|severance/i,'severance'],[/失業|unemploy/i,'unemployment'],[/派遣|dispatch|agency work|temp agency/i,'dispatch'],[/(夜班|輪班|大夜).{0,3}(津貼|加給|加成)|(night|shift) (allowance|premium)/i,'nightpay'],[/遷廠|調職|調(到|去|動)|外縣市|transfer|relocat/i,'transfer'],[/產假|maternity/i,'maternity'],[/陪產|paternity/i,'paternity'],[/育嬰|parental leave|留職停薪/i,'parental'],[/生理假|menstrual|period leave/i,'period'],[/(懷孕|pregnan).{0,10}(解僱|開除|資遣|離職|走|fire|dismiss|quit)|(fire|dismiss).{0,14}pregnan/i,'pregnantfire'],[/特休|特別休假|(?<![一兩二三半幾])年假|annual leave|vacation/i,'annual'],[/病假|sick leave|call in sick/i,'sick'],[/試用期|probation/i,'probation'],[/勞保(年金|老年)|old-age/i,'oldage'],[/(沒|未|不).{0,4}(勞保|投保|保險)|勞保.{0,4}(沒|未|嗎)|enrol|not insured/i,'insure'],[/護照|移工|外勞|migrant|passport/i,'migrant'],[/工讀|打工|兼職|part.?time/i,'parttime'],[/檢舉|申訴|1955|report my (boss|employer|company)/i,'complain'],[/(離職|辭職).{0,6}(多久|幾天|提前|預告)|resign|quit my job/i,'resign'],[/開除|炒魷魚|不用來了|\bfired\b/i,'fired'],[/獎金|年終|bonus/i,'bonus'],[/減薪|降薪|pay cut|cut my (pay|salary)/i,'paycut'],[/離職證明|服務證明|certificate/i,'certificate'],[/曖昧|騷擾|吃豆腐|黃色笑話|flirt/i,'harass'],[/(摔|跌|撞|割|壓|燙)(斷|傷)|斷(腿|手|指)|broke my|broken (arm|leg)/i,'injury'],[/(爸爸|老公|先生|配偶).{0,8}(休|假)|newborn|\bdad\b/i,'paternity'],[/(訓練|培訓)費|綁約|training (cost|fee)|for training/i,'minservice'],[/照顧.{0,6}(歲|小孩|嬰兒).{0,10}|請.{0,2}(一|兩|半)年假/,'parental'],[/逼退|強制退休|force.{0,10}retire/i,'retire'],[/面試官?.{0,4}(問|說)|歧視|interviewer|discriminat/i,'discrim'],[/連(續)?(上|工作)?.{0,2}[七八九十\d]+.{0,2}天|days (straight|in a row)/i,'sunday'],[/休息.{0,4}分鐘|午休|lunch|\bbreak\b/i,'break'],[/家人.{0,4}(生病|住院)|(爸|媽|小孩|孩子).{0,3}(生病|住院|發燒)|(mother|father|child|kid|son|daughter).{0,10}(sick|hospital)/i,'personal'],[/不用來|not to come back|losing money/i,'layoff'],[/曠職|曠工|直接不去|no.?show/i,'fired'],[/薪資(單|條|明細)|payslip|pay slip/i,'payslip']];
function matchQA(q) {   // 和每種問法比相似度，再加上和整段回答的相似度
  const z = isZh(q), P = z ? ZP : EP, s = (z ? zi : ei).cos(q), b = (z ? zb : eb).cos(q), best = QA.map(() => 0);
  P.forEach(([i], k) => { const v = s[k] > .97 ? 2 : s[k]; if (v > best[i]) best[i] = v; });
  const key = new Set(KEYS.filter(k => k[0].test(q)).map(k => k[1])), f = facts(q); if (f.w && f.w < 1000 || f.s && f.s < MIN.m || f.s && /合法|最低|太低|夠|legal|enough|low/i.test(q)) key.add('minwage');
  return best.map((x, i) => ({x: QA[i], key: key.has(QA[i].id), s: Math.min(x > 1 ? 1.5 : 1, .75 * x + .25 * Math.min(1, b[i] * 2) + (key.has(QA[i].id) ? .32 : 0))})).sort((a, b) => b.s - a.s);
}
const WORK = /薪|工作|上班|下班|公司|老闆|雇主|主管|同事|勞|員工|職|資遣|離職|解僱|開除|加班|休假|請假|特休|退休|打工|工讀|面試|工會|仲裁|調解|1955|work|job|employ|boss|wage|salary|pay|leave|overtime|fire|resign|labor|labour|union|pension|insur|injur|contract|shift|dismiss/i;
let LAW = [], lawById = new Map(), META = new Map(), EN = null, li = null, lie = null;
function searchLaw(q, n = 5) { const idx = isZh(q) ? li : lie; if (!idx) return []; if (idx.cover(q) < .4) return []; return idx.bm(q).map((s, i) => [s, i]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => LAW[x[1]].id); }

// ===== 從問題裡讀出數字，直接算給使用者看 =====
const CN = {半:.5,一:1,二:2,兩:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10};
const num = s => { if (s == null) return null; s = s.replace(/,/g, ''); if (/^[\d.]+$/.test(s)) return +s; if (/^十./.test(s)) return 10 + CN[s[1]]; return CN[s] ?? null; };
const N = '(\\d[\\d,]*(?:\\.\\d+)?|十[一二三四五六七八九]|[一二兩三四五六七八九十])';
function facts(q) {
  let m, y = null, s = null, h = null, w = null;
  if (/半年|half a year/i.test(q)) y = .5; else if (m = q.match(new RegExp(N + '\\s*年(半)?(?:[又零]?' + N + '個月)?'))) { y = num(m[1]) + (m[2] ? .5 : 0) + (m[3] ? num(m[3]) / 12 : 0); } else if (m = q.match(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?)/i)) y = +m[1]; else if (m = q.match(new RegExp(N + '\\s*(?:個月|months?)'))) y = num(m[1]) / 12;
  if (y > 60) y = null;
  if (m = q.match(/(?:時薪|[一每]個?小時|hourly|an hour|per hour)\D{0,8}(\d{2,4})|(\d{2,4})\D{0,14}(?:an hour|per hour|hourly)/i)) w = +(m[1] || m[2]);
  if (m = q.match(/([一二兩三四五六七八九])萬([一二三四五六七八九])?千?/)) s = CN[m[1]] * 10000 + (m[2] ? CN[m[2]] * 1000 : 0); else if (m = q.match(/(\d+(?:\.\d+)?)\s*萬/)) s = m[1] * 10000; else if (m = q.match(/(?:月薪|薪水|月領|salary|monthly|earn)\D{0,12}(\d[\d,]{4,})/i)) s = num(m[1]);
  if (m = q.match(new RegExp(N + '\\s*(?:個)?(?:小時|鐘頭|hours?|hrs?)', 'i'))) h = num(m[1]);
  return {y, s, h, w};
}
const leave = y => y < .5 ? 0 : y < 1 ? 3 : y < 2 ? 7 : y < 3 ? 10 : y < 5 ? 14 : y < 10 ? 15 : Math.min(15 + Math.floor(y) - 9, 30);
const notice = y => y < .25 ? 0 : y < 1 ? 10 : y < 3 ? 20 : 30;
const sevM = (y, old) => old ? y : Math.min(y * .5, 6);
const otPay = (r, h) => Math.min(h, 2) * r * 4 / 3 + Math.max(Math.min(h - 2, 2), 0) * r * 5 / 3;
const rdPay = (r, h) => Math.min(h, 2) * r * 4 / 3 + Math.max(Math.min(h - 2, 6), 0) * r * 5 / 3 + Math.max(Math.min(h - 8, 4), 0) * r * 8 / 3;
function personal(id, q) {
  const f = facts(q), e = L(), y = f.y == null ? null : +f.y.toFixed(2), r = f.w || (f.s ? f.s / 240 : null);
  if (y != null && (id === 'annual' || id === 'unusedleave')) return e ? `with ${y} years of service you get ${leave(f.y)} days of annual leave.` : `年資 ${y} 年，特休 ${leave(f.y)} 天。`;
  if (y != null && ['notice', 'severance', 'layoff'].includes(id)) { const k = +sevM(f.y).toFixed(2), a = f.s ? (e ? ` (about NT$${fmt(f.s * k)})` : `（約 ${fmt(f.s * k)} 元）`) : ''; return e ? `with ${y} years of service, ${notice(f.y)} days’ notice and severance pay of ${k} months’ average wage${a}.` : `年資 ${y} 年，預告期間 ${notice(f.y)} 天，新制資遣費 ${k} 個月平均工資${a}。`; }
  if (y != null && id === 'resign') return e ? `with ${y} years of service you give ${notice(f.y)} days’ notice.` : `年資 ${y} 年，離職要在 ${notice(f.y)} 天前預告。`;
  if (id === 'restday' && f.h) { if (r) return e ? `${f.h} hours on a rest day adds about NT$${fmt(rdPay(r, f.h))}.` : `休息日出勤 ${f.h} 小時，另外加給約 ${fmt(rdPay(r, f.h))} 元。`; const k = +rdPay(1, Math.min(f.h, 12)).toFixed(2); return e ? `${f.h} hours on a rest day adds ${k} times your hourly wage.` : `休息日出勤 ${f.h} 小時，另外加給平日時薪的 ${k} 倍。`; }
  if (id === 'overtime' && f.h && f.h <= 4) { if (r) return e ? `${f.h} hours of weekday overtime pays about NT$${fmt(otPay(r, f.h))}.` : `平日加班 ${f.h} 小時，加班費約 ${fmt(otPay(r, f.h))} 元。`; const k = +otPay(1, f.h).toFixed(2); return e ? `${f.h} hours of weekday overtime pays ${k} times your hourly wage.` : `平日加班 ${f.h} 小時，加班費是平日時薪的 ${k} 倍。`; }
  if ((id === 'minwage' || id === 'parttime') && f.w) return f.w < MIN.h ? (e ? `NT$${f.w} an hour is NT$${MIN.h - f.w} below the minimum of NT$${MIN.h}.` : `時薪 ${f.w} 元比最低時薪 ${MIN.h} 元少 ${MIN.h - f.w} 元，低於法定標準。`) : (e ? `NT$${f.w} an hour meets the minimum of NT$${MIN.h}.` : `時薪 ${f.w} 元，符合最低時薪 ${MIN.h} 元。`);
  if (id === 'minwage' && f.s) return f.s < MIN.m ? (e ? `NT$${fmt(f.s)} a month is below the minimum of NT$${fmt(MIN.m)} for full-time work.` : `月薪 ${fmt(f.s)} 元低於全時工作的最低工資 ${fmt(MIN.m)} 元。`) : (e ? `NT$${fmt(f.s)} a month meets the minimum of NT$${fmt(MIN.m)}.` : `月薪 ${fmt(f.s)} 元，符合最低工資 ${fmt(MIN.m)} 元。`);
  return '';
}

// ===== 條文 =====
const artName = id => { const [c, ...n] = id.split('-'), m = META.get(c); return lang === 'en' ? `${m.en}, Article ${n.join('-')}` : `${m.zh} 第${n.join('-')}條`; };
function lawItem(id, open, hl) {
  const d = el('details'), s = el('summary'); d.open = !!open;
  if (id[0] === '@') { const x = DOCS[id], v = x[lang]; s.append(el('b', v[1]), el('small', v[0])); d.append(s, el('p', v[2], 'law'), link(x.url)); return d; }
  const r = lawById.get(id), [c, ...n] = id.split('-'), txt = lang === 'en' ? EN?.get(id) : r.t, body = txt || r.t;
  s.append(el('b', artName(id)), el('small', (body || r.p).replace(/\s+/g, ' ').slice(0, lang === 'en' ? 95 : 46) + '…')); d.append(s);
  const fill = () => { if (d.dataset.f) return; d.dataset.f = 1;
    if (lang === 'en' && !txt) d.append(el('p', t('noen'), 'note'));
    if (body) { const p = el('p', null, 'law'); if (hl && body.toLowerCase().includes(hl.toLowerCase())) { let i = 0, k; const lo = body.toLowerCase(), h = hl.toLowerCase(); while ((k = lo.indexOf(h, i)) >= 0) { p.append(body.slice(i, k), el('mark', body.slice(k, k + h.length))); i = k + h.length; } p.append(body.slice(i)); } else p.textContent = body; d.append(p); }
    if (r.p) { const b = el('div', null, 'pend'); b.append(el('b', t('pend')), el('p', t('pendnote'), 'law'), el('p', r.p, 'law')); d.append(b); }
    d.append(link(`https://law.moj.gov.tw/${lang === 'en' ? 'ENG/' : ''}LawClass/LawSingle.aspx?pcode=${c}&flno=${n.join('-')}`)); };
  if (open) fill(); d.ontoggle = fill; return d;
}
function link(u) { const p = el('p', null, 'law'), a = el('a', t('open')); a.href = u; a.target = '_blank'; a.rel = 'noopener'; p.append(a); return p; }
const loadEN = () => loadEN.p ||= fetch('laws-en.json').then(r => r.json()).then(a => { EN = new Map(a.map(x => [x.id, x.t])); lie = makeIndex(LAW.map(r => (EN.get(r.id) || '') + ' ' + META.get(r.id.split('-')[0]).en)); });

// ===== 問答畫面 =====
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#ff6a2b"/><path d="M7 12.5l3.4 3.4L17 9" fill="none" stroke="#17191f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
let last = null, busy = false;
const chip = (x, i = 0) => { const b = el('button', (lang === 'en' ? x.eq : x.zq)[i] + (lang === 'en' ? '?' : '？'), 'chip'); b.type = 'button'; b.onclick = () => ask(b.textContent); return b; };
function figures(x) {
  const f = x.figs === 'mw' ? [[AFTER27 ? '每月' : '現在，每月', AFTER27 ? 'Per month' : 'Now, per month', `${fmt(MIN.m)} 元|NT$${fmt(MIN.m)}`], [AFTER27 ? '每小時' : '現在，每小時', AFTER27 ? 'Per hour' : 'Now, per hour', `${MIN.h} 元|NT$${MIN.h}`], ...(AFTER27 ? [] : [['2027 年起，每月', 'From 2027, per month', '30,900 元|NT$30,900'], ['2027 年起，每小時', 'From 2027, per hour', '205 元|NT$205']])] : x.figs;
  if (!f) return null; const g = el('div', null, f.length === 4 ? 'figs four' : 'figs'); for (const [z, e, v] of f) { const d = el('div'), p = v.split('|'); d.append(el('span', lang === 'en' ? e : z), el('b', p[L()] ?? p[0])); g.append(d); } return g;
}
function render() {
  const box = $('res'); box.replaceChildren(); if (!last) return; const {q, top, ranked, refs, kind} = last;
  const sheet = el('div', null, 'sheet'), main = el('div'), side = el('aside', null, 'src'); sheet.append(main); box.append(sheet);
  main.append(el('p', `${t('asked')}：${q}`.replace('：', lang === 'en' ? ': ' : '：'), 'asked'));
  if (kind === 'oos') { main.append(el('p', t('oos'), 'big'), el('p', t('oos2'))); return; }
  if (kind === 'qa') {
    const a = top[lang], mine = personal(top.id, q); main.append(el('p', a[0], 'big'));
    if (mine) main.append(el('p', t('mine') + mine, 'mine')); const f = figures(top); if (f) main.append(f);
    main.append(el('h3', t('why')), el('p', a[1]), el('h3', t('tips'))); const u = el('ul', null, 'tips'); for (const s of a[2]) { const l = el('li'); l.innerHTML = CHECK; l.append(el('span', s)); u.append(l); } main.append(u);
    const r = el('div', null, 'row'); r.append(btn(t('copy'), 'ghost', b => copy([q, a[0], mine && t('mine') + mine, a[1], ...a[2].map(s => '- ' + s), t('src') + (lang === 'en' ? ': ' : '：') + refs.map(i => i[0] === '@' ? DOCS[i][lang][1] : artName(i)).join(lang === 'en' ? '; ' : '、')].filter(Boolean).join('\n'), b))); main.append(r);
  } else { main.append(el('p', t('near'), 'big')); }
  const rel = ranked.filter(r => r.x !== top && (kind !== 'qa' ? r.s > .08 : r.x.cat === top.cat || r.s > .2)).slice(0, 4);
  if (rel.length) { main.append(el('h3', t(kind === 'qa' ? 'rel' : 'nearq'))); const d = el('div', null, 'rel'); rel.forEach(r => d.append(chip(r.x))); main.append(d); }
  main.append(aiBox(q, refs, mineText(top, q)));
  side.append(el('h2', t('src'))); refs.forEach((i, k) => side.append(lawItem(i, k === 0))); sheet.append(side);
}
const mineText = (x, q) => x ? personal(x.id, q) : '';
// ===== 語意比對：小型向量模型在瀏覽器裡執行，讓口語問法也能對到主題 =====
const EMB = {zh: ['Xenova/bge-small-zh-v1.5', 'cls'], en: ['Xenova/all-MiniLM-L6-v2', 'mean']}, sem = {};
const sig = P => { let h = 7; for (const c of P.map(x => x[1]).join('|')) h = (h * 31 + c.codePointAt(0)) >>> 0; return h; };
const loadSem = l => sem[l] ||= (async () => {
  const tf = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.6/+esm'), P = l === 'zh' ? ZP : EP;
  const pipe = await tf.pipeline('feature-extraction', EMB[l][0], {dtype: 'q8', device: 'wasm'}), run = async a => (await pipe(a, {pooling: EMB[l][1], normalize: true})).tolist();
  let V = null; try { const j = await fetch(`vec-${l}.json`).then(r => r.ok ? r.json() : null); if (j && j.sig === sig(P)) { const u = Uint8Array.from(atob(j.d), c => c.charCodeAt(0)), a = new Int8Array(u.buffer); V = P.map((_, i) => Array.from(a.subarray(i * j.n, (i + 1) * j.n), x => x / 127)); } } catch {}
  if (!V) { V = []; for (let i = 0; i < P.length; i += 24) V.push(...await run(P.slice(i, i + 24).map(x => x[1]))); }   // 修改過問答時，現場重新計算
  return {V, P, run, async topics(q) { const [v] = await run([q]), best = QA.map(() => 0); V.forEach((d, k) => { let s = 0; for (let j = 0; j < d.length; j++) s += d[j] * v[j]; if (s > best[P[k][0]]) best[P[k][0]] = s; }); return best; }};
})().catch(e => { console.warn('semantic model unavailable', e); sem[l] = null; return null; });
const LIM = {zh: [.5, .35, .58, .70], en: [.22, .6, .42, .48]};   // 正規化起點、範圍、無關門檻、直接回答門檻

function resolve(q, cos) {
  let ranked = matchQA(q); if (/健保|health insurance/i.test(q) && !/勞保|勞健保|沒|投保/.test(q)) return {q, kind: 'oos', ranked, refs: []}; const l = isZh(q) ? 'zh' : 'en', [lo, span, off, ok] = LIM[l], at = new Map(QA.map((x, i) => [x, i]));
  const direct = ranked[0].s >= .6;
  if (cos && !direct) ranked = ranked.map(r => { const c = cos[at.get(r.x)]; return {...r, c, s: .4 * r.s + .65 * Math.max(0, Math.min(1, (c - lo) / span)) + (r.key ? .15 : 0)}; }).sort((a, b) => b.s - a.s);
  const b = ranked[0], n2 = ranked[1], close = n2.s > b.s - .05 && !(b.key && !n2.key), hit = direct || !close && (cos ? b.s >= .42 && (b.c >= ok || b.key) : b.s >= .36);
  if (hit) return {q, kind: 'qa', top: b.x, ranked, refs: b.x.refs};
  const law = searchLaw(q), top = cos ? Math.max(...cos) : 0, related = cos ? top >= off : WORK.test(q) && b.s >= .1;
  if (!related && !(law.length && WORK.test(q))) return {q, kind: 'oos', ranked, refs: []};
  return {q, kind: 'law', top: null, ranked, refs: law.length ? law : [...new Set(ranked.slice(0, 3).map(r => r.x.refs[0]))]};
}async function ask(q) {
  q = q.trim(); if (busy) return; if (!q) { toast(t('empty')); $('q').focus(); return; }
  if (!LAW.length) { toast(t('loadfail')); return; }
  const want = isZh(q) ? 'zh' : /[a-z]{3}/i.test(q) ? 'en' : lang; if (want !== lang) { setLang(want); toast(t('switched')); }
  busy = true; $('q').value = q; $('b-ask').classList.add('busy'); $('clock').classList.add('punch'); stopAI();
  try { await Promise.all([wait(420), lang === 'en' ? loadEN() : 0]); let cos = null; if (matchQA(q)[0].s < .6) { const l = isZh(q) ? 'zh' : 'en', slow = setTimeout(() => toast(t('sem')), 1200); const m = await Promise.race([loadSem(l), wait(15000)]); clearTimeout(slow); if (m) cos = await m.topics(q); } stamp(); last = resolve(q, cos); render(); $('res').scrollIntoView({block: 'start'}); }
  catch (e) { console.error(e); toast(t('loadfail')); }
  busy = false; $('b-ask').classList.remove('busy'); $('clock').classList.remove('punch');
}

// ===== AI：Qwen3 在使用者的瀏覽器裡執行（WebLLM），不需要登入或金鑰 =====
const MODELS = {s: 'Qwen3-1.7B-q4f16_1-MLC', l: 'Qwen3-4B-q4f16_1-MLC'};
let engine = null, loaded = '', running = 0;
const stopAI = () => { running++; engine?.interruptGenerate?.(); };
const SYS = {zh: '你是臺灣勞動法令諮詢助理，用臺灣正體中文回答。只能根據提供的參考資料回答，不可編造條文或數字；資料沒有提到的，就說「法規未明確規定」。條文列出的多個情形，通常符合其中一項就成立。結果取決於事實時，說明要看哪些條件。先用一到兩句話直接回答，再用兩到三句話說明原因並寫出法規名稱與條號，最後給兩點建議。不要使用 Markdown。', en: 'You are a Taiwan labor law assistant. Answer in plain English, using only the reference material given. Never invent articles or numbers; if the material does not cover something, say the law does not clearly say. Answer directly in one or two sentences, then give the reason in two or three sentences naming the law and article, then two suggestions. Do not use Markdown.'};
function aiBox(q, refs, mine) {
  const d = el('div', null, 'ai'); d.append(el('h3', t('ai_h')), el('p', t('ai_p'), 'note')); const r = el('div', null, 'row'), out = el('div');
  for (const k of ['s', 'l']) r.append(btn(t('ai_' + k), 'ghost', b => runAI(k, b, out, q, refs, mine))); d.append(r, out); return d;
}
async function runAI(k, b, out, q, refs, mine) {
  const me = ++running; out.replaceChildren(); if (!navigator.gpu || !(await navigator.gpu.requestAdapter().catch(() => null))) { out.append(el('p', t('ai_no'), 'warn')); return; }
  const st = el('p', t('ai_load'), 'note'), bar = el('div', null, 'bar'), i = el('i'), txt = el('p', null, 'txt'); bar.append(i); out.append(st, bar, txt); b.classList.add('busy');
  try {
    const lib = await import('https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/+esm');
    const conv = lang === 'zh' ? await import('https://cdn.jsdelivr.net/npm/opencc-js@1.0.5/+esm').then(m => (m.default?.Converter || m.Converter)({from: 'cn', to: 'tw'})).catch(() => null) : null;
    if (loaded !== k) { if (engine) await engine.unload(); engine = await lib.CreateMLCEngine(MODELS[k], {initProgressCallback: p => { i.style.width = Math.round(p.progress * 100) + '%'; st.textContent = `${t('ai_load')} ${Math.round(p.progress * 100)}%`; }}, {context_window_size: 4096}); loaded = k; }
    if (me !== running) return; bar.remove(); st.textContent = t('ai_gen');
    const x = last.top, ctx = refs.slice(0, 4).map(id => id[0] === '@' ? DOCS[id][lang].slice(1).join('：') : `[${artName(id)}] ${((lang === 'en' ? EN.get(id) : 0) || lawById.get(id).t).replace(/\s+/g, ' ').slice(0, lang === 'en' ? 900 : 380)}`).join('\n');
    const user = lang === 'en' ? `Reference material:\n${x ? x.en[0] + ' ' + x.en[1] + '\n' : ''}${mine ? 'Calculated: ' + mine + '\n' : ''}${ctx}\n\nQuestion: ${q}` : `參考資料：\n${x ? x.zh[0] + x.zh[1] + '\n' : ''}${mine ? '系統算好的數字：' + mine + '\n' : ''}${ctx}\n\n問題：${q}`;
    await engine.resetChat(); const s = await engine.chat.completions.create({messages: [{role: 'system', content: SYS[lang]}, {role: 'user', content: user}], temperature: .2, max_tokens: 500, stream: true, extra_body: {enable_thinking: false}}); let a = '';
    for await (const c of s) { if (me !== running) break; a += c.choices[0]?.delta?.content || ''; const v = a.replace(/<think>[\s\S]*?(<\/think>|$)/g, '').replace(/[*#]/g, '').trim(); txt.textContent = conv ? conv(v).replace(/僱主/g, '雇主').replace(/台灣/g, '臺灣') : v; }
    st.textContent = t('ai_warn');
  } catch (e) { console.error(e); bar.remove(); st.textContent = t('ai_err'); st.className = 'warn'; loaded = ''; engine = null; }
  b.classList.remove('busy');
}

// ===== 主題瀏覽 =====
let cat = 'pay';
function browse() {
  $('cats').replaceChildren(...Object.entries(CATS).map(([k, v]) => { const b = el('button', pick(v), 'chip'); b.type = 'button'; b.setAttribute('aria-pressed', k === cat); b.onclick = () => { cat = k; browse(); }; return b; }));
  $('qs').replaceChildren(...QA.filter(x => x.cat === cat).map(x => { const b = chip(x); b.className = ''; return b; }));
  $('quick').replaceChildren(...['minwage', 'restday', 'annual', 'layoff', 'commute'].map(i => chip(QA.find(x => x.id === i))));
}

// ===== 試算 =====
const V = {sal: 36000, yr: 2.5, wd: 2, rd: 4, old: false};
const F = [['sal', ['月薪（元）', 'Monthly wage (NT$)'], 20000, 150000, 100], ['yr', ['年資（年）', 'Years of service'], 0, 40, .5], ['wd', ['平日加班（小時）', 'Weekday overtime (hours)'], 0, 4, .5], ['rd', ['休息日出勤（小時）', 'Rest-day work (hours)'], 0, 12, .5]];
function calcUI() {
  $('inputs').replaceChildren(...F.map(([k, lab, a, z, st]) => { const d = el('div', null, 'field'), l = el('label', pick(lab)), n = el('input'), r = el('input'); n.type = 'number'; n.id = 'n-' + k; l.htmlFor = n.id; r.type = 'range'; r.setAttribute('aria-label', pick(lab)); for (const i of [n, r]) { i.min = a; i.max = z; i.step = st; i.value = V[k]; } n.min = k === 'sal' ? 1 : 0; n.step = 'any'; n.oninput = () => { V[k] = n.value === '' ? NaN : +n.value; r.value = V[k]; calc(); }; r.oninput = () => { V[k] = +r.value; n.value = r.value; calc(); }; d.append(l, n, r); return d; }),
   (() => { const d = el('div'), s = el('div', null, 'seg'); d.append(el('label', pick(['資遣費制度', 'Severance system'])), s); [[false, ['新制（94 年 7 月起）', 'New (since July 2005)']], [true, ['舊制', 'Old']]].forEach(([v, n]) => { const b = el('button', pick(n)); b.type = 'button'; b.setAttribute('aria-pressed', V.old === v); b.onclick = () => { V.old = v; calcUI(); }; s.append(b); }); return d; })());
  calc();
}
function calc() {
  const o = $('outs'), {sal: s, yr: y, wd, rd} = V, e = L(); o.replaceChildren();
  if (!(s > 0 && y >= 0 && y <= 60 && wd >= 0 && wd <= 4 && rd >= 0 && rd <= 12)) { o.append(el('p', e ? 'Enter a wage above 0, 0 to 60 years, 0 to 4 weekday hours and 0 to 12 rest-day hours.' : '請輸入大於 0 的月薪、0 到 60 年的年資、平日加班 0 到 4 小時、休息日出勤 0 到 12 小時。', 'warn')); return; }
  const r = s / 240, a = otPay(r, wd), b = rdPay(r, rd), m = sevM(y, V.old), $$ = n => e ? 'NT$' + fmt(n) : fmt(n) + ' 元';
  const out = (h, v, n) => { const d = el('div', null, 'out'); d.append(el('h3', h), el('b', v), el('small', n)); return d; };
  o.append(out(e ? 'Overtime pay' : '加班費合計', $$(a + b), e ? `Weekday ${$$(a)}, rest day ${$$(b)}. Hourly wage ${$$(r)} (monthly wage ÷ 30 ÷ 8). Labor Standards Act, Article 24` : `平日 ${$$(a)}，休息日 ${$$(b)}。每小時 ${+r.toFixed(1)} 元（月薪 ÷ 30 ÷ 8）。勞動基準法第24條`));
  const g = el('div', null, 'trio'); g.append(out(e ? 'Severance pay' : '資遣費', $$(s * m), e ? `${+m.toFixed(2)} months’ average wage` : `${+m.toFixed(2)} 個月平均工資，${V.old ? '勞動基準法第17條' : '勞工退休金條例第12條'}`), out(e ? 'Annual leave' : '特別休假', e ? leave(y) + ' days' : leave(y) + ' 天', e ? 'Labor Standards Act, Article 38' : '勞動基準法第38條'), out(e ? 'Layoff notice' : '資遣預告', e ? notice(y) + ' days' : notice(y) + ' 天', e ? 'Labor Standards Act, Article 16' : '勞動基準法第16條'), out(e ? 'Employer pension' : '雇主每月提繳勞退', $$(s * .06), e ? 'At least 6%, estimated from your wage' : '至少 6%，以月薪估算')); o.append(g);
  if (s < MIN.m) o.append(el('p', e ? `This wage is below the full-time minimum of NT$${fmt(MIN.m)} a month.` : `月薪低於全時工作的最低工資 ${fmt(MIN.m)} 元，可能違反最低工資法第5條。`, 'warn'));
}

// ===== 回函 =====
const DEMO = ['我在一家餐廳工作三年，月薪三萬二。老闆每週都要我們週六來上班但都沒有給加班費，上個月我提出要求後，他就說業務緊縮要資遣我，而且只給我一個禮拜的時間，也不給資遣費。請問這樣合法嗎？'];
const UNIT = {end: ['勞動關係司', 'Department of Employment Relations'], ins: ['勞動保險司或勞動福祉退休司', 'Department of Labor Insurance or Department of Labor Welfare and Retirement'], safe: ['職業安全衛生署', 'Occupational Safety and Health Administration']};
async function letter() {
  const s = $('pet').value.trim(); if (s.length < 10) { toast(pick(['請貼上至少 10 個字', 'Enter at least 10 characters'])); $('pet').focus(); return; }
  const b = $('b-let'); b.classList.add('busy'); await Promise.all([wait(450), lang === 'en' ? loadEN() : 0]); b.classList.remove('busy');
  const zh = isZh(s), hit = zh ? ISSUES.filter(x => x.re.test(s)).slice(0, 6) : [], r = matchQA(s), n = '一二三四五六七八九十', box = $('lout'); box.replaceChildren();
  const c = {}; (hit.length ? s.split(/[。，！？；\n]/).filter(x => x.length > 4).map(x => matchQA(x)[0]).filter(x => x.s > .3) : r.slice(0, 1)).forEach(x => c[x.x.cat] = (c[x.x.cat] || 0) + x.s);
  const k = Object.keys(c).sort((a, b) => c[b] - c[a])[0] || r[0].x.cat, own = r.filter(x => x.s > .22).slice(0, 3).map(x => x.x);
  if (!hit.length && !own.length) { box.append(el('div', pick(['找不到和勞動法令有關的爭點，請補充雇主做了什麼、時間和金額。', 'No labor law issue was found. Add what the employer did, when, and any amounts.']), 'empty')); return; }
  const pts = hit.length ? hit.map(x => x[lang]) : own.map(x => x[lang][1]), refs = [...new Set(hit.length ? hit.flatMap(x => x.refs) : own.flatMap(x => x.refs))].filter(i => i[0] === '@' || lawById.has(i));
  const txt = lang === 'en' ? [`Subject: Your complaint about ${CATS[k][1].toLowerCase()}`, '', '1. This letter replies to your complaint.', ...pts.map((p, i) => `${i + 2}. ${p}`), `${pts.length + 2}. If the employer has broken labor law, please send your evidence to the labor authority where the workplace is located, or call the 1955 hotline.`] : [`主旨：有關臺端陳情${CATS[k][0]}乙案，復如說明，請查照。`, '說明：', '一、復臺端陳情事項。', ...pts.map((p, i) => `${n[i + 1]}、${p}`), `${n[pts.length + 1]}、如雇主確有違反勞動法令情事，請檢具相關事證向事業單位所在地之勞工主管機關申訴，或撥打 1955 勞工諮詢申訴專線洽詢。`];
  const tags = el('div', null, 'tagrow'), f = facts(s); tags.append(el('span', pick(CATS[k])), el('span', pick(UNIT[k] || ['勞動條件及就業平等司', 'Department of Labor Standards and Equal Employment']))); if (f.y) tags.append(el('span', lang === 'en' ? `${+f.y.toFixed(1)} years of service` : `年資 ${+f.y.toFixed(1)} 年`)); if (f.s) tags.append(el('span', lang === 'en' ? `NT$${fmt(f.s)} a month` : `月薪 ${fmt(f.s)} 元`));
  const p = el('div', null, 'paper'), a = el('textarea'); a.value = txt.join('\n'); a.setAttribute('aria-label', t('let_h')); p.append(a); const row = el('div', null, 'row'); row.append(btn(t('copy').replace('回答', '草稿').replace('answer', 'draft'), '', b => copy(a.value, b)));
  box.append(tags, p, row, el('p', pick(['草稿可以直接修改。事實還沒有查證，寄出前要由承辦人核對。', 'You can edit the draft. The facts have not been checked, so an officer must review it first.']), 'note'), el('h3', t('src'))); refs.forEach(i => box.append(lawItem(i))); a.style.height = a.scrollHeight + 10 + 'px';
  if (innerWidth < 821) box.scrollIntoView();
}

// ===== 法條查詢 =====
let shown = 20;
function lawOptions() { const v = $('ll').value; $('ll').replaceChildren(...[['', pick(['全部法規', 'All laws'])], ...[...META.values()].map(m => [m.code, m[lang]])].map(([c, n]) => { const o = el('option', n); o.value = c; return o; })); $('ll').value = v; }
async function lawList() {
  if (!LAW.length) return; if (lang === 'en') await loadEN(); const q = $('lq').value.trim(), c = $('ll').value, m = q.match(/^(?:第|article|art\.?)?\s*(\d+(?:-\d+)?)\s*條?$/i);
  let r = LAW.filter(x => !c || x.id.startsWith(c + '-')), terms = [q]; if (isZh(q)) for (const g of [['加班', '延長工作時間', '延長勞工'], ['特休', '特別休假'], ['時薪', '最低工資'], ['薪水', '工資'], ['病假', '傷病假'], ['開除', '解僱', '終止契約'], ['資遣', '資遣費'], ['基本工資', '最低工資'], ['勞退', '退休金']]) if (g.includes(q)) terms = g;
  if (m) r = r.filter(x => x.id.endsWith('-' + m[1]) && x.id.split('-').slice(1).join('-') === m[1]); else if (q) r = r.filter(x => { const s = ((lang === 'en' && !isZh(q) ? EN.get(x.id) : x.t + (x.p || '')) || '').toLowerCase(); return terms.some(k => s.includes(k.toLowerCase())); });
  $('lc').textContent = lang === 'en' ? `${r.length} articles found` : `找到 ${r.length} 條`; const hl = m ? '' : terms.find(k => r[0] && (lang === 'en' && EN ? EN.get(r[0].id) || '' : r[0].t).toLowerCase().includes(k.toLowerCase())) || q;
  $('llist').replaceChildren(...r.slice(0, shown).map(x => lawItem(x.id, r.length === 1, hl))); $('more').hidden = r.length <= shown;
}

// ===== 說明 =====
function about() {
  const e = L(), d = $('about'); d.replaceChildren(); const p = (z, en) => d.append(el('p', e ? en : z)), h = (z, en) => d.append(el('h2', e ? en : z));
  d.append(el('h1', t('n_about') === 'About' ? 'About this site' : '網站說明'));
  p(`輸入問題後，程式先和 ${QA.length} 個常見問題比對。口語的問法會再用一個小型向量模型（BGE）比較語意。找到相符的就顯示事先寫好的回答和依據條文；找不到時，改從 ${LAW.length} 條法規中列出最相近的條文。年資、月薪和時數由程式計算。`, `Your question is compared with ${QA.length} common questions. A small embedding model (MiniLM for English) also compares the meaning of everyday wording. If one matches, you see a prepared answer and its articles. If not, the site lists the closest of ${LAW.length} articles. Amounts are calculated by the program.`);
  h('哪些地方用到 AI', 'Where AI is used');
  p('常見問題的回答、英文介面和網站程式由生成式 AI（Claude）協助撰寫，引用的條號已和官方條文比對。「讓 AI 依條文重新說明」使用開源模型 Qwen3，在你的瀏覽器裡執行。', 'The prepared answers, English interface and code were written with the help of generative AI (Claude), and the cited article numbers were checked against the official text. The AI explanation uses the open model Qwen3, running in your browser.');
  p('這個網站不需要登入，也不會收集你輸入的內容。', 'No sign-in is needed, and the site does not collect what you type.');
  h('法規資料', 'Laws included'); p('條文在 2026 年 12 月 15 日取自全國法規資料庫，不會自動更新。性別平等工作法和就業保險法有部分修正條文已公布但未施行，條文頁面會分開顯示。', 'The articles were taken from the Laws & Regulations Database on 15 December 2026 and do not update automatically. Some amendments to the Gender Equality in Employment Act and Employment Insurance Act are published but not yet in force, and are shown separately.');
  const w = el('div', null, 'scroll'), tb = el('table'); for (const m of META.values()) { const r = el('tr'), td = el('td'), a = el('a', m[lang]); a.href = `https://law.moj.gov.tw/${e ? 'ENG/' : ''}LawClass/LawAll.aspx?pcode=${m.code}`; a.target = '_blank'; a.rel = 'noopener'; td.append(a); r.append(td, el('td', e ? m.edate : m.date)); tb.append(r); } w.append(tb); d.append(w);
  p('另外收錄勞動部的最低工資公告和天然災害出勤要點。', 'The Ministry of Labor’s minimum wage notice and natural disaster guideline are also included.');
}

// ===== 切換語言與頁面 =====
function setLang(v) {
  const was = [0, 1].includes(L()) && $('pet').value; lang = v; store.set('lang', v); document.documentElement.lang = v === 'en' ? 'en' : 'zh-Hant'; document.title = t('name'); $('c-name').textContent = v === 'en' ? 'TIME CARD' : '出勤卡';
  document.querySelectorAll('[data-i]').forEach(n => n.textContent = t(n.dataset.i)); document.querySelectorAll('[data-p]').forEach(n => n.placeholder = t(n.dataset.p)); document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === v));
  if (!was) $('pet').value = DEMO[0]; browse(); calcUI(); if (META.size) { lawOptions(); lawList(); about(); }
}
function refresh() { if (last && LAW.length) { stopAI(); (lang === 'en' ? loadEN() : Promise.resolve()).then(render); } }
function route() { let v = location.hash.slice(1); if (!$('v-' + v)) v = 'ask'; document.querySelectorAll('main>section').forEach(s => s.hidden = s.id !== 'v-' + v); document.querySelectorAll('nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); scrollTo({top: 0, behavior: 'instant'}); }

$('f-ask').onsubmit = e => { e.preventDefault(); ask($('q').value); };
$('q').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('f-ask').requestSubmit(); } };
$('f-let').onsubmit = e => { e.preventDefault(); letter(); }; $('b-demo').onclick = () => { $('pet').value = DEMO[0]; toast(pick(['已換回範例', 'Example restored'])); };
document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { if (b.dataset.lang !== lang) { setLang(b.dataset.lang); toast(t('switched')); refresh(); } });
let lt; $('lq').oninput = () => { clearTimeout(lt); lt = setTimeout(() => { shown = 20; lawList(); }, 180); }; $('ll').onchange = () => { shown = 20; lawList(); }; $('more').onclick = () => { shown += 40; lawList(); };
addEventListener('hashchange', route); setInterval(tick, 5000); tick(); stamp(); setLang(lang); route();
Promise.all(['laws-zh.json', 'laws-meta.json'].map(u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); }))).then(([a, m]) => {
  LAW = a; META = new Map(m.map(x => [x.code, x])); lawById = new Map(a.map(x => [x.id, x])); li = makeIndex(a.map(x => META.get(x.id.split('-')[0]).zh + x.t + (x.p || ''))); lawOptions(); lawList(); about();
  if (!navigator.connection?.saveData) setTimeout(() => loadSem(lang), 1500);
}).catch(e => { console.error(e); toast(t('loadfail')); });
if (location.hostname === 'localhost') window.__t = {loadSem, sig, ZP, EP, resolve, matchQA, facts, personal, ask, setLang, letter, loadEN, QA, searchLaw, state: () => ({last, LAW, lang})};
}
