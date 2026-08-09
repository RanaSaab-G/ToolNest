/* ToolNest shared app logic — used by index.html (hub) and every /tools/*.html page */

const toolDefs=[
{id:'json',slug:'json-formatter',cat:'developer',icon:'🧾',name:'JSON Formatter',desc:'Format and validate JSON.',run:jsonTool},
{id:'jwt',slug:'jwt-decoder',cat:'developer',icon:'🔐',name:'JWT Decoder',desc:'Decode JWT header and payload locally.',run:jwtTool},
{id:'base64',slug:'base64-encoder-decoder',cat:'developer',icon:'🔤',name:'Base64 Encoder',desc:'Encode and decode Base64 text.',run:base64Tool},
{id:'url',slug:'url-encoder-decoder',cat:'developer',icon:'🔗',name:'URL Encoder',desc:'Encode or decode URL components.',run:urlTool},
{id:'regex',slug:'regex-tester',cat:'developer',icon:'🧪',name:'Regex Tester',desc:'Test regular expressions against text.',run:regexTool},
{id:'uuid',slug:'uuid-generator',cat:'developer',icon:'🆔',name:'UUID Generator',desc:'Generate random UUIDs.',run:uuidTool},
{id:'hash',slug:'sha256-hash-generator',cat:'developer',icon:'#️⃣',name:'SHA-256 Hash',desc:'Hash text using SHA-256.',run:hashTool},
{id:'timestamp',slug:'timestamp-converter',cat:'developer',icon:'⏱️',name:'Timestamp Converter',desc:'Convert Unix timestamps and dates.',run:timestampTool},
{id:'cron',slug:'cron-expression-generator',cat:'developer',icon:'⏰',name:'Cron Helper',desc:'Generate common cron expressions.',run:cronTool},
{id:'http',slug:'http-status-codes',cat:'developer',icon:'🌐',name:'HTTP Status Codes',desc:'Look up common HTTP status codes.',run:httpTool},
{id:'token',slug:'ai-token-cost-calculator',cat:'ai',icon:'🤖',name:'AI Token Cost',desc:'Estimate input/output token costs.',run:tokenTool},
{id:'prompt',slug:'ai-prompt-builder',cat:'ai',icon:'✨',name:'Prompt Builder',desc:'Build a reusable structured prompt.',run:promptTool},
{id:'image',slug:'image-compressor',cat:'image',icon:'🖼️',name:'Image Compressor',desc:'Compress images in your browser.',run:imageTool},
{id:'resize',slug:'image-resizer',cat:'image',icon:'📐',name:'Image Resizer',desc:'Resize an image locally.',run:resizeTool},
{id:'qr',slug:'qr-code-generator',cat:'image',icon:'▦',name:'QR Code Generator',desc:'Create a QR code from text or URL.',run:qrTool},
{id:'pdfmerge',slug:'pdf-merger',cat:'pdf',icon:'📄',name:'PDF Merger',desc:'Merge multiple PDFs locally.',run:pdfMergeTool},
{id:'textcounter',slug:'word-character-counter',cat:'text',icon:'🔢',name:'Word & Character Counter',desc:'Count words, characters and lines.',run:textCounterTool},
{id:'case',slug:'case-converter',cat:'text',icon:'Aa',name:'Case Converter',desc:'UPPER, lower, Title and more.',run:caseTool},
{id:'slug',slug:'slug-generator',cat:'text',icon:'🐌',name:'Slug Generator',desc:'Create URL-friendly slugs.',run:slugTool},
{id:'duplicate',slug:'duplicate-line-remover',cat:'text',icon:'🧹',name:'Duplicate Line Remover',desc:'Remove duplicate lines.',run:duplicateTool},
{id:'diff',slug:'text-diff-checker',cat:'text',icon:'↔️',name:'Text Diff',desc:'Compare two text blocks.',run:diffTool},
{id:'margin',slug:'profit-margin-calculator',cat:'calculator',icon:'💰',name:'Profit Margin',desc:'Calculate margin and markup.',run:marginTool},
{id:'roi',slug:'roi-calculator',cat:'calculator',icon:'📈',name:'ROI Calculator',desc:'Calculate return on investment.',run:roiTool},
{id:'discount',slug:'discount-calculator',cat:'calculator',icon:'🏷️',name:'Discount Calculator',desc:'Calculate sale price and savings.',run:discountTool},
{id:'compound',slug:'compound-interest-calculator',cat:'calculator',icon:'📊',name:'Compound Interest',desc:'Estimate future value.',run:compoundTool},
{id:'reading',slug:'reading-time-calculator',cat:'calculator',icon:'📖',name:'Reading Time',desc:'Estimate reading time from text.',run:readingTool},
{id:'password',slug:'password-generator',cat:'developer',icon:'🔑',name:'Password Generator',desc:'Generate strong random passwords.',run:passwordTool},
{id:'unit',slug:'unit-converter',cat:'calculator',icon:'📏',name:'Unit Converter',desc:'Convert length, weight and temperature.',run:unitTool},
{id:'age',slug:'age-calculator',cat:'calculator',icon:'🎂',name:'Age Calculator',desc:'Calculate exact age from date of birth.',run:ageTool},
{id:'bmi',slug:'bmi-calculator',cat:'calculator',icon:'⚖️',name:'BMI Calculator',desc:'Calculate Body Mass Index.',run:bmiTool},
{id:'percent',slug:'percentage-calculator',cat:'calculator',icon:'%',name:'Percentage Calculator',desc:'Calculate percentages, changes and ratios.',run:percentTool},
{id:'color',slug:'color-converter',cat:'image',icon:'🎨',name:'Color Converter',desc:'Convert colors between HEX, RGB and HSL.',run:colorTool},
{id:'lorem',slug:'lorem-ipsum-generator',cat:'text',icon:'📝',name:'Lorem Ipsum Generator',desc:'Generate placeholder Lorem Ipsum text.',run:loremTool}
];

