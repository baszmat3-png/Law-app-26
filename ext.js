/* شاشات اضافية: عقد اتعاب المحاماة، العرائض والطلبات، اوامر الائتلاف، الكتب السنوية للمالية،
   البنك المركزي، المحكمة الاتحادية، قرارات التمييز، المصحح اللغوي.
   يعتمد على index.html (st, ACT, go, sv, esc, nz, nd, hl, S, TPL, PORTALS ...) ويحمّل بعده. */
(function(){
const XV={},D=window.SVD=window.SVD||{};
["cpa","fsc","fin","cbiC","cbiI"].forEach(k=>D[k]=D[k]||[]);D.cas=D.cas||{};

/* ---------- بيانات المستخدم المستوردة ---------- */
function merge(o){if(!o||typeof o!=="object")return;
 ["cpa","fsc","fin","cbiC","cbiI"].forEach(k=>(o[k]||[]).forEach(x=>{if(!D[k].some(y=>y.t===x.t&&y.n===x.n&&y.y===x.y))D[k].push(x)}));
 for(const c in (o.cas||{})){D.cas[c]=D.cas[c]||[];o.cas[c].forEach(x=>{if(!D.cas[c].some(y=>y.b===x.b))D.cas[c].push(x)})}}
const USVD=S.g("svd",{});merge(USVD);

/* ---------- ادوات ---------- */
IC.search='<circle cx="21" cy="21" r="13"/><path d="M31 31l12 12"/>';
IC.bank='<path d="M5 18L24 6l19 12zM9 22v16M19 22v16M29 22v16M39 22v16M5 42h38"/>';
const nav=v=>{v.p=st.v;go(v)};
const val=k=>(document.querySelector(`[data-f="${k}"]`)||{value:""}).value.trim();
const dltxt=(name,text)=>{const b=new Blob([text],{type:"text/plain;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=(name||"نسخة").replace(/[^؀-ۿa-zA-Z0-9 ._-]/g,"").trim().slice(0,60)+".txt";a.click();toast("تم التحميل")};
const portalLink=n=>{const p=PORTALS[n];return p?`<p class="nt"><a href="${p[0]}" target="_blank" rel="noopener" style="color:var(--pr2);font-weight:700">فتح الموقع الرسمي: ${p[1]}</a></p>`:""};
const sbar=ph=>`<div class="sb">🔍<input id="q" placeholder="${ph||"ادخل كلمة او جملة للبحث"}" value="${esc(st.q)}"></div>`;
const today=()=>new Date().toLocaleDateString("ar-IQ");

/* ================= 1) عقد اتعاب محاماة ================= */
XV.fee=()=>["انشاء عقد اتعاب محاماة",
`<div class="ckrow"><span style="font-weight:700">كاتب العقد:</span><span class="ck on" data-a="ck" data-x="w" data-y="m">محامي</span><span class="ck" data-a="ck" data-x="w" data-y="f">محامية</span></div>
<div class="sb"><input data-f="ln" placeholder="اسم المحامي"></div>
<div class="sb"><input data-f="la" placeholder="عنوان المحامي"></div>
<div class="sb"><input data-f="cn" placeholder="اسم الموكل"></div>
<div class="sb"><input data-f="ca" placeholder="عنوان الموكل"></div>
<div class="sb"><input data-f="amt" inputmode="numeric" placeholder="مبلغ الاتعاب الكلي"></div>
<div class="ckrow" style="justify-content:center"><span class="ck on" data-a="ck" data-x="c" data-y="d">دينار عراقي</span><span class="ck" data-a="ck" data-x="c" data-y="u">دولار امريكي</span></div>
<div class="sb"><input data-f="cs" placeholder="شرح القضية التي ستتوكل عنها"></div>
<div class="sb"><input data-f="adv" inputmode="numeric" placeholder="المبلغ المستلم من الموكل كمقدمة"></div>
<div class="sb"><input data-f="when" placeholder="موعد دفع المتبقي (مثال: عند صدور الحكم)"></div>
<button class="btn pr" data-a="fgen">توليد العقد</button><textarea id="out" style="height:320px"></textarea><div class="row"><button class="btn" data-a="cpo">نسخ النص</button><button class="btn" data-a="fdl">تحميل</button></div><p class="nt">نموذج استرشادي ولا يغني عن استشارة محامٍ.</p>`];

/* ================= 2) العرائض والطلبات ================= */
const PETS=["نموذج دعوى اجر المثل","نموذج دعوى اثاث الزوجة","نموذج دعوى نشوز الزوجة","نموذج دعوى مطاوعة","نموذج دعوى زيادة النفقة للزوجة او للزوجة والاطفال","نموذج دعوى النفقة للزوجة او للزوجة والاطفال","نموذج دعوى المطالبة بالمهر المؤجل (المؤخر)","نموذج دعوى التعويض عن الطلاق التعسفي + نفقة العدة","نموذج دعوى التفريق للضرر",
"نفقة اب او ام على ولدهم","نفقة زوجة ماضية ومستمرة بعد الدخول","نموذج دعوى اسقاط نفقة الزوجية","حجة وصاية مؤقتة لغرض السفر","الاعتراض على الحكم الغيابي","تنازل عن شكوى","تغيير الوصف القانوني","تدوين ملحق اقوال","نموذج دعوى تمليك عقار",
"دعوى تخلية لعدم قيام المستاجر بدفع الايجار","دعوى منع المعارضة","دعوى ازالة الشيوع","تخلية محل تجاري او شقة تجارية لانتهاء العقد","شكوى بسبب الاعتداء","دعوى رجوع الزوج بزوجته خلال العدة","دعوى تفريق قبل الدخول","دعوى تسليم اولاد","دعوى تاييد حضانة",
"دعوى تعويض نكول عن بيع عقار","دعوى دين بدون مستند تحريري مع وجود المانع الادبي","دعوى دين بموجب ورقة عادية او وصل امانة","نموذج دعوى دين بموجب كمبيالة","نموذج دعوى تصديق الطلاق الخارجي","نموذج طلب استقدام شهود نفي","دعوى تفريق للضرر بسبب ادمان الزوج على الخمور و المسكرات","التفريق لحبس الزوج مدة تزيد على ثلاث سنوات","دعوى رفع التجاوز",
"نموذج عريضة دعوى للمطالبة بالتعويض من المستاجر لاحداثه اضرار بالماجور من جراء الاستعمال غير الاعتيادي والاهمال","نموذج عريضة دعوى تصحيح اسم الطفل","دعوى تعويض مادي وادبي","نموذج كشف على عقار مستعجل","فسخ الهبة المشروطة","ابطال بيع عقار لاستعمال وثائق مزورة","اجور محاماة بعقد","دعوى تعويض نكول عن بيع عقار ليس من مالكه وعدم موافقة المالك الاصلي على البيع",
"معاملة تشابه اسماء","دعوى الغاء امر ترقين قيد طالب","دعوى الغاء تضمين","دعوى الغاء امتناع عن تسقيط مبلغ تضمين","دعوى شمول بالحماية الاجتماعية","تظلم لاقامة دعوى امام محكمة القضاء الاداري","نموذج عريضة دعوى تعويض اضرار السيارة جراء حادث مروري","نموذج عريضة دعوى محاسبة بين الشركاء","نموذج عريضة دعوى شمول بقانون مؤسسة السجناء"];
function mkTpl(t){const h=t.replace(/^نموذج\s+/,"").replace(/\s*\.\s*$/,"");
 const kind=/^(شكوى|تنازل)/.test(h)?"s":/^(طلب|حجة|تدوين|معاملة|تظلم|الاعتراض|تغيير|كشف)/.test(h)?"r":"d";
 const A=[["court","المحكمة (مثال: بداءة بغداد)"]];
 let b="الى / محكمة {court} الموقرة\n\n"+h+"\n\n";
 if(kind==="d"){A.push(["pl","اسم المدعي"],["pa","عنوان المدعي"],["df","اسم المدعى عليه"],["da","عنوان المدعى عليه"],["facts","الوقائع (اشرحها باختصار)"],["req","الطلبات (مثال: الحكم بالزام المدعى عليه...)"]);
  b+="المدعي: {pl} / ساكن {pa}\nالمدعى عليه: {df} / ساكن {da}\n\nالوقائع:\n{facts}\n\nالطلبات:\nلذا ارجو دعوة المدعى عليه للمرافعة والحكم بـ: {req}، مع تحميله الرسوم والمصاريف واتعاب المحاماة.\n\nمع التقدير\nالمدعي: {pl}\nالتاريخ: {date}"}
 else if(kind==="s"){A.push(["pl","اسم الشاكي"],["pa","عنوان الشاكي"],["df","اسم المشتكى عليه"],["da","عنوان المشتكى عليه"],["facts","الوقائع (اشرحها باختصار)"],["req","الطلب (مثال: اتخاذ الاجراءات القانونية بحقه)"]);
  b+="الشاكي: {pl} / ساكن {pa}\nالمشتكى عليه: {df} / ساكن {da}\n\nالوقائع:\n{facts}\n\nالطلب:\n{req}\n\nمع التقدير\nالشاكي: {pl}\nالتاريخ: {date}"}
 else{A.push(["pl","اسم مقدم الطلب"],["pa","عنوان مقدم الطلب"],["facts","موضوع الطلب وسببه"],["req","ما تطلبه من المحكمة"]);
  b+="مقدم الطلب: {pl} / ساكن {pa}\n\nموضوع الطلب:\n{facts}\n\nالطلب:\n{req}\n\nلذا ارجو التفضل بالموافقة مع التقدير.\n\nمقدم الطلب\n{pl}\nالتاريخ: {date}"}
 return{k:"pet",t:h,f:A,b}}
PETS.forEach((t,i)=>{TPL["p"+i]=mkTpl(t)});
const formsList=()=>{const v=st.v,nk=nz(st.q.trim()),ti=v.k==="pet"?"":"عقد اتعاب محاماة";
 const fe=v.k==="con"&&(!nk||nz(ti).includes(nk))?`<div class="lw" data-a="fee"><span>${sv("doc")}</span><div class="lt">انشاء عقد اتعاب محاماة</div></div>`:"";
 const r=Object.entries(TPL).filter(([,x])=>x.k===v.k&&(!nk||nz(x.t).includes(nk))).map(([id,x])=>`<div class="lw" data-a="tpl" data-x="${id}"><span>${sv("doc")}</span><div class="lt">${esc(x.t)}</div></div>`).join("");
 return fe+r||'<div class="em">لا توجد نتائج.</div>'};
window.formsList=formsList;
XV.forms=()=>[st.v.k==="pet"?"عرائض وطلبات":"العقود",sbar()+`<p class="nt">نماذج استرشادية، يُراجعها محامٍ مختص قبل التقديم او التوقيع.</p><div id="ls">${formsList()}</div>`];

/* ================= 3) اوامر الائتلاف + المحكمة الاتحادية (رقم + سنة) ================= */
const NY={cpa:{n:"اوامر سلطة الائتلاف المؤقتة",ic:"book",one:"عرض امر سلطة الائتلاف المؤقتة",all:"قراءة كل اوامر سلطة الائتلاف المؤقتة او البحث عن كلمة فيها"},
 fsc:{n:"قرارات المحكمة الاتحادية العليا",ic:"scale",one:"عرض قرار المحكمة الاتحادية العليا",all:"قراءة كل قرارات المحكمة الاتحادية العليا او البحث عن كلمة فيها"}};
const nyV=k=>{const c=NY[k];return `<div class="big">${sv(c.ic)}</div><div class="ul"><span>🔍</span><input id="n_${k}" data-ny="${k}" inputmode="numeric" placeholder="ادخل رقم القرار هنا"></div><div class="ul"><span>🔍</span><input id="y_${k}" data-ny="${k}" inputmode="numeric" placeholder="ادخل سنة القرار هنا"></div><button class="pill gr dis" id="b1_${k}" data-a="nyone" data-x="${k}">${c.one}</button><button class="pill dk" data-a="dl" data-x="${k}">${c.all}</button>`+portalLink(c.n)};
XV.cpa=()=>[NY.cpa.n,nyV("cpa")];XV.fsc=()=>[NY.fsc.n,nyV("fsc")];

/* ================= 4) قوائم البيانات (مالية، بنك مركزي، تمييز، اوامر، قرارات) ================= */
const DT={cpa:NY.cpa.n,fsc:NY.fsc.n,fin:"الكتب السنوية لوزارة المالية",cbiC:"اعمامات البنك المركزي العراقي",cbiI:"تعليمات وضوابط البنك المركزي العراقي"};
const DP={cpa:NY.cpa.n,fsc:NY.fsc.n,fin:"الكتب السنوية لوزارة المالية",cbiC:"البنك المركزي العراقي",cbiI:"البنك المركزي العراقي",cas:"قرارات التمييز"};
const items=v=>v.key==="cas"?(D.cas[v.cat]||[]):(D[v.key]||[]);
const dlList=()=>{const v=st.v,nk=nz(st.q.trim()),full=v.key==="cas"||v.key==="fin";
 const r=items(v).map((x,i)=>[x,i]).filter(([x])=>!nk||nz((x.t||"")+" "+(x.n||"")+" "+(x.b||"")).includes(nk));
 return r.map(([x,i])=>`<div class="bx${v.key==="fin"?" rd":""}" data-a="dit" data-x="${i}">${x.n?`<small>رقم ${esc(x.n)} لسنة ${esc(x.y||"")}</small>`:""}${x.t?`<b>${hl(x.t,st.q)}</b>`:""}${x.b?`<div class="bt">${hl(!full&&x.b.length>400?x.b.slice(0,400)+"…":x.b,st.q)}</div>`:""}${v.key==="fin"&&x.b?`<button class="ob" data-a="dldl" data-x="${i}">تحميل نسخة طبق الاصل</button>`:""}</div>`).join("")||'<div class="em">لا توجد نتائج، او لم تضف بيانات هذا القسم بعد.<br><small>يمكن اضافتها من الاعدادات › استيراد بيانات الخدمات.</small></div>'};
window.dlList=dlList;
XV.dl=()=>{const v=st.v;return [v.key==="cas"?"قرارات التمييز - "+v.cat:DT[v.key],sbar()+`<div id="ls">${dlList()}</div>`+portalLink(DP[v.key])]};
XV.di=()=>{const x=st.v.it;return ["التفاصيل",`<div class="art"><div class="ah"><b>${esc(x.t||"")}</b></div>${x.b?`<div class="at" style="font-size:16px">${esc(x.b)}</div>`:`<div class="em">${x.t?"النص الكامل لهذا العنصر لم يضف بعد.":"لم يتم العثور على نتيجة. قد لا يكون مضافا في قاعدة البيانات المحلية بعد."}</div>`}</div>${x.b?`<div class="row"><button class="btn" data-a="dicp">نسخ</button><button class="btn" data-a="didl">تحميل نسخة</button></div>`:""}${st.v.k?portalLink(DP[st.v.k]):""}`]};
XV.cbi=()=>["البنك المركزي العراقي",`<div class="big">${sv("bank")}</div><button class="bt2" data-a="dl" data-x="cbiC">اعمامات البنك المركزي العراقي</button><button class="bt2" data-a="dl" data-x="cbiI">تعليمات وضوابط البنك المركزي العراقي</button>`+portalLink("البنك المركزي العراقي")];
const CASC=["احوال شخصية","جزائي","مدني","مرافعات","تجاري","وقف","متفرقة","اثبات","اصلاح زراعي","ايجار العقار","مواد شخصية"];
XV.cas=()=>["قرارات التمييز",CASC.map(c=>`<div class="bx rd" data-a="dl" data-x="cas" data-y="${c}">قرارات التمييز - ${c}</div>`).join("")+portalLink("قرارات التمييز")];

/* ================= 5) المصحح اللغوي ================= */
XV.lang=()=>["المصحح اللغوي",`<div class="big">${sv("scale")}</div><button class="bt2" data-a="lg" data-x="lchk">تدقيق الأخطاء النحوية والإملائية</button><button class="bt2" data-a="lg" data-x="lrw">اعادة صياغة الطلبات واللوائح</button>`];
XV.lchk=()=>["تدقيق الأخطاء النحوية والإملائية",`<textarea id="lt" style="height:220px" placeholder="الصق النص هنا"></textarea><button class="btn pr" data-a="gchk">تدقيق النص</button><div id="gr"></div><div class="row"><button class="btn" data-a="lt" data-x="tash">ازالة التشكيل</button><button class="btn" data-a="lt" data-x="fix">توحيد الحروف</button></div><div class="row"><button class="btn" data-a="lt" data-x="num">ارقام عربية</button><button class="btn" data-a="lt" data-x="cnt">عدّ الكلمات</button><button class="btn" data-a="lt" data-x="cpy">نسخ</button></div><p class="nt" id="lr"></p><p class="nt">التدقيق يعتمد قواعد وقوائم اخطاء شائعة في الكتابة القانونية، وليس مدققا نحويا كاملا. راجع النتيجة قبل الاعتماد.</p>`];
XV.lrw=()=>["اعادة صياغة الطلبات واللوائح",`<div class="chips">${["عريضة دعوى","لائحة تمييزية","لائحة جوابية","طلب"].map((c,i)=>`<button data-a="rwt" class="${i?"":"on"}">${c}</button>`).join("")}</div><textarea id="rt" style="height:180px" placeholder="اكتب او الصق الوقائع والطلبات كما تريد، وسيتم ترتيبها بصيغة رسمية"></textarea><button class="btn pr" data-a="rwgo">اعادة الصياغة</button><textarea id="ro" style="height:300px" placeholder="النص بعد الصياغة"></textarea><div class="row"><button class="btn" data-a="rwcp">نسخ النص</button></div><p class="nt">الصياغة آلية بقواعد ثابتة (ترتيب وترقيم واستبدال الالفاظ العامية). راجعها محامٍ قبل التقديم.</p>`];

const HZ=[["الى","إلى"],["اخرى","أخرى"],["احكام","أحكام"],["اتعاب","أتعاب"],["اموال","أموال"],["اقوال","أقوال"],["اجراءات","إجراءات"],["اثبات","إثبات"],["ابطال","إبطال"],["اقامة","إقامة"],["انشاء","إنشاء"],["اسباب","أسباب"],["اطراف","أطراف"],["استيناف","استئناف"],["مسؤل","مسؤول"],["مسئول","مسؤول"],["مسؤليه","مسؤولية"],["مسؤلية","مسؤولية"]];
const WR=[["المدعي عليه","المدعى عليه"],["المدعي عليها","المدعى عليها"],["المدعي عليهم","المدعى عليهم"],["هاذا","هذا"],["هاذه","هذه"],["هذة","هذه"],["لاكن","لكن"],["ذالك","ذلك"],["اولائك","أولئك"],["اللذي","الذي"],["الذى","الذي"],["التى","التي"],["انشاء الله","إن شاء الله"]];
const AR="\\u0621-\\u064A",PRE="([وف]?(?:[بلك]?ال|لل|[بلك])?)";
function grammar(t){const notes=[];let o=t;
 const cnt=(re,fn)=>{let n=0;o=o.replace(re,(...a)=>{n++;return fn(...a)});return n};
 WR.forEach(([a,b])=>{const n=cnt(new RegExp(`(?<![${AR}])${a}(?![${AR}])`,"g"),()=>b);if(n)notes.push(`${a} ← ${b} (${n})`)});
 HZ.forEach(([a,b])=>{const n=cnt(new RegExp(`(?<![${AR}])${PRE}${a}(?![${AR}])`,"g"),(m,p)=>p+b);if(n)notes.push(`${a} ← ${b} (${n})`)});
 let n=cnt(/(^|\s)([ء-ي]{2,})(?:\s+\2)+(?=\s|$|[،.؛:؟!])/g,(m,s,w)=>s+w);if(n)notes.push(`حذف كلمة مكررة (${n})`);
 n=cnt(/[ \t]+([،.؛:؟!])/g,(m,p)=>p);if(n)notes.push(`ازالة مسافة قبل علامات الترقيم (${n})`);
 n=cnt(/([،؛؟])(?=[ء-ي0-9])/g,(m,p)=>p+" ");if(n)notes.push(`اضافة مسافة بعد علامة الترقيم (${n})`);
 n=cnt(/[ \t]{2,}/g,()=>" ");if(n)notes.push(`دمج المسافات الزائدة (${n})`);
 return{out:o,notes}}
const COL=[["فلوس","مبالغ مالية"],["مشان","لاجل"],["هسه","الان"],["ليش","لماذا"],["شنو","ماذا"],["وين","اين"],["اكو","يوجد"],["ماكو","لا يوجد"],["هواية","كثيرا"],["يريد","يروم"],["اريد","ارغب"],["لان","كون"],["بس","لكن"]];
function rewrite(t,type){const lines=t.replace(/\r/g,"").split(/\n+|(?<=[.؟!])\s+/).map(s=>s.trim()).filter(Boolean);
 let body=lines.map(s=>{COL.forEach(([a,b])=>{s=s.replace(new RegExp(`(?<![${AR}])${a}(?![${AR}])`,"g"),b)});return s}).map(s=>grammar(s).out);
 const num=body.length>1?body.map((s,i)=>(i+1)+"- "+s.replace(/[.،]+$/,"")+" ."):body;
 const H={"عريضة دعوى":["الى / محكمة ........ الموقرة","عريضة دعوى","الوقائع:","الطلبات:\nلذا ارجو دعوة المدعى عليه للمرافعة والحكم وفق ما تقدم، وتحميله الرسوم والمصاريف واتعاب المحاماة.","المدعي"],
  "لائحة تمييزية":["الى / محكمة التمييز الاتحادية الموقرة","لائحة تمييزية","اسباب التمييز:","الطلب:\nلذا ارجو نقض القرار المميز واعادة الاضبارة الى محكمتها للسير فيها وفق ما تقدم.","المميز"],
  "لائحة جوابية":["الى / محكمة ........ الموقرة","لائحة جوابية","الجواب:","الطلب:\nلذا ارجو رد الدعوى وتحميل المدعي الرسوم والمصاريف واتعاب المحاماة.","المدعى عليه"],
  "طلب":["الى / محكمة ........ الموقرة","طلب","موضوع الطلب:","الطلب:\nلذا ارجو التفضل بالموافقة على طلبي مع التقدير.","مقدم الطلب"]}[type];
 return `${H[0]}\n\n${H[1]}\n\n${H[2]}\n${num.join("\n")}\n\n${H[3]}\n\nمع التقدير\n${H[4]}: ........\nالتاريخ: ${today()}`}

/* ================= 6) الاعدادات: استيراد/تصدير بيانات الخدمات ================= */
XV.set=()=>["الاعدادات",setV()+`<h3>بيانات الخدمات</h3><p class="nt" style="text-align:start">اوامر الائتلاف، الكتب السنوية، البنك المركزي، الاتحادية، التمييز. يمكن استيراد ملف services.js او json بنفس الصيغة.</p><div class="row"><button class="btn" data-a="sexp">تصدير services.js</button></div><input type="file" id="imps" accept=".js,.json,.txt">`];

/* ================= الاحداث ================= */
Object.assign(ACT,{
 fee:()=>nav({t:"fee"}),
 ck:(x,y)=>{document.querySelectorAll(`.ck[data-x="${x}"]`).forEach(e=>e.classList.toggle("on",e.dataset.y===y))},
 fgen:()=>{const g=k=>val(k)||"........",f=document.querySelector('.ck.on[data-x="w"]').dataset.y==="f",cur=document.querySelector('.ck.on[data-x="c"]').dataset.y==="u"?"دولار امريكي":"دينار عراقي",
  p=s=>parseFloat(nd(s).replace(/[,٬\s]/g,"")),fm=x=>x.toLocaleString("en-US"),a=p(val("amt")),d=p(val("adv")),
  amt=isNaN(a)?g("amt"):fm(a),adv=isNaN(d)?g("adv"):fm(d),rest=!isNaN(a)&&!isNaN(d)?fm(Math.max(a-d,0)):"........",L=f?"المحامية":"المحامي",w=val("when");
  $("#out").value=`عقد اتعاب محاماة

انه في يوم ${today()} تم الاتفاق بين كل من:

اولا: ${L} ${g("ln")} / ساكن ${g("la")}  ويسمى (الطرف الاول).
ثانيا: الموكل ${g("cn")} / ساكن ${g("ca")}  ويسمى (الطرف الثاني).

المادة 1: وكّل الطرف الثاني الطرف الاول بالمرافعة والدفاع عنه في القضية الاتية: ${g("cs")}.
المادة 2: اتفق الطرفان على ان تكون اتعاب المحاماة الكلية ${amt} ${cur}.
المادة 3: استلم الطرف الاول من الطرف الثاني مبلغ ${adv} ${cur} كمقدمة من الاتعاب، ويدفع الطرف الثاني المتبقي وقدره ${rest} ${cur}${w?" "+w:""}.
المادة 4: الاتعاب المتفق عليها لا تشمل الرسوم والمصاريف القضائية وما تتطلبه الدعوى من نفقات، ويتحملها الطرف الثاني.
المادة 5: يلتزم الطرف الاول ببذل العناية اللازمة في الدفاع عن موكله وفق اصول المهنة، ولا يضمن نتيجة الدعوى.
المادة 6: يلتزم الطرف الثاني بتزويد الطرف الاول بجميع المستندات والمعلومات اللازمة للدعوى.
المادة 7: تسري احكام قانون المحاماة النافذ فيما لم يرد فيه نص في هذا العقد.

حرر هذا العقد بنسختين لكل طرف نسخة.

الطرف الاول: ${g("ln")}                    الطرف الثاني: ${g("cn")}
التاريخ: ${today()}`},
 fdl:()=>{const t=$("#out").value;t?dltxt("عقد اتعاب محاماة",t):toast("ولّد العقد اولا")},
 nyone:k=>{const n=nd($("#n_"+k).value.trim()),y=nd($("#y_"+k).value.trim());if(!n||!y)return toast("ادخل رقم وسنة القرار");
  const f=D[k].find(x=>nd(String(x.n))===n&&nd(String(x.y))===y);nav({t:"di",k,it:f||{t:`${NY[k].n} رقم ${n} لسنة ${y}`,b:null}})},
 dl:(x,y)=>nav({t:"dl",key:x,cat:y}),
 dit:x=>{const it=items(st.v)[+x];if(it)nav({t:"di",it,k:st.v.key})},
 dldl:x=>{const it=items(st.v)[+x];if(it)dltxt(it.t,(it.t?it.t+"\n\n":"")+it.b)},
 dicp:()=>cpy((st.v.it.t?st.v.it.t+"\n\n":"")+st.v.it.b),didl:()=>dltxt(st.v.it.t||"نسخة",(st.v.it.t?st.v.it.t+"\n\n":"")+st.v.it.b),
 lg:x=>nav({t:x}),
 gchk:()=>{const e=$("#lt"),r=grammar(e.value);e.value=r.out;$("#gr").innerHTML=r.notes.length?`<div class="art"><div class="ah"><b>التعديلات (${r.notes.length})</b></div><div style="font-size:14px;line-height:2">${r.notes.map(esc).join("<br>")}</div></div>`:'<p class="nt">لم اجد اخطاء شائعة.</p>'},
 rwgo:()=>{const t=$("#rt").value.trim();if(!t)return toast("اكتب النص اولا");$("#ro").value=rewrite(t,document.querySelector(".chips button.on").textContent)},
 rwcp:()=>cpy($("#ro").value),
});
ACT.sexp=()=>{const b=new Blob(["window.SVD="+JSON.stringify(D)+";"],{type:"text/javascript"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="services.js";a.click();toast("تم التصدير")};
document.addEventListener("click",e=>{const b=e.target.closest('[data-a="rwt"]');if(b){document.querySelectorAll('[data-a="rwt"]').forEach(c=>c.classList.toggle("on",c===b))}});
document.addEventListener("input",e=>{const k=e.target.dataset&&e.target.dataset.ny;if(!k)return;const ok=$("#n_"+k).value.trim()&&$("#y_"+k).value.trim();$("#b1_"+k).classList.toggle("dis",!ok)});
document.addEventListener("change",e=>{if(e.target.id!=="imps")return;const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const t=r.result,o=JSON.parse(t.slice(t.indexOf("{"),t.lastIndexOf("}")+1));merge(o);const u=S.g("svd",{});merge(u);
  const all={};["cpa","fsc","fin","cbiC","cbiI"].forEach(k=>all[k]=D[k]);all.cas=D.cas;S.s("svd",all);toast("تم استيراد البيانات")}catch(x){toast("ملف غير صالح")}};r.readAsText(f,"utf-8")});

window.XV=XV;render();
})();
