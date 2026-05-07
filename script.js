const GOAL=1460;

// ── Fast tap: eliminates 300ms iOS click delay ──
function fastTap(el, fn) {
  let startX, startY, moved = false;
  el.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    moved = false;
  }, {passive: true});
  el.addEventListener('touchmove', e => {
    if (Math.abs(e.touches[0].clientX - startX) > 8 ||
        Math.abs(e.touches[0].clientY - startY) > 8) moved = true;
  }, {passive: true});
  el.addEventListener('touchend', e => {
    if (!moved) { e.preventDefault(); fn(e); }
  }, {passive: false});
  el.addEventListener('click', fn);
}
const MEALS=[
  {id:'breakfast',name:'الإفطار',emoji:'🌅',time:'8:00 صباحاً',items:[
    /* ── بروتين (اختر واحداً) ── */
    {id:'b1',name:'2 بياض بيض',detail:'بديل: 30 جرام لحوم',cal:34,prot:7,carb:0,fat:0,fiber:0,sugar:0,sodium:110},
    {id:'b2',name:'لحوم / برجر مشوى / كبدة (30g)',detail:'1 علبة كبريت صغيرة',cal:65,prot:9,carb:0,fat:3,fiber:0,sugar:0,sodium:50},
    {id:'b3',name:'سجق / بط / رومى / فراخ (30g)',detail:'1 علبة كبريت صغيرة',cal:70,prot:8,carb:0,fat:4,fiber:0,sugar:0,sodium:220},
    {id:'b4',name:'معلبات أسماك مصفاة (30g)',detail:'1 علبة كبريت صغيرة',cal:55,prot:10,carb:0,fat:1,fiber:0,sugar:0,sodium:140},
    /* ── دهون (اختر واحداً) ── */
    {id:'b5',name:'زيت زيتون / ذرة / دوار شمس (2 م.ص)',detail:'10ml',cal:80,prot:0,carb:0,fat:9,fiber:0,sugar:0,sodium:0},
    {id:'b6',name:'زبدة / سمنة بلدى / مايونيز (2 م.ص)',detail:'10g',cal:70,prot:0,carb:0,fat:8,fiber:0,sugar:0,sodium:60},
    {id:'b7',name:'قشطة / طحينة / سمسم (م.ك كبيرة)',detail:'15g',cal:90,prot:2,carb:3,fat:8,fiber:1,sugar:0,sodium:10},
    {id:'b8',name:'بذور شيا / بذور كتان (م.ك كبيرة)',detail:'15g',cal:72,prot:2,carb:4,fat:5,fiber:4,sugar:0,sodium:4},
    {id:'b9',name:'جوز الهند المبشور (م.ك كبيرة)',detail:'15g',cal:83,prot:1,carb:3,fat:8,fiber:2,sugar:1,sodium:4},
    {id:'b10',name:'زيتون أسمر صغير (20 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'b11',name:'زيتون كبير (12 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'b12',name:'أفوكادو (50g)',detail:'يضاف للجبن أو البيض أو الفول',cal:80,prot:1,carb:4,fat:7,fiber:3,sugar:0,sodium:4},
    /* ── خضروات ── */
    {id:'b13',name:'خضروات متنوعة (½ كوب = 100g)',detail:'خيار / قثة / فلفل / باذنجان / بنجر / طماطم / جزر — بدون قشور أو بذور',cal:25,prot:1,carb:5,fat:0,fiber:2,sugar:3,sodium:15},
    /* ── لبن ── */
    {id:'b14',name:'لبن خالى الدسم خالى اللاكتوز (1 كوب = 250g)',detail:'كامل الكوب',cal:90,prot:9,carb:12,fat:0,fiber:0,sugar:12,sodium:130},
    /* ── كربوهيدرات (اختر واحداً) ── */
    {id:'b15',name:'⅓ رغيف خبز تموين بلدى',detail:'30g تقريباً',cal:80,prot:3,carb:16,fat:1,fiber:1,sugar:0,sodium:130},
    {id:'b16',name:'½ رغيف خبز أسمر / سن كبير',detail:'30g تقريباً',cal:70,prot:3,carb:14,fat:1,fiber:2,sugar:0,sodium:120},
    {id:'b17',name:'1 رغيف خبز أسمر صغير',detail:'30g',cal:75,prot:3,carb:15,fat:1,fiber:2,sugar:0,sodium:130},
    {id:'b18',name:'1 توست بنى / شوفان',detail:'30g',cal:78,prot:3,carb:14,fat:1,fiber:2,sugar:1,sodium:140},
    {id:'b19',name:'شوفان مطهى / كينوا / بليلة (3 م.ك ممسوحة)',detail:'30g',cal:110,prot:4,carb:20,fat:2,fiber:3,sugar:1,sodium:5},
    {id:'b20',name:'بطاطا / بطاطس / قرع عسلى (½ كوب = 100g)',detail:'100g مطهى',cal:86,prot:2,carb:20,fat:0,fiber:2,sugar:2,sodium:5},
  ]},
  {id:'lunch',name:'الغداء',emoji:'☀️',time:'1:00 - 2:00 م',items:[
    /* ── بروتين (اختر واحداً) ── */
    {id:'l1',name:'لحوم / برجر مشوى / كبدة (60g)',detail:'2 علبة كبريت صغيرة',cal:130,prot:18,carb:0,fat:6,fiber:0,sugar:0,sodium:100},
    {id:'l2',name:'سنجق / بط / رومى / باتيه مشوى (60g)',detail:'2 علبة كبريت صغيرة',cal:140,prot:16,carb:0,fat:8,fiber:0,sugar:0,sodium:440},
    {id:'l3',name:'شاورما فراخ / حمام / أرانب (60g)',detail:'2 علبة كبريت صغيرة',cal:120,prot:17,carb:0,fat:5,fiber:0,sugar:0,sodium:80},
    {id:'l4',name:'جمبرى مخلى مسلوق / مشوى / بالفرن (60g)',detail:'2 علبة كبريت صغيرة',cal:72,prot:15,carb:0,fat:1,fiber:0,sugar:0,sodium:300},
    {id:'l5',name:'فول مدشوش (1 كوب = 200g = 8 م.ك)',detail:'بديل البروتين',cal:180,prot:12,carb:30,fat:1,fiber:8,sugar:1,sodium:400},
    {id:'l6',name:'عدس شورية (1 كوب = 200g = 8 م.ك)',detail:'بديل البروتين',cal:160,prot:12,carb:28,fat:1,fiber:8,sugar:2,sodium:10},
    /* ── دهون (اختر واحداً) ── */
    {id:'l7',name:'زيت زيتون / ذرة / دوار شمس (2 م.ص)',detail:'10ml',cal:80,prot:0,carb:0,fat:9,fiber:0,sugar:0,sodium:0},
    {id:'l8',name:'زبدة / سمنة بلدى / مايونيز (2 م.ص)',detail:'10g',cal:70,prot:0,carb:0,fat:8,fiber:0,sugar:0,sodium:60},
    {id:'l9',name:'قشطة / طحينة / سمسم (م.ك كبيرة)',detail:'15g',cal:90,prot:2,carb:3,fat:8,fiber:1,sugar:0,sodium:10},
    {id:'l10',name:'زيتون أسمر صغير (20 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'l11',name:'زيتون كبير (12 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    /* ── خضروات طازجة ── */
    {id:'l12',name:'خضروات طازجة متنوعة',detail:'خيار / قثة / فلفل / باذنجان / بنجر / طماطم / جزر — بدون قشور أو بذور',cal:25,prot:1,carb:5,fat:0,fiber:2,sugar:3,sodium:15},
    /* ── خضار مطهى ── */
    {id:'l13',name:'خضار مطهى (⅓ كوب = 50g)',detail:'ماعدا الخضروات النشوية — بدون قشور أو بذور',cal:20,prot:1,carb:4,fat:0,fiber:2,sugar:2,sodium:15},
    /* ── كربوهيدرات (اختر واحداً) ── */
    {id:'l14',name:'أرز (أبيض/بنى/بسمتى/كشرى) (3 م.ك ممسوحة)',detail:'30g',cal:110,prot:2,carb:24,fat:0,fiber:0,sugar:0,sodium:0},
    {id:'l15',name:'ماكرونة / شوفان / لسان عصفور (3 م.ك)',detail:'30g',cal:105,prot:4,carb:21,fat:1,fiber:1,sugar:1,sodium:3},
    {id:'l16',name:'برغل / فريك / شعير (3 م.ك ممسوحة)',detail:'30g',cal:100,prot:3,carb:21,fat:1,fiber:3,sugar:0,sodium:5},
    {id:'l17',name:'⅓ رغيف خبز تموين بلدى كبير',detail:'30g تقريباً',cal:80,prot:3,carb:16,fat:1,fiber:1,sugar:0,sodium:130},
    {id:'l18',name:'½ رغيف خبز أسمر / سن كبير',detail:'30g تقريباً',cal:70,prot:3,carb:14,fat:1,fiber:2,sugar:0,sodium:120},
    {id:'l19',name:'1 رغيف خبز أسمر صغير',detail:'30g',cal:75,prot:3,carb:15,fat:1,fiber:2,sugar:0,sodium:130},
    {id:'l20',name:'1 توست بنى / شوفان',detail:'30g',cal:78,prot:3,carb:14,fat:1,fiber:2,sugar:1,sodium:140},
    {id:'l21',name:'بطاطس / قلقاس / بسلة (½ كوب مطهى = 100g)',detail:'100g',cal:86,prot:2,carb:20,fat:0,fiber:3,sugar:2,sodium:5},
  ]},
  {id:'dinner',name:'العشاء',emoji:'🌙',time:'9:00 مساءً',items:[
    /* ── بروتين (اختر واحداً) ── */
    {id:'d1',name:'2 بياض بيض',detail:'بديل: 30 جرام لحوم',cal:34,prot:7,carb:0,fat:0,fiber:0,sugar:0,sodium:110},
    {id:'d2',name:'لحوم / برجر مشوى / كبدة (30g)',detail:'1 علبة كبريت صغيرة',cal:65,prot:9,carb:0,fat:3,fiber:0,sugar:0,sodium:50},
    {id:'d3',name:'سجق / بط / رومى / فراخ (30g)',detail:'1 علبة كبريت صغيرة',cal:70,prot:8,carb:0,fat:4,fiber:0,sugar:0,sodium:220},
    {id:'d4',name:'جبنة لبن طبيعى — دومتى / شيدر / موتزيريلا (30g)',detail:'2 علبة كبريت صغيرة',cal:90,prot:6,carb:1,fat:7,fiber:0,sugar:0,sodium:180},
    {id:'d5',name:'فتيلو / جبنة مزارع دينا / لبنة (30g)',detail:'2 علبة كبريت صغيرة',cal:75,prot:5,carb:2,fat:6,fiber:0,sugar:1,sodium:200},
    {id:'d6',name:'فول سودانى / مكسرات (م.ك كبيرة)',detail:'20g — بدون سكر',cal:115,prot:4,carb:4,fat:10,fiber:2,sugar:1,sodium:5},
    {id:'d7',name:'فول مدشوش (½ كوب = 100g = 4 م.ك)',detail:'بديل البروتين',cal:90,prot:6,carb:15,fat:0,fiber:4,sugar:0,sodium:200},
    {id:'d8',name:'شورية عدس (½ كوب = 100g = 4 م.ك)',detail:'بديل البروتين',cal:80,prot:6,carb:14,fat:0,fiber:4,sugar:1,sodium:5},
    /* ── دهون (اختر واحداً) ── */
    {id:'d9',name:'زيت زيتون / ذرة / دوار شمس (2 م.ص)',detail:'10ml',cal:80,prot:0,carb:0,fat:9,fiber:0,sugar:0,sodium:0},
    {id:'d10',name:'زبدة / سمنة بلدى / مايونيز (2 م.ص)',detail:'10g',cal:70,prot:0,carb:0,fat:8,fiber:0,sugar:0,sodium:60},
    {id:'d11',name:'قشطة / طحينة / سمسم (م.ك كبيرة)',detail:'15g',cal:90,prot:2,carb:3,fat:8,fiber:1,sugar:0,sodium:10},
    {id:'d12',name:'بذور شيا / بذور كتان (م.ك كبيرة)',detail:'15g',cal:72,prot:2,carb:4,fat:5,fiber:4,sugar:0,sodium:4},
    {id:'d13',name:'جوز الهند المبشور (م.ك كبيرة)',detail:'15g',cal:83,prot:1,carb:3,fat:8,fiber:2,sugar:1,sodium:4},
    {id:'d14',name:'زيتون أسمر صغير (20 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'d15',name:'زيتون كبير (12 حبة)',detail:'قليل الملح',cal:60,prot:0,carb:2,fat:6,fiber:2,sugar:0,sodium:300},
    {id:'d16',name:'أفوكادو (50g)',detail:'يضاف للجبن أو البيض أو الفول',cal:80,prot:1,carb:4,fat:7,fiber:3,sugar:0,sodium:4},
    /* ── خضروات ── */
    {id:'d17',name:'خضروات متنوعة',detail:'خيار / قثة / فلفل / باذنجان / بنجر / طماطم / جزر — بدون قشور أو بذور',cal:25,prot:1,carb:5,fat:0,fiber:2,sugar:3,sodium:15},
    /* ── كربوهيدرات (اختر واحداً) ── */
    {id:'d18',name:'⅓ رغيف خبز تموين بلدى',detail:'30g تقريباً',cal:80,prot:3,carb:16,fat:1,fiber:1,sugar:0,sodium:130},
    {id:'d19',name:'½ رغيف خبز أسمر / سن كبير',detail:'30g تقريباً',cal:70,prot:3,carb:14,fat:1,fiber:2,sugar:0,sodium:120},
    {id:'d20',name:'1 رغيف خبز أسمر صغير',detail:'30g',cal:75,prot:3,carb:15,fat:1,fiber:2,sugar:0,sodium:130},
    {id:'d21',name:'1 توست بنى / شوفان',detail:'30g',cal:78,prot:3,carb:14,fat:1,fiber:2,sugar:1,sodium:140},
    {id:'d22',name:'شوفان مطهى / كينوا / بليلة (3 م.ك ممسوحة)',detail:'30g',cal:110,prot:4,carb:20,fat:2,fiber:3,sugar:1,sodium:5},
    {id:'d23',name:'بطاطا / بطاطس / قرع عسلى (1 كوب = 100g)',detail:'100g',cal:86,prot:2,carb:20,fat:0,fiber:2,sugar:2,sodium:5},
  ]},
  {id:'snack',name:'الوجبة البينية',emoji:'🍎',time:'موزعة على مدار اليوم',items:[
    /* ── بروتين مكمل ── */
    {id:'sn0',name:'واي بروتين إيزوليت (1 سكوب)',detail:'~30g مسحوق · يُحضّر بالماء أو اللبن الخالى الدسم · يُؤخذ سكوبان على مدار اليوم',cal:120,prot:25,carb:2,fat:1,fiber:0,sugar:1,sodium:80},
    /* ── لبن ── */
    {id:'sn1',name:'لبن كامل الدسم خالى اللاكتوز (1 كوب = 250g)',detail:'',cal:150,prot:8,carb:12,fat:8,fiber:0,sugar:12,sodium:120},
    /* ── فاكهة (اختر واحدة) ── */
    {id:'sn2',name:'موز أخضر صغير / تفاح أخضر / كمثرى / جوافة (1 ثمرة = 100g)',detail:'100g',cal:60,prot:1,carb:15,fat:0,fiber:3,sugar:10,sodium:1},
    {id:'sn3',name:'كيوى / برتقال / خوخ / برقوق / شمشم (1 ثمرة)',detail:'100g',cal:55,prot:1,carb:13,fat:0,fiber:2,sugar:9,sodium:1},
    {id:'sn4',name:'شمام / توت / فراولة / بطيخ (1 كوب مقطع = 200g)',detail:'200g',cal:60,prot:1,carb:14,fat:0,fiber:2,sugar:10,sodium:5},
    {id:'sn5',name:'كريز / رمان / مانجو (½ كوب مقطع = 100g)',detail:'100g',cal:70,prot:1,carb:17,fat:0,fiber:2,sugar:14,sodium:1},
    {id:'sn6',name:'2 برقوق / 3 مشمش / 2 تين شوكى / 1 تين برشومى',detail:'حبات صغيرة',cal:45,prot:1,carb:11,fat:0,fiber:2,sugar:8,sodium:1},
    {id:'sn7',name:'3 بلح / 10 حبة عنب',detail:'',cal:60,prot:0,carb:16,fat:0,fiber:1,sugar:13,sodium:1},
    {id:'sn8',name:'فواكه مجففة (¼ كوب = 50g)',detail:'50g',cal:120,prot:1,carb:32,fat:0,fiber:2,sugar:28,sodium:5},
    /* ── بديل الفاكهة ── */
    {id:'sn9',name:'3 م.ص سكر / عسل / مربى / تمر / ديبس تمر أو رمان',detail:'= حصة فاكهة',cal:55,prot:0,carb:15,fat:0,fiber:0,sugar:14,sodium:2},
  ]},
];
const MEDS=[
  {id:'m1',name:'Gast-Reg',dose:'قبل الإفطار',reason:'قبل الأكل',time:'صباحاً',emoji:'💊',bg:'#E3F0FF'},
  {id:'m2',name:'Centrum',dose:'بعد الإفطار',reason:'مكمل فيتامينات',time:'صباحاً',emoji:'🌟',bg:'#FEF3E2'},
  {id:'m3',name:'Semabot',dose:'قرص — بعد الإفطار',reason:'بروبيوتيك',time:'صباحاً',emoji:'🧬',bg:'#F0EBFD'},
  {id:'m4',name:'Enterogermina',dose:'أمبول — صباحاً',reason:'بروبيوتيك معوى',time:'صباحاً',emoji:'🫙',bg:'#E6FAF4'},
  {id:'m5',name:'Gast-Reg',dose:'قبل الغداء',reason:'قبل الأكل',time:'مساءً',emoji:'💊',bg:'#E3F0FF'},
  {id:'m6',name:'Gast-Reg',dose:'قبل العشاء',reason:'قبل الأكل',time:'مساءً',emoji:'💊',bg:'#E3F0FF'},
  {id:'m7',name:'Semabot',dose:'قرص — بعد العشاء',reason:'بروبيوتيك',time:'مساءً',emoji:'🧬',bg:'#F0EBFD'},
];

let water=0,sel={},meds={},hist=[];
try{const s=JSON.parse(localStorage.getItem('abdo_v3')||'{}');water=s.w||0;sel=s.s||{};meds=s.m||{};hist=s.h||[];}catch(e){}
const persist=()=>localStorage.setItem('abdo_v3',JSON.stringify({w:water,s:sel,m:meds,h:hist}));

const todayShort=()=>new Date().toLocaleDateString('ar-EG',{month:'short',day:'numeric'});
const todayFull=()=>new Date().toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
document.getElementById('hdr-date').textContent=todayShort();

const totals=()=>{
  const t={cal:0,prot:0,carb:0,fat:0,fiber:0,sugar:0,sodium:0};
  MEALS.forEach(m=>m.items.forEach(it=>{if(sel[it.id]){const q=sel[it.id];t.cal+=it.cal*q;t.prot+=it.prot*q;t.carb+=it.carb*q;t.fat+=it.fat*q;t.fiber+=it.fiber*q;t.sugar+=it.sugar*q;t.sodium+=it.sodium*q;}}));
  return t;
};
const selItems=()=>{const a=[];MEALS.forEach(m=>m.items.forEach(it=>{if(sel[it.id])a.push({...it,qty:sel[it.id]});}));return a;};

function updateHeader(){
  const t=totals();
  const pct=Math.min(100,Math.round(t.cal/GOAL*100));
  document.getElementById('ring-num').textContent=t.cal;
  document.getElementById('hdr-con').textContent=t.cal.toLocaleString('ar');
  document.getElementById('hdr-rem').textContent=Math.max(0,GOAL-t.cal).toLocaleString('ar');
  document.getElementById('mp-p').textContent=t.prot+'g';
  document.getElementById('mp-c').textContent=t.carb+'g';
  document.getElementById('mp-f').textContent=t.fat+'g';
  const circ=194.8;
  document.getElementById('ring-arc').style.strokeDashoffset=Math.round(circ-(circ*pct/100));
}

function renderWater(){
  const c=document.getElementById('wcups');c.innerHTML='';
  for(let i=0;i<8;i++){
    const d=document.createElement('div');d.className='cup'+(i<water?' on':'');
    fastTap(d, ()=>{
      const prev=water;
      water=i<water?i:i+1;
      persist();
      renderWater();
      updateHeader();
      const badge=document.getElementById('wbadge');
      if(badge){
        badge.style.transform='scale(1.18)';
        badge.style.background=water>=8?'var(--blue)':'var(--blue-bg)';
        badge.style.color=water>=8?'#fff':'#004E7A';
        setTimeout(()=>{badge.style.transform='';},200);
      }
      if(water===8) showToast('🎉 أحسنت! أكملت 2 لتر ماء اليوم');
    };
    c.appendChild(d);
  }
  const badge=document.getElementById('wbadge');
  if(badge){
    badge.textContent=water+' / 8';
    badge.style.background=water>=8?'var(--blue)':'var(--blue-bg)';
    badge.style.color=water>=8?'#fff':'#004E7A';
  }
}
renderWater();

/* ── Category config per meal ── */
const MEAL_CATS={
  breakfast:[
    {key:'prot',label:'بروتين',icon:'ti-egg',color:'#00B87A',ids:['b1','b2','b3','b4']},
    {key:'fat', label:'دهون',icon:'ti-droplet',color:'#E8940A',ids:['b5','b6','b7','b8','b9','b10','b11','b12']},
    {key:'veg', label:'خضروات',icon:'ti-leaf',color:'#22C55E',ids:['b13']},
    {key:'milk',label:'لبن',icon:'ti-glass',color:'#0088CC',ids:['b14']},
    {key:'carb',label:'كارب',icon:'ti-bread',color:'#8B5CF6',ids:['b15','b16','b17','b18','b19','b20']},
  ],
  lunch:[
    {key:'prot',label:'بروتين',icon:'ti-egg',color:'#00B87A',ids:['l1','l2','l3','l4','l5','l6']},
    {key:'fat', label:'دهون',icon:'ti-droplet',color:'#E8940A',ids:['l7','l8','l9','l10','l11']},
    {key:'veg', label:'خضروات',icon:'ti-leaf',color:'#22C55E',ids:['l12','l13']},
    {key:'carb',label:'كارب',icon:'ti-bread',color:'#8B5CF6',ids:['l14','l15','l16','l17','l18','l19','l20','l21']},
  ],
  dinner:[
    {key:'prot',label:'بروتين',icon:'ti-egg',color:'#00B87A',ids:['d1','d2','d3','d4','d5','d6','d7','d8']},
    {key:'fat', label:'دهون',icon:'ti-droplet',color:'#E8940A',ids:['d9','d10','d11','d12','d13','d14','d15','d16']},
    {key:'veg', label:'خضروات',icon:'ti-leaf',color:'#22C55E',ids:['d17']},
    {key:'carb',label:'كارب',icon:'ti-bread',color:'#8B5CF6',ids:['d18','d19','d20','d21','d22','d23']},
  ],
  snack:[
    {key:'supp', label:'مكمل',icon:'ti-barbell',color:'#EF4444',ids:['sn0']},
    {key:'milk',label:'لبن',icon:'ti-glass',color:'#0088CC',ids:['sn1']},
    {key:'fruit',label:'فاكهة',icon:'ti-apple',color:'#22C55E',ids:['sn2','sn3','sn4','sn5','sn6','sn7','sn8','sn9']},
  ],
};

const MEAL_COLORS={
  breakfast:{bg:'linear-gradient(135deg,#FFF7E6,#FEF3D0)',accent:'#F59E0B',iconBg:'#FEF3E2'},
  lunch:    {bg:'linear-gradient(135deg,#E6F9F0,#D0F0E4)',accent:'#00B87A',iconBg:'#E6FAF4'},
  dinner:   {bg:'linear-gradient(135deg,#EDE9FE,#DDD6FE)',accent:'#7B52CC',iconBg:'#F0EBFD'},
  snack:    {bg:'linear-gradient(135deg,#FFE4E1,#FFD6CC)',accent:'#EF4444',iconBg:'#FEECEC'},
};

const CAT_DOT_COLOR={prot:'#00B87A',fat:'#E8940A',veg:'#22C55E',carb:'#8B5CF6',milk:'#0088CC',fruit:'#EF4444'};

// Track active category filter per meal
const mealCatFilter={};

function getCatForItem(mealId,itemId){
  const cats=MEAL_CATS[mealId]||[];
  for(const c of cats){if(c.ids.includes(itemId))return c.key;}
  return null;
}

function renderMeals(){
  const w=document.getElementById('meals-wrap');w.innerHTML='';\n  MEALS.forEach(m=>{\n    const cnt=m.items.filter(it=>sel[it.id]).length;\n    const mCal=m.items.reduce((s,it)=>s+(sel[it.id]?it.cal*sel[it.id]:0),0);\n    const colors=MEAL_COLORS[m.id]||{bg:'#F7F8FA',accent:'#00B87A',iconBg:'#E6FAF4'};\n    const cats=MEAL_CATS[m.id]||[];\n    const activeCat=mealCatFilter[m.id]||'all';\n\n    const visibleItems=activeCat==='all'?m.items:m.items.filter(it=>{\n      const cat=cats.find(c=>c.ids.includes(it.id));\n      return cat&&cat.key===activeCat;\n    });\n\n    const div=document.createElement('div');div.className='meal-block';\n    div.innerHTML=`\n      <div class=\"meal-hdr\" data-meal=\"${m.id}\" style=\"background:${colors.bg}\">\n        <div class=\"meal-emoji-wrap\" style=\"background:${colors.iconBg}\">\n          <span class=\"meal-emoji\">${m.emoji}</span>\n        </div>\n        <div class=\"meal-meta\">\n          <div class=\"meal-meta-name\">${m.name}</div>\n          <div class=\"meal-meta-sub\">\n            <i class=\"ti ti-clock\" style=\"font-size:10px\"></i>${m.time}${mCal?' · <b style=\"color:'+colors.accent+'\">'+mCal+' kcal</b>':''}\n          </div>\n        </div>\n        ${cnt?`<div class=\"meal-cnt\">${cnt} ✓</div>`:''}\n        <i class=\"ti ti-chevron-left meal-chev\" id=\"chev-${m.id}\"></i>\n      </div>\n      <div class=\"meal-items\" id=\"mi-${m.id}\">\n        ${cats.length>1?`\n        <div class=\"cat-tabs\" id=\"tabs-${m.id}\">\n          <div class=\"cat-tab${activeCat==='all'?' active':''}\" data-meal=\"${m.id}\" data-cat=\"all\">\n            <i class=\"ti ti-layout-list\"></i> الكل\n          </div>\n          ${cats.map(c=>`\n            <div class=\"cat-tab${activeCat===c.key?' active':''}\" data-meal=\"${m.id}\" data-cat=\"${c.key}\" style=\"${activeCat===c.key?'background:'+c.color+';border-color:'+c.color:''}\">\n              <i class=\"ti ${c.icon}\"></i> ${c.label}\n            </div>\n          `).join('')}\n        </div>`:''}\n        <div class=\"food-grid\">\n          ${visibleItems.map(it=>{\n            const isOn=!!sel[it.id];\n            const cat=cats.find(c=>c.ids.includes(it.id));\n            const dotColor=cat?cat.color:'#ccc';\n            return `\n            <div class=\"fitem${isOn?' selected':''}\" data-food=\"${it.id}\">\n              <div class=\"fchk${isOn?' on':''}\" id=\"chk-${it.id}\">${isOn?'<i class=\"ti ti-check\"></i>':''}</div>\n              <div class=\"fcat-dot\" style=\"background:${dotColor}\"></div>\n              <div class=\"fitem-info\">\n                <div class=\"fitem-name${isOn?' selected-name':''}\">${it.name}</div>\n                <div class=\"fitem-detail\">${it.detail}</div>\n              </div>\n              <div class=\"fitem-right\">\n                <div class=\"fitem-cal${isOn?' selected-cal':''}\">${it.cal} <span style=\"font-size:9px;font-weight:500;color:var(--txt3)\">kcal</span></div>\n                <div class=\"fitem-macros\">\n                  <span class=\"fmacro fmacro-p\">ب${it.prot}g</span>\n                  <span class=\"fmacro fmacro-c\">ك${it.carb}g</span>\n                  <span class=\"fmacro fmacro-f\">د${it.fat}g</span>\n                </div>\n                ${isOn?`<div class=\"qty-row\"><button class=\"qbtn\" data-qty=\"${it.id}\" data-d=\"-1\">−</button><div class=\"qnum\">${sel[it.id]}</div><button class=\"qbtn\" data-qty=\"${it.id}\" data-d=\"1\">+</button></div>`:''}\n              </div>\n            </div>`;\n          }).join('')}\n        </div>\n      </div>\n    `;\n\n    // Event delegation on this meal block\n    fastTap(div.querySelector('.meal-hdr'), ()=>toggleMeal(m.id));\n\n    div.querySelectorAll('.cat-tab').forEach(tab=>{\n      fastTap(tab, e=>{\n        e.stopPropagation();\n        setCat(tab.dataset.meal, tab.dataset.cat, e);\n      });\n    });\n\n    div.querySelectorAll('.fitem').forEach(fitem=>{\n      fastTap(fitem, ()=>toggleFood(fitem.dataset.food));\n    });\n\n    div.querySelectorAll('.qbtn').forEach(btn=>{\n      btn.addEventListener('touchstart', e=>{\n        e.stopPropagation();\n        e.preventDefault();\n        chQty(btn.dataset.qty, parseInt(btn.dataset.d));\n      }, {passive:false});\n      btn.addEventListener('click', e=>{\n        e.stopPropagation();\n        chQty(btn.dataset.qty, parseInt(btn.dataset.d));\n      });\n    });\n\n    w.appendChild(div);\n  });\n  renderLog();updateNF();updateHeader();\n}

function setCat(mealId,cat,e){
  if(e)e.stopPropagation();
  mealCatFilter[mealId]=cat;
  renderMeals();
  const mi=document.getElementById('mi-'+mealId);
  if(mi)mi.classList.add('open');
  const chev=document.getElementById('chev-'+mealId);
  if(chev)chev.classList.add('open');
}

function toggleMeal(id){
  const mi=document.getElementById('mi-'+id);
  const ch=document.getElementById('chev-'+id);
  mi.classList.toggle('open');
  ch.classList.toggle('open');
}
function toggleFood(id){
  // find which meal this item belongs to
  let mealId=null;
  MEALS.forEach(m=>m.items.forEach(it=>{if(it.id===id)mealId=m.id;}));
  const wasOn=!!sel[id];
  if(sel[id])delete sel[id];else sel[id]=1;
  persist();
  renderMeals();
  if(mealId){
    const mi=document.getElementById('mi-'+mealId);
    if(mi)mi.classList.add('open');
    const ch=document.getElementById('chev-'+mealId);
    if(ch)ch.classList.add('open');
  }
  if(!wasOn){
    // brief calorie flash feedback
    const ring=document.getElementById('ring-num');
    if(ring){ring.style.transform='scale(1.15)';ring.style.color='var(--teal)';setTimeout(()=>{ring.style.transform='';},200);}
  }
}
function chQty(id,d){
  let mealId=null;
  MEALS.forEach(m=>m.items.forEach(it=>{if(it.id===id)mealId=m.id;}));
  const v=(sel[id]||1)+d;
  if(v<1)delete sel[id];else sel[id]=v;
  persist();
  renderMeals();
  if(mealId){
    const mi=document.getElementById('mi-'+mealId);
    if(mi)mi.classList.add('open');
    const ch=document.getElementById('chev-'+mealId);
    if(ch)ch.classList.add('open');
  }
}

function renderLog(){
  const list=document.getElementById('log-list');
  const items=selItems();
  if(!items.length){list.innerHTML='<div class="empty-msg"><i class="ti ti-bowl"></i>لم تختر أي وجبة بعد</div>';return;}
  list.innerHTML=items.map(it=>`
    <div class="log-item">
      <div class="log-dot"></div>
      <div class="log-name">${it.name}</div>
      <span class="log-qty">×${it.qty}</span>
      <div class="log-cal">${it.cal*it.qty} kcal</div>
      <i class="ti ti-x log-x" data-food="${it.id}"></i>
    </div>
  `).join('');
  list.querySelectorAll('.log-x').forEach(x=>{
    fastTap(x, ()=>toggleFood(x.dataset.food));
  });
}

function updateNF(){
  const t=totals();
  const pct=v=>Math.min(100,Math.round(v));
  const cp=pct(t.cal/GOAL*100);
  document.getElementById('nf-con').textContent=t.cal;
  document.getElementById('nf-rem').textContent=Math.max(0,GOAL-t.cal);
  document.getElementById('nf-cbar').style.width=cp+'%';
  document.getElementById('nf-cbar').className='prog-fill'+(t.cal>GOAL?' over':'');
  document.getElementById('nf-cpct').textContent=cp+'%';
  document.getElementById('nf-prot').textContent=t.prot+'g';
  document.getElementById('nf-carb').textContent=t.carb+'g';
  document.getElementById('nf-fat').textContent=t.fat+'g';
  document.getElementById('nf-fiber').textContent=t.fiber+'g';
  document.getElementById('nf-sugar').textContent=t.sugar+'g';
  document.getElementById('nf-sodium').textContent=t.sodium+'mg';
  document.getElementById('bar-p').style.width=pct(t.prot/120*100)+'%';
  document.getElementById('bar-c').style.width=pct(t.carb/160*100)+'%';
  document.getElementById('bar-f').style.width=pct(t.fat/50*100)+'%';
  document.getElementById('bpct-p').textContent=pct(t.prot/120*100)+'%';
  document.getElementById('bpct-c').textContent=pct(t.carb/160*100)+'%';
  document.getElementById('bpct-f').textContent=pct(t.fat/50*100)+'%';
  const bd=document.getElementById('nf-bd');
  const items=selItems();
  if(!items.length){bd.innerHTML='<div class="empty-msg"><i class="ti ti-salad"></i>لم تختر وجبات بعد</div>';return;}
  const cs=['#00B87A','#0088CC','#E8940A','#E03E3E','#7B52CC'];
  bd.innerHTML=items.map((it,i)=>`
    <div class="log-item">
      <div class="log-dot" style="background:${cs[i%cs.length]}"></div>
      <div class="log-name">${it.name}</div>
      <span class="log-qty">×${it.qty}</span>
      <div class="log-cal" style="color:${cs[i%cs.length]}">${it.cal*it.qty} kcal</div>
    </div>
  `).join('');
}

function renderMeds(){
  const grid=document.getElementById('med-grid');
  const groups={};
  MEDS.forEach(m=>{if(!groups[m.time])groups[m.time]=[];groups[m.time].push(m);});
  const icons={'صباحاً':'ti-sun','مساءً':'ti-moon'};
  grid.innerHTML=Object.keys(groups).map(t=>`
    <div class="med-tg">
      <div class="med-tg-lbl"><i class="ti ${icons[t]||'ti-clock'}"></i>${t}</div>
      ${groups[t].map(m=>`
        <div class="med-card${meds[m.id]?' taken':''}" data-med="${m.id}">
          <div class="med-icon" style="background:${m.bg}">${m.emoji}</div>
          <div class="med-info">
            <div class="med-name">${m.name}</div>
            <div class="med-dose">${m.dose}</div>
            <div class="med-reason">${m.reason}</div>
          </div>
          <div class="med-toggle${meds[m.id]?' on':''}">${meds[m.id]?'<i class="ti ti-check" style="font-size:13px"></i>':''}</div>
        </div>
      `).join('')}
    </div>
  `).join('');
  grid.querySelectorAll('.med-card').forEach(card=>{
    fastTap(card, ()=>toggleMed(card.dataset.med));
  });
  const done=MEDS.filter(m=>meds[m.id]).length;
  document.getElementById('med-frac').textContent=done+' / '+MEDS.length;
  document.getElementById('med-pbar').style.width=Math.round(done/MEDS.length*100)+'%';
}
function toggleMed(id){
  meds[id]=!meds[id];
  persist();
  renderMeds();
  if(meds[id]){
    showToast('✅ تم تسجيل الدواء بنجاح');
  } else {
    showToast('↩️ تم إلغاء تسجيل الدواء');
  }
}
renderMeds();

function renderHistory(){
  const sw=document.getElementById('streak-wrap');
  const list=document.getElementById('hist-list');
  if(!hist.length){
    sw.innerHTML='';
    list.innerHTML='<div class="empty-msg"><i class="ti ti-calendar-off"></i>لا يوجد سجل بعد<br><span style="display:block;margin-top:4px;font-size:11px">احفظ يومك من تبويب الوجبات</span></div>';
    return;
  }
  const s=hist.length;
  sw.innerHTML=`
    <div class="streak-banner">
      <div><div class="streak-num">${s}</div><div class="streak-txt">يوم متتالي في السجل 🔥</div></div>
      <i class="ti ti-award streak-ico"></i>
    </div>
    <div class="motive"><i class="ti ti-sparkles"></i>${s>=7?'أداء استثنائي! أنت قدوة في الالتزام الصحي 💪':s>=3?'رائع! استمر على هذا الإيقاع المنتظم ✨':'كل يوم تُسجّله هو خطوة نحو صحة أفضل 🌱'}</div>
  `;
  list.innerHTML=hist.slice().reverse().map(day=>`
    <div class="hist-day">
      <div class="hist-dhdr">
        <i class="ti ti-calendar" style="font-size:16px;color:var(--txt3)"></i>
        <div class="hist-ddate">${day.date}</div>
        <div class="hist-dcal">${day.cal} kcal</div>
        <i class="ti ti-chevron-left" style="font-size:14px;color:var(--txt3)"></i>
      </div>
      <div class="hist-dbody">
        ${day.foods.length?`<div class="hist-sec"><div class="hist-slbl">الوجبات</div>${day.foods.map(f=>`<div class="hist-frow"><span>${f.n} ×${f.q}</span><span>${f.c} kcal</span></div>`).join('')}</div>`:''}
        <div class="hist-sec">
          <div class="hist-slbl">الماء</div>
          <div class="hist-water"><i class="ti ti-droplet"></i>${day.water} أكواب من 8</div>
        </div>
        <div class="hist-sec">
          <div class="hist-slbl">الأدوية</div>
          ${MEDS.map(m=>`<div class="hist-mrow"><span style="flex:1">${m.name} ${m.dose} (${m.time})</span><span class="hpill ${day.meds[m.id]?'ok':'no'}">${day.meds[m.id]?'تم':'فائت'}</span></div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
  list.querySelectorAll('.hist-dhdr').forEach(hdr=>{
    fastTap(hdr, ()=>hdr.nextElementSibling.classList.toggle('open'));
  });
}

function saveDay(){
  const items=selItems();
  if(!items.length&&water===0){showToast('⚠️ سجّل وجباتك أو الماء أولاً');return;}
  const t=totals();const k=todayKey();
  const day={k,date:todayFull(),cal:t.cal,water,foods:items.map(it=>({n:it.name,q:it.qty,c:it.cal*it.qty})),meds:{...meds}};
  const idx=hist.findIndex(h=>h.k===k);
  if(idx>=0)hist[idx]=day;else hist.push(day);
  persist();renderHistory();showToast('✅ تم الحفظ بنجاح — أحسنت يا عبد الرحمن!');
}

function clearHistory(){
  if(!hist.length){showToast('السجل فارغ');return;}
  if(!confirm('مسح كامل السجل؟'))return;
  hist=[];persist();renderHistory();showToast('تم المسح');
}

function exportExcel(){
  if(!hist.length){showToast('⚠️ لا يوجد سجل للتصدير');return;}
  const wb=XLSX.utils.book_new();
  const rows=[['التاريخ','السعرات','الماء (كوب)','أدوية مأخوذة','أدوية فائتة']];
  hist.forEach(day=>{
    const ok=MEDS.filter(m=>day.meds[m.id]).map(m=>m.name+' '+m.dose).join('، ');
    const no=MEDS.filter(m=>!day.meds[m.id]).map(m=>m.name+' '+m.dose).join('، ');
    rows.push([day.date,day.cal,day.water,ok||'—',no||'—']);
  });
  const ws=XLSX.utils.aoa_to_sheet(rows);
  ws['!cols']=[{wch:26},{wch:12},{wch:13},{wch:38},{wch:38}];
  XLSX.utils.book_append_sheet(wb,ws,'ملخص يومي');
  const r2=[['التاريخ','الوجبة','الكمية','السعرات']];
  hist.forEach(day=>day.foods.forEach(f=>r2.push([day.date,f.n,f.q,f.c])));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(r2),'تفصيل الوجبات');
  XLSX.writeFile(wb,'تقرير_'+new Date().toISOString().slice(0,10)+'.xlsx');
  showToast('تم التصدير 📊');
}

function switchTab(name,el){
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('panel-'+name).classList.add('active');
  if(name==='hist')renderHistory();
}

let tt;
function showToast(msg){
  const t=document.getElementById('toast');
  t.innerHTML=msg;
  t.classList.add('show');
  clearTimeout(tt);
  tt=setTimeout(()=>t.classList.remove('show'),2600);
}

renderMeals();

// ── Wire up nav buttons with fastTap ──
document.querySelectorAll('.nav-btn').forEach(btn=>{
  const m=btn.getAttribute('onclick') && btn.getAttribute('onclick').match(/'([^']+)'/);
  if(!m)return;
  const name=m[1];
  btn.removeAttribute('onclick');
  fastTap(btn, ()=>switchTab(name, btn));
});
// ── Wire save/export/clear buttons ──
['saveDay','exportExcel','clearHistory'].forEach(fnName=>{
  const b=document.querySelector(`[onclick="${fnName}()"]`);
  if(!b)return;
  b.removeAttribute('onclick');
  fastTap(b, window[fnName]);
});

// ── App entrance animation ──
(function(){
  const app=document.querySelector('.app');
  app.style.cssText+='opacity:0;transform:translateY(10px)';
  setTimeout(()=>{
    app.style.transition='opacity .45s ease, transform .45s ease';
    app.style.opacity='1';
    app.style.transform='translateY(0)';
  },60);
})();

// ── Time-based greeting ──
setTimeout(()=>{
  const h=new Date().getHours();
  let greet='';
  if(h>=5&&h<12) greet='☀️ صباح الخير يا عبد الرحمن!';
  else if(h>=12&&h<18) greet='🌤️ نهارك سعيد يا عبد الرحمن!';
  else greet='🌙 مساء الخير يا عبد الرحمن!';
  showToast(greet);
},800);