/* ---------- Theme toggle (shared across all pages) ---------- */
function initTheme(){
 const btn=document.getElementById('themeBtn');
 if(!btn)return;
 btn.onclick=()=>{let d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme',d.dataset.theme);btn.textContent=d.dataset.theme==='dark'?'☀':'☾'};
 let saved=localStorage.getItem('theme');
 if(saved){document.documentElement.dataset.theme=saved;btn.textContent=saved==='dark'?'☀':'☾'}
}

/* ---------- Hub page (index.html): grid + inline tool opening ---------- */
function initHub(){
 const toolGrid=document.getElementById('toolGrid');
 if(!toolGrid)return;
 function renderTools(filter='all',query=''){
  toolGrid.innerHTML='';
  toolDefs.filter(t=>(filter==='all'||t.cat===filter)&&((t.name+' '+t.desc).toLowerCase().includes(query.toLowerCase()))).forEach(t=>{
   const a=document.createElement('a');a.className='card';a.href=t.slug+'.html';a.dataset.cat=t.cat;
   a.innerHTML=`<div class="icon">${t.icon}</div><h3>${t.name}</h3><p>${t.desc}</p><span class="tag">${t.cat}</span>`;
   toolGrid.appendChild(a)
  })
 }
 renderTools();
 const searchEl=document.getElementById('search');
 searchEl.oninput=e=>renderTools(document.querySelector('.cat.active').dataset.cat,e.target.value);
 document.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{document.querySelectorAll('.cat').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderTools(b.dataset.cat,searchEl.value)});
}

