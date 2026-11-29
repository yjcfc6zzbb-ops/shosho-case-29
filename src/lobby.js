const $=id=>document.getElementById(id);
const KEY='shosho-world-v2';
const defaults={wishes:[false,false,false,false,false,false],stars:0,played:0,matches:0};
let saved={...defaults};try{saved={...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const persist=()=>{localStorage.setItem(KEY,JSON.stringify(saved));$('streak').textContent='✦ '+saved.stars};
const daily=[
'يا شوشو حتى لو كان يومك طويل تذكري إن في قلب هون بتمنى لك الراحة قبل أي شيء',
'ابتسمي شوي لأن ابتسامتك من التفاصيل اللي بتخلّي الدنيا ألطف',
'مش مطلوب منك تكوني قوية طول الوقت خذي نفس وارتاحي وأنا دايما بتمنى لك الخير',
'في ناس وجودهم لحاله بيخلّي المسافة أصغر وانتي من هالناس',
'لو اليوم ما مشي مثل ما بدك بكرا فرصة جديدة وانتي قدها يا طفلتي',
'رسالة صغيرة تذكرك إنك غالية وإن تعبك ومحاولاتك كلها إلها قيمة',
'خلي اليوم خفيف على قلبك واشربي مي وكلي منيح واعملي شيء بتحبيه',
'من بين كل الصدف كانت أحلى صدفة إن حكايتنا بدأت يوم 29 يوليو',
'كل إنجاز صغير إلك بستاهل فرحة كبيرة وأنا فخور فيكي',
'خدي من هاللحظة هدوء ومن بكرا أمل ومن قلبي كل المحبة'
];
const today=new Date();$('todayDate').textContent=today.toLocaleDateString('ar',{weekday:'long',day:'numeric',month:'long'});
let dailyIndex=today.getDate()%daily.length;$('dailyMessage').textContent=daily[dailyIndex];
$('newDaily').onclick=()=>{dailyIndex=(dailyIndex+1)%daily.length;$('dailyMessage').textContent=daily[dailyIndex]};
$('streak').textContent='✦ '+saved.stars;
const toast=msg=>{const t=$('toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.add('hidden'),2200)};
$('soundBtn').onclick=()=>toast('الموسيقى اختيارية — خلي المكان هادي مثل ما بتحبي ♡');
const home=$('home'),featurePage=$('featurePage'),content=$('featureContent');
function showFeature(id){home.classList.add('hidden');featurePage.classList.remove('hidden');content.className='feature-content';render(id);window.scrollTo(0,0)}
function goHome(){featurePage.classList.add('hidden');home.classList.remove('hidden');window.scrollTo(0,0)}
$('backHome').onclick=goHome;
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.open==='world'){launchWorld();return}showFeature(b.dataset.open)}));
function shell(kicker,title,desc,body=''){content.innerHTML='<span class="eyebrow">'+kicker+'</span><h2>'+title+'</h2><p>'+desc+'</p>'+body}
function render(id){
if(id==='memories'){shell('LITTLE LETTERS','صندوق الرسائل','اختاري ظرفا وافتحيه على مهلك','<div class="choice-list" id="capsules"><button class="capsule" data-letter="0">💌 ظرف لما تكوني تعبانة</button><button class="capsule" data-letter="1">🌷 ظرف لما تشتاقي</button><button class="capsule" data-letter="2">🌙 ظرف قبل النوم</button><button class="capsule" data-letter="3">✨ ظرف لما تنجحي</button><button class="capsule" data-letter="4">🫶 ظرف بدون مناسبة</button></div><div id="capsuleResult"></div>');
const letters=['يا عمري خذي راحتك اليوم وما تحملي قلبك فوق طاقته كلي وارتاحي وخلي كل شيء لبعدين انتي أهم من أي مهمة','لو اشتقتي افتحي هالظرف وتذكري إن المسافة ما بتمنعني أفكر فيكي ولا أتمنى أكون جنبك وأشاركك تفاصيل يومك','تصبحي على راحة يا شوشتي نامي وانتي مطمنة وإن شاء الله بكرا يكون ألطف وأحلى على قلبك','أنا فخور فيكي وبكل مرة بتتعبي فيها عشان توصلي للي بدك ياه نجاحك بفرحني من قلبي','ما في سبب محدد لهالرسالة غير إني حبيت أذكرك إنك شخص غالي وإن وجودك فرق معي كثير'];
document.querySelectorAll('[data-letter]').forEach(b=>b.onclick=()=>{$('capsuleResult').className='result';$('capsuleResult').textContent=letters[+b.dataset.letter]});return}
if(id==='match'){shell('MEMORY GAME','لعبة الذاكرة','اقلبي البطاقات وطابقي كل زوج — حاولي تخلصي بأقل عدد محاولات','<div class="daily-foot"><span id="moves">المحاولات 0</span><button class="text-btn" id="restart">إعادة اللعب ↻</button></div><div class="memory-grid" id="memoryGrid"></div><div id="matchResult"></div>');startMatch();return}
if(id==='wheel'){shell('A LITTLE SURPRISE','عجلة المفاجآت','لفّي العجلة وخلي الحظ يختار لك مفاجأة اليوم','<div class="wheel" id="wheel"><span>♡</span></div><div style="text-align:center"><button class="action-main" id="spin">لفّي العجلة</button></div><div id="wheelResult"></div>');$('spin').onclick=()=>{const prizes=['رسالة حب طويلة 💌','استراحة ودلع اليوم 🌷','نجمة جديدة لعالمك ✨','حضن افتراضي كبير 🫂','اختاري أغنيتك المفضلة 🎶','مفاجأة صغيرة قريبا 🎁','ابتسامة إجبارية الآن 😊','دعوة لقهوة سوا ☕'];const n=Math.floor(Math.random()*prizes.length);$('wheel').style.transform='rotate('+(1440+n*45+Math.random()*30)+'deg)';setTimeout(()=>{$('wheelResult').className='result';$('wheelResult').textContent=prizes[n]},1300)};return}
if(id==='quiz'){const qs=[['بأي يوم بدأت حكايتنا؟',['29 يوليو 2026','29 سبتمبر 2026','29 نوفمبر 2026'],0],['شو اللقب اللي بحب أناديكي فيه؟',['شوشو','قمر','أميرة'],0],['كم شهر صار على بدايتنا بتاريخ 29 نوفمبر؟',['شهرين','ثلاثة','أربعة'],2],['شو البلد اللي أنا منها؟',['المغرب','فلسطين','الأردن'],1],['شو أكثر شيء بدي إياه إلك؟',['تكوني مرتاحة وسعيدة','تفوزي بكل الألعاب','تنامي طول اليوم'],0]];let q=0,score=0;shell('OUR LITTLE QUIZ','قديش بتعرفيني؟','خمسة أسئلة صغيرة من حكايتنا','<div id="quizArea"></div>');const draw=()=>{if(q>=qs.length){$('quizArea').innerHTML='<div class="result">خلص الاختبار يا شاطرة 💗<br>إجاباتك الصحيحة '+score+' من '+qs.length+'<br>المهم عندي إنك تعرفي قديش انتي غالية</div><button class="action-main" id="again">نعيد من الأول</button>';$('again').onclick=()=>{q=0;score=0;draw()};return}const x=qs[q];$('quizArea').innerHTML='<div class="daily-foot"><span>السؤال '+(q+1)+' من '+qs.length+'</span><span>'+score+' صحيحة</span></div><h3 style="font-size:15px">'+x[0]+'</h3><div class="choice-list">'+x[1].map((v,i)=>'<button class="choice-btn" data-answer="'+i+'">'+v+'</button>').join('')+'</div>';$('quizArea').querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(+b.dataset.answer===x[2])score++;q++;draw()})};draw();return}
if(id==='mood'){shell('MOOD ISLAND','كيف قلبك اليوم؟','اختاري الشعور الأقرب إلك — وكل اختيار إله رسالة','<div class="mood-grid"><button class="mood-btn" data-mood="happy">☀️<b>مبسوطة</b></button><button class="mood-btn" data-mood="tired">☁️<b>تعبانة</b></button><button class="mood-btn" data-mood="sad">🌧️<b>زعلانة</b></button><button class="mood-btn" data-mood="miss">💗<b>مشتاقة</b></button><button class="mood-btn" data-mood="study">📚<b>بدي أركز</b></button><button class="mood-btn" data-mood="hug">🫂<b>بدي حضن</b></button></div><div id="moodResult"></div>');const m={happy:'يا رب تضل ضحكتك منورة أيامك وتعيشي لحظات أحلى كمان',tired:'اتركي كل شيء شوي وخذي نفس واشربي مي وارتاحي يا عمري',sad:'مش لازم تشرحي كل شيء أحيانا بس بدك حدا يسمعك وأنا هون أسمعك',miss:'وأنا كمان مشتاقلك يا شوشتي وإن شاء الله الأيام تقرب المسافات',study:'ركزي خطوة خطوة انتي قدها وخذي استراحة صغيرة بين كل فترة وفترة',hug:'تعالي خدي أكبر حضن افتراضي لحد ما يصير الحضن الحقيقي'};document.querySelectorAll('[data-mood]').forEach(b=>b.onclick=()=>{$('moodResult').className='result';$('moodResult').textContent=m[b.dataset.mood]});return}
if(id==='stars'){const wishes=['أول قهوة سوا','نتمشى بمكان حلو','نضحك على تفاصيل صغيرة','نصور ذكريات كثيرة','نزور أماكن جديدة','نحقق أحلامنا وحدة وحدة'];shell('OUR CONSTELLATION','أمنيات تحت النجوم','كل أمنية تعلمي عليها لما تصير أقرب للحقيقة','<div id="wishList">'+wishes.map((w,i)=>'<label class="wish"><input type="checkbox" data-wish="'+i+'" '+(saved.wishes[i]?'checked':'')+'><span>'+w+'</span></label>').join('')+'</div><div class="result" id="wishProgress"></div>');const update=()=>{saved.wishes=[...document.querySelectorAll('[data-wish]')].map(x=>x.checked);persist();$('wishProgress').textContent=saved.wishes.filter(Boolean).length+' من '+wishes.length+' أمنيات صارت على الطريق ✨'};document.querySelectorAll('[data-wish]').forEach(x=>x.onchange=update);update();return}
if(id==='letter'){shell('FROM MOHAMMED','رسالة إلك يا شوشو','خذي وقتك واقرئيها على مهلك','<div class="letter-text">يا شوشتي

يمكن المسافة بيننا كبيرة ولسه في تفاصيل كثيرة مستنيين نعيشها سوا بس حبيت أعملك مكان صغير ترجعي له كل ما احتجتي ابتسامة أو لحظة راحة

من يوم 29 يوليو دخلتي حياتي وصارت تفاصيل يومي أحلى بوجودك ورسائلك وضحكتك وحتى حكاياتك الصغيرة

بتمنى تظلي تهتمي بنفسك وتفرحي بنجاحاتك وما تقسّي على حالك لما تتعبي أنا فخور فيكي وبكل خطوة بتعمليها

وهذا العالم كله مجرد محاولة صغيرة أحكيلك فيها إنك غالية وإنه لسه في مفاجآت وأيام حلوة كثير مستنيانا

بحبك يا شوشو ❤️</div>');return}
}
function startMatch(){const symbols=['🌷','💗','🌙','⭐','🦋','🍓','🎀','☁️'];let cards=[...symbols,...symbols].sort(()=>Math.random()-.5),open=[],matched=0,moves=0,locked=false;const grid=$('memoryGrid');grid.innerHTML=cards.map((x,i)=>'<button class="memory-tile" data-i="'+i+'">✦</button>').join('');$('moves').textContent='المحاولات 0';$('matchResult').textContent='';grid.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(locked||open.includes(i)||b.classList.contains('matched'))return;b.textContent=cards[i];b.classList.add('open');open.push(i);if(open.length===2){moves++;$('moves').textContent='المحاولات '+moves;if(cards[open[0]]===cards[open[1]]){open.forEach(n=>grid.children[n].classList.add('matched'));matched+=2;open=[];if(matched===cards.length){$('matchResult').className='result';$('matchResult').textContent='برافو يا شوشو خلصتيها بـ '+moves+' محاولات 💗';saved.matches++;persist()}}else{locked=true;setTimeout(()=>{open.forEach(n=>{grid.children[n].textContent='✦';grid.children[n].classList.remove('open')});open=[];locked=false},750)}}});$('restart').onclick=startMatch}
async function launchWorld(){home.classList.add('hidden');featurePage.classList.add('hidden');const root=$('worldRoot');root.classList.remove('hidden');root.innerHTML='<div class="world-center"><h2>نجهز حديقة شوشو 🌷</h2><p>أول مرة بس نحمل عالم الـ 3D وبعدها بيكون جاهز</p></div>';try{const mod=await import('./world3d.js');await mod.startWorld(root,()=>{try{saved={...saved,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}persist();root.classList.add('hidden');root.innerHTML='';home.classList.remove('hidden')})}catch(e){root.innerHTML='<div class="world-center"><h2>صار عنا عطل صغير</h2><p>تأكدي من الاتصال وجربي مرة ثانية</p><button id="retryWorld">إعادة المحاولة</button><button id="exitWorld">رجوع</button></div>';$('retryWorld').onclick=launchWorld;$('exitWorld').onclick=()=>{root.classList.add('hidden');home.classList.remove('hidden')}}}