/* ---------- Standalone tool page: render the one tool + related tools ---------- */
function initStandaloneTool(){
 const area=document.getElementById('standaloneTool');
 if(!area)return;
 const id=area.dataset.toolId;
 const t=toolDefs.find(x=>x.id===id);
 if(!t)return;
 area.innerHTML=`<div class="tool active" id="activeTool"><div class="tool-head"><div><h1 style="font-size:22px;margin:0 0 6px">${t.icon} ${t.name}</h1><p>${t.desc}</p></div><a class="back" href="index.html#tools">← All tools</a></div>${t.run()}</div>`;
 window.currentTool=t.id;
 const rel=document.getElementById('relatedGrid');
 if(rel){
  toolDefs.filter(x=>x.cat===t.cat&&x.id!==t.id).slice(0,6).forEach(x=>{
   const a=document.createElement('a');a.className='card';a.href=x.slug+'.html';
   a.innerHTML=`<div class="icon">${x.icon}</div><h3>${x.name}</h3><p>${x.desc}</p><span class="tag">${x.cat}</span>`;
   rel.appendChild(a)
  })
 }
 document.getElementById('pdfs')?.addEventListener('change',()=>{const pn=document.getElementById('pn');if(pn)pn.textContent=[...pdfs.files].map(x=>x.name).join(' · ')});
}

document.addEventListener('DOMContentLoaded',()=>{initTheme();initHub();initStandaloneTool()});

/* ================= Tool implementations (unchanged logic) ================= */

function jsonTool(){return `<textarea id="j" class="textarea" placeholder='{"hello":"world"}'></textarea><div class="row"><button class="btn" onclick="doJSON()">Format & Validate</button><button class="btn secondary" onclick="j.value=''">Clear</button></div><div id="r" class="result"></div>`}
function doJSON(){try{j.value=JSON.stringify(JSON.parse(j.value),null,2);r.textContent='✓ Valid JSON'}catch(e){r.textContent='✗ Invalid JSON — '+e.message}}

function jwtTool(){return `<textarea id="jwt" class="textarea" placeholder="Paste a JWT here"></textarea><button class="btn" onclick="doJWT()">Decode</button><div id="jr" class="result"></div>`}
function doJWT(){try{let p=jwt.value.split('.')[1];p=p.replace(/-/g,'+').replace(/_/g,'/');jr.textContent=JSON.stringify(JSON.parse(decodeURIComponent(atob(p).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join(''))),null,2)}catch(e){jr.textContent='Invalid JWT or payload.'}}

function base64Tool(){return `<textarea id="b" class="textarea" placeholder="Text"></textarea><div class="row"><button class="btn" onclick="b.value=btoa(unescape(encodeURIComponent(b.value)))">Encode</button><button class="btn secondary" onclick="decodeB64()">Decode</button></div>`}
function decodeB64(){try{b.value=decodeURIComponent(escape(atob(b.value)))}catch(e){alert('Invalid Base64')}}

function urlTool(){return `<textarea id="u" class="textarea" placeholder="Text or URL"></textarea><div class="row"><button class="btn" onclick="u.value=encodeURIComponent(u.value)">Encode</button><button class="btn secondary" onclick="u.value=decodeURIComponent(u.value)">Decode</button></div>`}

function regexTool(){return `<div class="two"><input id="pat" class="input" placeholder="Regex, e.g. ^hello"><input id="flags" class="input" placeholder="Flags, e.g. gi"></div><textarea id="rt" class="textarea" placeholder="Text to test"></textarea><button class="btn" onclick="doRegex()">Test</button><div id="rr" class="result"></div>`}
function doRegex(){try{let m=rt.value.match(new RegExp(pat.value,flags.value));rr.textContent=m?'✓ Match found:\n'+m.join('\n'):'✗ No match'}catch(e){rr.textContent='Invalid regex: '+e.message}}

function uuidTool(){return `<input id="uc" class="input" value="5" type="number" min="1" max="100"><div class="row"><button class="btn" onclick="ug()">Generate</button></div><div id="ur" class="result"></div>`}
function ug(){let n=Math.min(100,Math.max(1,+uc.value||1));let a=[];for(let i=0;i<n;i++)a.push(crypto.randomUUID());ur.textContent=a.join('\n')}

function hashTool(){return `<textarea id="ht" class="textarea" placeholder="Text to hash"></textarea><button class="btn" onclick="doHash()">SHA-256</button><div id="hr" class="result"></div>`}
async function doHash(){let x=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ht.value));hr.textContent=[...new Uint8Array(x)].map(b=>b.toString(16).padStart(2,'0')).join('')}

function timestampTool(){return `<input id="ts" class="input" type="number" placeholder="Unix timestamp (seconds)"><div class="row"><button class="btn" onclick="tsToDate()">Timestamp → Date</button><button class="btn secondary" onclick="dateToTs()">Current Date → Timestamp</button></div><div id="tsr" class="result"></div>`}
function tsToDate(){tsr.textContent=new Date((+ts.value)*1000).toString()}
function dateToTs(){tsr.textContent=Math.floor(Date.now()/1000)}

function cronTool(){return `<select id="cronSel" class="input"><option value="* * * * *">Every minute</option><option value="0 * * * *">Every hour</option><option value="0 0 * * *">Every day at midnight</option><option value="0 9 * * 1-5">Weekdays at 09:00</option><option value="0 0 * * 0">Every Sunday at midnight</option></select><div id="cr" class="result"></div><button class="btn" onclick="cr.textContent=cronSel.value">Show expression</button>`}

function httpTool(){return `<select id="hs" class="input">${['200 OK','201 Created','204 No Content','301 Moved Permanently','302 Found','400 Bad Request','401 Unauthorized','403 Forbidden','404 Not Found','409 Conflict','429 Too Many Requests','500 Internal Server Error','502 Bad Gateway','503 Service Unavailable'].map(x=>`<option>${x}</option>`).join('')}</select><div class="result" id="hres"></div><button class="btn" onclick="hres.textContent=hs.value">Explain</button>`}

function tokenTool(){return `<div class="two"><input id="it" class="input" type="number" placeholder="Input tokens"><input id="ot" class="input" type="number" placeholder="Output tokens"></div><div class="two"><input id="ip" class="input" type="number" step="0.000001" placeholder="Input $ / 1M tokens"><input id="op" class="input" type="number" step="0.000001" placeholder="Output $ / 1M tokens"></div><button class="btn" onclick="tc()">Calculate</button><div id="tr" class="result"></div>`}
function tc(){let c=(+it.value||0)/1e6*(+ip.value||0)+(+ot.value||0)/1e6*(+op.value||0);tr.textContent=`Estimated cost: $${c.toFixed(6)}\n1,000 requests: $${(c*1000).toFixed(4)}\n1,000,000 requests: $${(c*1e6).toFixed(2)}`}

function promptTool(){return `<input id="pt" class="input" placeholder="Task / goal"><input id="pc" class="input" style="margin-top:10px" placeholder="Context"><input id="pf" class="input" style="margin-top:10px" placeholder="Desired output format"><button class="btn" style="margin-top:10px" onclick="buildP()">Build prompt</button><textarea id="pr" class="textarea" style="margin-top:12px"></textarea>`}
function buildP(){pr.value=`Task: ${pt.value}\nContext: ${pc.value}\nOutput format: ${pf.value}\n\nRequirements:\n- Be accurate and concise.\n- State assumptions when needed.`}

function imageTool(){return `<div class="drop"><input id="img" type="file" accept="image/*"><p class="mini">Files stay in your browser.</p></div><label>Quality: <input id="iq" type="range" min="10" max="100" value="75" oninput="iqv.textContent=this.value+'%'"> <span id="iqv">75%</span></label><div class="row"><button class="btn" onclick="compress()">Compress</button></div><div id="ir" class="result"></div>`}
function compress(){let f=img.files[0];if(!f){ir.textContent='Choose an image.';return}let im=new Image(),url=URL.createObjectURL(f);im.onload=()=>{let c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);c.toBlob(b=>{let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='compressed.jpg';a.textContent='Download compressed JPG';ir.innerHTML=`Original ${(f.size/1024).toFixed(1)} KB → ${(b.size/1024).toFixed(1)} KB<br><br>`;ir.appendChild(a)},'image/jpeg',iq.value/100)};im.src=url}

function resizeTool(){return `<input id="rf" type="file" accept="image/*"><div class="two"><input id="rw" class="input" type="number" placeholder="Width px"><input id="rh" class="input" type="number" placeholder="Height px"></div><button class="btn" onclick="resizeImg()">Resize</button><div id="rrr" class="result"></div>`}
function resizeImg(){let f=rf.files[0];if(!f){rrr.textContent='Choose an image.';return}let im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{let c=document.createElement('canvas');c.width=+rw.value||im.width;c.height=+rh.value||im.height;c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(b=>{let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='resized.jpg';a.textContent='Download resized image';rrr.innerHTML='';rrr.appendChild(a)},'image/jpeg',.9)};im.src=u}

function qrTool(){return `<input id="qi" class="input" placeholder="https://example.com"><button class="btn" style="margin-top:10px" onclick="qrg()">Generate QR</button><div id="qrout" class="qr"></div>`}
function qrg(){qrout.innerHTML='';let c=document.createElement('canvas');qrout.appendChild(c);QRCode.toCanvas(c,qi.value,{width:240,margin:2})}

function pdfMergeTool(){return `<input id="pdfs" type="file" accept="application/pdf" multiple><div id="pn" class="mini" style="margin:10px 0"></div><button class="btn" onclick="merge()">Merge PDFs</button><div id="pdfres" class="result"></div>`}
function merge(){let fs=[...pdfs.files];if(!fs.length){pdfres.textContent='Select PDFs.';return}(async()=>{try{let out=await PDFLib.PDFDocument.create();for(let f of fs){let d=await PDFLib.PDFDocument.load(await f.arrayBuffer());for(let p of await out.copyPages(d,d.getPageIndices()))out.addPage(p)}let bytes=await out.save(),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));a.download='merged.pdf';a.textContent='Download merged.pdf';pdfres.innerHTML='✓ Merged successfully.<br><br>';pdfres.appendChild(a)}catch(e){pdfres.textContent=e.message}})()}

function textCounterTool(){return `<textarea id="ct" class="textarea" placeholder="Paste text"></textarea><button class="btn" onclick="countText()">Count</button><div id="ctr" class="result"></div>`}
function countText(){let x=ct.value,words=x.trim()?x.trim().split(/\s+/).length:0;ctr.textContent=`Words: ${words}\nCharacters: ${x.length}\nCharacters without spaces: ${x.replace(/\s/g,'').length}\nLines: ${x?x.split(/\n/).length:0}`}

function caseTool(){return `<textarea id="casein" class="textarea"></textarea><div class="row"><button class="btn" onclick="casein.value=casein.value.toUpperCase()">UPPERCASE</button><button class="btn secondary" onclick="casein.value=casein.value.toLowerCase()">lowercase</button><button class="btn secondary" onclick="casein.value=casein.value.replace(/\w\S*/g,t=>t[0].toUpperCase()+t.slice(1).toLowerCase())">Title Case</button></div>`}

function slugTool(){return `<input id="si" class="input" placeholder="Your article title"><button class="btn" style="margin-top:10px" onclick="sl()">Generate slug</button><div id="sr" class="result"></div>`}
function sl(){sr.textContent=si.value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g,'').replace(/\s+/g,'-').replace(/-+/g,'-')}

function duplicateTool(){return `<textarea id="di" class="textarea"></textarea><button class="btn" onclick="di.value=[...new Set(di.value.split(/\r?\n/))].join('\n')">Remove duplicates</button>`}

function diffTool(){return `<div class="two"><textarea id="d1" class="textarea" placeholder="Text A"></textarea><textarea id="d2" class="textarea" placeholder="Text B"></textarea></div><button class="btn" onclick="df()">Compare</button><div id="dfr" class="result"></div>`}
function df(){let a=d1.value.split(/\n/),b=d2.value.split(/\n/),setb=new Set(b);dfr.textContent='Only in A:\n'+a.filter(x=>!setb.has(x)).join('\n')+'\n\nOnly in B:\n'+b.filter(x=>!new Set(a).has(x)).join('\n')}

function marginTool(){return `<div class="two"><input id="cost" class="input" type="number" placeholder="Cost"><input id="sell" class="input" type="number" placeholder="Selling price"></div><button class="btn" onclick="mg()">Calculate</button><div id="mgr" class="result"></div>`}
function mg(){let c=+cost.value,s=+sell.value,profit=s-c;mgr.textContent=`Profit: ${profit.toFixed(2)}\nMargin: ${s?(profit/s*100).toFixed(2):0}%\nMarkup: ${c?(profit/c*100).toFixed(2):0}%`}

function roiTool(){return `<div class="two"><input id="inv" class="input" type="number" placeholder="Investment"><input id="gain" class="input" type="number" placeholder="Return / gain"></div><button class="btn" onclick="roi()">Calculate</button><div id="roir" class="result"></div>`}
function roi(){roir.textContent=`ROI: ${inv.value?(((+gain.value-+inv.value)/+inv.value)*100).toFixed(2):0}%`}

function discountTool(){return `<div class="two"><input id="price" class="input" type="number" placeholder="Original price"><input id="disc" class="input" type="number" placeholder="Discount %"></div><button class="btn" onclick="dc()">Calculate</button><div id="dcr" class="result"></div>`}
function dc(){let p=+price.value,d=+disc.value,s=p*(1-d/100);dcr.textContent=`You save: ${(p-s).toFixed(2)}\nSale price: ${s.toFixed(2)}`}

function compoundTool(){return `<div class="two"><input id="principal" class="input" type="number" placeholder="Principal"><input id="rate" class="input" type="number" placeholder="Annual rate %"></div><div class="two"><input id="years" class="input" type="number" placeholder="Years"><input id="freq" class="input" value="12" type="number" placeholder="Compounds/year"></div><button class="btn" onclick="ci()">Calculate</button><div id="cir" class="result"></div>`}
function ci(){let p=+principal.value,r=+rate.value/100,n=+freq.value,y=+years.value,a=p*Math.pow(1+r/n,n*y);cir.textContent=`Future value: ${a.toFixed(2)}\nInterest earned: ${(a-p).toFixed(2)}`}

function readingTool(){return `<textarea id="readt" class="textarea"></textarea><input id="wpm" class="input" value="200" type="number" placeholder="Words per minute"><button class="btn" onclick="read()">Calculate</button><div id="readr" class="result"></div>`}
function read(){let w=readt.value.trim()?readt.value.trim().split(/\s+/).length:0,m=Math.ceil(w/(+wpm.value||200));readr.textContent=`Words: ${w}\nEstimated reading time: ${m} minute(s)`}

/* ---------- Password Generator ---------- */
function passwordTool(){return `<div class="row"><input id="pwlen" class="input" type="number" value="16" min="4" max="128" placeholder="Length"></div><div class="row"><label><input type="checkbox" id="pwUpper" checked> Uppercase (A-Z)</label><label><input type="checkbox" id="pwLower" checked> Lowercase (a-z)</label></div><div class="row"><label><input type="checkbox" id="pwNum" checked> Numbers (0-9)</label><label><input type="checkbox" id="pwSym" checked> Symbols (!@#$)</label></div><button class="btn" onclick="genPw()">Generate Password</button><div id="pwr" class="result"></div>`}
function genPw(){let U='ABCDEFGHIJKLMNOPQRSTUVWXYZ',L='abcdefghijklmnopqrstuvwxyz',N='0123456789',S='!@#$%^&*()-_=+[]{}';let chars='';if(pwUpper.checked)chars+=U;if(pwLower.checked)chars+=L;if(pwNum.checked)chars+=N;if(pwSym.checked)chars+=S;if(!chars){pwr.textContent='Select at least one character type.';return}let len=Math.min(128,Math.max(4,+pwlen.value||16));let arr=new Uint32Array(len);crypto.getRandomValues(arr);let out='';for(let i=0;i<len;i++)out+=chars[arr[i]%chars.length];pwr.textContent=out}

/* ---------- Unit Converter ---------- */
const UNIT_GROUPS={length:{Meters:1,Kilometers:1000,Centimeters:0.01,Millimeters:0.001,Miles:1609.344,Yards:0.9144,Feet:0.3048,Inches:0.0254},weight:{Kilograms:1000,Grams:1,Milligrams:0.001,Pounds:453.592,Ounces:28.3495}};
function unitOptions(cat){if(cat==='temp')return ['Celsius','Fahrenheit','Kelvin'].map(u=>`<option>${u}</option>`).join('');return Object.keys(UNIT_GROUPS[cat]).map(u=>`<option>${u}</option>`).join('')}
function unitTool(){return `<select id="ucat" class="input" onchange="refreshUnitOptions()"><option value="length">Length</option><option value="weight">Weight</option><option value="temp">Temperature</option></select><div class="two" style="margin-top:10px"><input id="uval" class="input" type="number" value="1" oninput="uc()" placeholder="Value"><select id="ufrom" class="input" onchange="uc()">${unitOptions('length')}</select></div><select id="uto" class="input" onchange="uc()" style="margin-top:10px">${unitOptions('length')}</select><div id="ures" class="result" style="margin-top:12px"></div>`}
function refreshUnitOptions(){let cat=ucat.value;ufrom.innerHTML=unitOptions(cat);uto.innerHTML=unitOptions(cat);uc()}
function tempToCelsius(v,u){if(u==='Celsius')return v;if(u==='Fahrenheit')return (v-32)*5/9;return v-273.15}
function celsiusTo(v,u){if(u==='Celsius')return v;if(u==='Fahrenheit')return v*9/5+32;return v+273.15}
function uc(){let cat=ucat.value,v=+uval.value||0,from=ufrom.value,to=uto.value,out;if(cat==='temp'){out=celsiusTo(tempToCelsius(v,from),to)}else{let f=UNIT_GROUPS[cat];out=v*f[from]/f[to]}ures.textContent=`${v} ${from} = ${out.toFixed(4)} ${to}`}

/* ---------- Age Calculator ---------- */
function ageTool(){return `<input id="dob" class="input" type="date"><button class="btn" style="margin-top:10px" onclick="calcAge()">Calculate Age</button><div id="ager" class="result"></div>`}
function calcAge(){if(!dob.value){ager.textContent='Pick a date of birth.';return}let b=new Date(dob.value),n=new Date();let y=n.getFullYear()-b.getFullYear(),m=n.getMonth()-b.getMonth(),d=n.getDate()-b.getDate();if(d<0){m--;d+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(m<0){y--;m+=12}let totalDays=Math.floor((n-b)/86400000);ager.textContent=`${y} years, ${m} months, ${d} days\nTotal days: ${totalDays}`}

/* ---------- BMI Calculator ---------- */
function bmiTool(){return `<div class="two"><input id="bmiW" class="input" type="number" placeholder="Weight (kg)"><input id="bmiH" class="input" type="number" placeholder="Height (cm)"></div><button class="btn" onclick="calcBmi()">Calculate BMI</button><div id="bmir" class="result"></div>`}
function calcBmi(){let w=+bmiW.value,h=+bmiH.value/100;if(!w||!h){bmir.textContent='Enter weight and height.';return}let bmi=w/(h*h);let cat=bmi<18.5?'Underweight':bmi<25?'Normal weight':bmi<30?'Overweight':'Obese';bmir.textContent=`BMI: ${bmi.toFixed(1)}\nCategory: ${cat}`}

/* ---------- Percentage Calculator ---------- */
function percentTool(){return `<div class="toolbox"><p class="mini">X% of Y</p><div class="two"><input id="pX" class="input" type="number" placeholder="X (%)"><input id="pY" class="input" type="number" placeholder="Y"></div><button class="btn" style="margin-top:8px" onclick="pCalc1()">Calculate</button><div id="pr1" class="result"></div></div><div class="toolbox" style="margin-top:14px"><p class="mini">X is what % of Y</p><div class="two"><input id="pA" class="input" type="number" placeholder="X"><input id="pB" class="input" type="number" placeholder="Y"></div><button class="btn" style="margin-top:8px" onclick="pCalc2()">Calculate</button><div id="pr2" class="result"></div></div><div class="toolbox" style="margin-top:14px"><p class="mini">% change from X to Y</p><div class="two"><input id="pC" class="input" type="number" placeholder="From (X)"><input id="pD" class="input" type="number" placeholder="To (Y)"></div><button class="btn" style="margin-top:8px" onclick="pCalc3()">Calculate</button><div id="pr3" class="result"></div></div>`}
function pCalc1(){pr1.textContent=(+pX.value/100*+pY.value).toFixed(2)}
function pCalc2(){pr2.textContent=(+pB.value?(+pA.value/+pB.value*100):0).toFixed(2)+'%'}
function pCalc3(){let x=+pC.value,y=+pD.value;pr3.textContent=(x?((y-x)/x*100):0).toFixed(2)+'% change'}

/* ---------- Color Converter ---------- */
function hexToInfo(hex){let r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);let rr=r/255,gg=g/255,bb=b/255,max=Math.max(rr,gg,bb),min=Math.min(rr,gg,bb),h,s,l=(max+min)/2;if(max===min){h=s=0}else{let d=max-min;s=l>0.5?d/(2-max-min):d/(max+min);if(max===rr)h=(gg-bb)/d+(gg<bb?6:0);else if(max===gg)h=(bb-rr)/d+2;else h=(rr-gg)/d+4;h/=6}return `HEX: ${hex}\nRGB: rgb(${r}, ${g}, ${b})\nHSL: hsl(${Math.round(h*360)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`}
function colorTool(){return `<input id="colInput" type="color" value="#5b5ce2" class="input" style="height:50px;padding:4px" oninput="colChange()"><div class="two" style="margin-top:10px"><input id="colHex" class="input" value="#5b5ce2" placeholder="#5b5ce2" oninput="hexChange()"></div><div id="colr" class="result">${hexToInfo('#5b5ce2')}</div>`}
function colChange(){colHex.value=colInput.value;colr.textContent=hexToInfo(colInput.value)}
function hexChange(){let v=colHex.value.trim();if(/^#([0-9A-Fa-f]{6})$/.test(v)){colInput.value=v;colr.textContent=hexToInfo(v)}}

/* ---------- Lorem Ipsum Generator ---------- */
const LOREM_WORDS=['lorem','ipsum','dolor','sit','amet','consectetur','adipiscing','elit','sed','do','eiusmod','tempor','incididunt','ut','labore','et','dolore','magna','aliqua','enim','ad','minim','veniam','quis','nostrud','exercitation','ullamco','laboris','nisi','aliquip','ex','ea','commodo','consequat','duis','aute','irure','in','reprehenderit','voluptate','velit','esse','cillum','eu','fugiat','nulla','pariatur','excepteur','sint','occaecat','cupidatat','non','proident','sunt','culpa','qui','officia','deserunt','mollit','anim','id','est','laborum'];
function loremSentence(){let n=6+Math.floor(Math.random()*10),words=[];for(let i=0;i<n;i++)words.push(LOREM_WORDS[Math.floor(Math.random()*LOREM_WORDS.length)]);let s=words.join(' ');return s[0].toUpperCase()+s.slice(1)+'.'}
function loremTool(){return `<div class="two"><input id="loremCount" class="input" type="number" value="3" min="1" max="20" placeholder="Paragraphs"><select id="loremType" class="input"><option value="p">Paragraphs</option><option value="w">Words</option></select></div><button class="btn" style="margin-top:10px" onclick="genLorem()">Generate</button><textarea id="loremOut" class="textarea" style="margin-top:12px"></textarea>`}
function genLorem(){let n=Math.min(20,Math.max(1,+loremCount.value||3));if(loremType.value==='w'){let words=[];for(let i=0;i<n;i++)words.push(LOREM_WORDS[Math.floor(Math.random()*LOREM_WORDS.length)]);loremOut.value=words.join(' ')}else{let paras=[];for(let i=0;i<n;i++){let sentences=[];for(let j=0;j<4+Math.floor(Math.random()*3);j++)sentences.push(loremSentence());paras.push(sentences.join(' '))}loremOut.value=paras.join('\n\n')}}
