// Crtanje, interakcija i izvoz: sve se odvija lokalno u pregledniku.
const $ = id => document.getElementById(id);
const canvas = $('tank'), ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;
const species = {gold:{name:'Zlatna ribica',zone:1,color:'#f4a335'},clown:{name:'Riba klaun',zone:1,color:'#f47932'},betta:{name:'Betta',zone:0,color:'#a755c7'},neon:{name:'Neon tetra',zone:1,color:'#25c8e4'},cat:{name:'Som',zone:2,color:'#8b9b9f'}};
const decorations = {
    plant: 'Vodena trava',
    rock: 'Kamenje',
    shell: 'Školjka',
    coral: 'Koralj',
    dzeko: 'Edin Džeko'
};

const dzekoImg = new Image();
dzekoImg.src = 'slike/dzeko.webp';
const bounds = [[58,165],[190,370],[405,485]];
const key='ipi-akvarijum-v1';
let items=[], selected=null, dragging=null, food=[], nextId=1, last=0;
const bubbles=Array.from({length:24},(_,i)=>({x:30+(i*173)%940,y:(i*71)%510,r:2+i%5,s:13+i%13}));
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function msg(s){$('status').textContent=s;}
function update(){ $('count').textContent=`Ribe: ${items.filter(o=>species[o.type]).length} | Dekoracije: ${items.filter(o=>decorations[o.type]).length}`; $('remove').disabled=selected===null; }
function constrain(o){o.x=clamp(o.x,55,W-55);let b=species[o.type]&&$('zones').checked?bounds[species[o.type].zone]:[48,H-48];o.y=clamp(o.y,b[0],b[1]);}
function add(type){const s=species[type];let o={id:nextId++,type,x:100+Math.random()*800,y:s?(bounds[s.zone][0]+bounds[s.zone][1])/2:500,dir:Math.random()>.5?1:-1};constrain(o);items.push(o);selected=o.id;update();msg('Element dodan. Povuci ga za premještanje.');}
function ellipse(x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();}
function path(points,fill,stroke){ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}}
function fish(o,t){const c=species[o.type].color, wave=Math.sin(t*6+o.id)*5;ctx.scale(o.dir,1);if(o.type==='betta'){path([[-17,0],[-66,-37+wave],[-55,0],[-66,37+wave]],'#7543a9');ellipse(-24,0,25,23,'#bd73df');}else{path([[-22,0],[-49,-22+wave],[-43,0],[-49,22+wave]],c);}
if(o.type==='cat'){ellipse(0,0,36,13,c);path([[-12,-9],[0,-30],[12,-9]],'#667d84');ctx.strokeStyle='#d6e0df';ctx.lineWidth=2;for(let j=-1;j<=1;j++){ctx.beginPath();ctx.moveTo(26,5);ctx.lineTo(49,5+j*11);ctx.stroke();}}
else{ellipse(0,0,o.type==='neon'?33:31,o.type==='neon'?11:20,c);path([[-15,-13],[-6,-30],[12,-15]],c);path([[-10,12],[-2,27],[12,14]],c);}
if(o.type==='clown'){ctx.save();ctx.beginPath();ctx.ellipse(0,0,31,20,0,0,Math.PI*2);ctx.clip();ctx.fillStyle='#fff6e9';ctx.fillRect(-19,-25,9,50);ctx.fillRect(8,-25,8,50);ctx.restore();}
if(o.type==='neon'){ctx.fillStyle='#eb4b70';ctx.fillRect(-26,2,43,5);ctx.fillStyle='#b9fbff';ctx.fillRect(-23,-5,44,3);}
if(o.type==='gold')ellipse(-3,5,12,6,'#e88a20');ellipse(19,-5,6,6,'#fff');ellipse(21,-5,3,3,'#17365d');}
function decor(o){if (o.type === 'dzeko') {
    if (dzekoImg.complete && dzekoImg.naturalWidth > 0) {
        ctx.drawImage(dzekoImg, -50, -55, 100, 110);
    }
    return;
}if(o.type==='plant'){for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(i*4,20);ctx.quadraticCurveTo(i*23,-5,i*15,-56+Math.abs(i)*7);ctx.quadraticCurveTo(i*7,-10,i*4+5,20);ctx.fillStyle=i%2?'#42a978':'#197e59';ctx.fill();}}else if(o.type==='rock'){ellipse(-15,8,29,18,'#778b92');ellipse(18,11,25,15,'#a2b0ad');ellipse(-20,1,13,5,'#a4b4b7');}else if(o.type==='shell'){ctx.beginPath();ctx.moveTo(0,20);ctx.bezierCurveTo(-62,-15,-16,-48,0,-30);ctx.bezierCurveTo(22,-48,57,-15,0,20);ctx.fillStyle='#f0bdab';ctx.fill();ctx.strokeStyle='#bd8e80';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(0,20);ctx.lineTo(i*12,-23+Math.abs(i)*4);ctx.stroke();}}else{ctx.lineCap='round';ctx.lineWidth=10;ctx.strokeStyle='#eb856d';for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(0,23);ctx.quadraticCurveTo(i*10,-4,i*18,-38+Math.abs(i)*5);ctx.stroke();}ctx.lineCap='butt';}}
function render(t,exporting=false){const color=$('water').value;let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#c1edf0');g.addColorStop(.25,color);g.addColorStop(1,'#173d59');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.fillStyle='#ffffff12';for(let i=0;i<5;i++)path([[i*220,0],[i*220+45,0],[i*220+210,505],[i*220+125,505]],'#ffffff0b');ctx.beginPath();ctx.moveTo(0,510);ctx.quadraticCurveTo(170,489,340,510);ctx.quadraticCurveTo(600,535,780,507);ctx.quadraticCurveTo(900,494,1000,510);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();g=ctx.createLinearGradient(0,500,0,H);g.addColorStop(0,'#ead5a3');g.addColorStop(1,'#b89a6b');ctx.fillStyle=g;ctx.fill();for(let i=0;i<130;i++)ellipse((i*113)%W,523+(i*37)%53,1+i%3,1,'#b89a6b55');
if($('zones').checked&&!exporting){ctx.font='13px Arial';ctx.fillStyle='#ffffffb0';['POVRŠINA','SREDINA','DNO'].forEach((s,i)=>ctx.fillText(s,15,[32,205,400][i]));ctx.strokeStyle='#ffffff40';ctx.setLineDash([6,8]);[178,388].forEach(y=>{ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();});ctx.setLineDash([]);}
for(const b of bubbles){const y=((b.y-t*b.s)%510+510)%510;ctx.beginPath();ctx.arc(b.x+Math.sin(t+b.x)*5,y,b.r,0,Math.PI*2);ctx.strokeStyle='#e2f8ff99';ctx.lineWidth=1.3;ctx.stroke();}
for(const o of items){ctx.save();ctx.translate(o.x,o.y);if(species[o.type])fish(o,t);else decor(o);ctx.restore();if(o.id===selected&&!exporting){ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.strokeRect(o.x-58,o.y-55,116,110);ctx.setLineDash([]);}}
for(const p of food)ellipse(p.x,p.y,3,3,'#e3b16b');}
function frame(ms){const t=ms/1000,dt=Math.min(.05,t-last||0);last=t;for(const p of food)p.y+=28*dt;food=food.filter(p=>p.y<520&&t-p.born<18);if($('swim').checked&&!dragging){for(const o of items){if(!species[o.type]||o.id===selected)continue;const target=food.find(p=>Math.hypot(p.x-o.x,p.y-o.y)<230);if(target){o.dir=target.x>o.x?1:-1;o.x+=clamp(target.x-o.x,-55*dt,55*dt);o.y+=clamp(target.y-o.y,-35*dt,35*dt);if(Math.hypot(target.x-o.x,target.y-o.y)<25)food=food.filter(p=>p!==target);}else{o.x+=o.dir*(18+(o.id%4)*6)*dt;o.y+=Math.sin(t*1.8+o.id)*5*dt;}if(o.x<58||o.x>W-58)o.dir*=-1;constrain(o);}}render(t);requestAnimationFrame(frame);}
function coords(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};}
canvas.addEventListener('pointerdown',e=>{const p=coords(e);const o=[...items].reverse().find(a=>Math.abs(a.x-p.x)<55&&Math.abs(a.y-p.y)<50);selected=o?o.id:null;dragging=o?{o,dx:p.x-o.x,dy:p.y-o.y}:null;if(o)canvas.setPointerCapture(e.pointerId);update();});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;const p=coords(e);dragging.o.x=p.x-dragging.dx;dragging.o.y=p.y-dragging.dy;constrain(dragging.o);});
function endDrag(){dragging=null;}canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
function remove(){items=items.filter(o=>o.id!==selected);selected=null;update();msg('Element obrisan.');}canvas.addEventListener('keydown',e=>{if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();remove();}});
$('addFish').onclick=()=>add($('fish').value);$('addDecor').onclick=()=>add($('decor').value);$('remove').onclick=remove;
$('zones').onchange=()=>{items.forEach(constrain);msg($('zones').checked?'Zone staništa uključene.':'Slobodno premještanje uključeno.');};
$('feed').onclick=()=>{for(let i=0;i<18;i++)food.push({x:100+Math.random()*800,y:15+Math.random()*65,born:last});msg('Hrana dodana. Ribe plivaju prema hrani kada im je blizu.');};
$('save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify({items,water:$('water').value,zones:$('zones').checked,swim:$('swim').checked,nextId}));msg('Akvarijum sačuvan u pregledniku.');}catch(e){msg('Lokalno spremanje nije dostupno.');}};
$('clear').onclick=()=>{if(confirm('Očistiti cijeli akvarijum?')){items=[];food=[];selected=null;update();msg('Akvarijum očišćen.');}};
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('png').onclick=()=>{render(last,true);canvas.toBlob(b=>{if(b)download(b,'akvarijum.png');},'image/png');render(last);};
// Mali PDF izvoz: JPEG iz canvasa kao jedna slika na A4 stranici.
function makePDF(jpeg){const enc=new TextEncoder(), parts=[], offsets=[0];let size=0;function put(v){const b=typeof v==='string'?enc.encode(v):v;parts.push(b);size+=b.length;}function obj(n,v){offsets[n]=size;put(n+' 0 obj\n'+v+'\nendobj\n');}put('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');offsets[4]=size;put('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream\n');put(jpeg);put('\nendstream\nendobj\n');const content='q\n782 0 0 453.56 30 70.72 cm\n/Im0 Do\nQ\n';obj(5,'<< /Length '+enc.encode(content).length+' >>\nstream\n'+content+'endstream');const xref=size;put('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)put(String(offsets[i]).padStart(10,'0')+' 00000 n \n');put('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'});}
$('pdf').onclick=()=>{render(last,true);const data=canvas.toDataURL('image/jpeg',.95).split(',')[1];const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));download(makePDF(bytes),'akvarijum.pdf');render(last);};
$('sendMailBtn').onclick=()=>{$('recipientEmail').value='';$('mailModal').showModal();$('recipientEmail').focus();};$('cancelMailBtn').onclick=()=>$('mailModal').close();$('mailModal').addEventListener('click',e=>{if(e.target===$('mailModal'))$('mailModal').close();});
$('mailForm').addEventListener('submit',e=>{e.preventDefault();const summary=Object.entries({...species,...Object.fromEntries(Object.entries(decorations).map(([k,v])=>[k,{name:v}]))}).map(([k,v])=>`${v.name}: ${items.filter(o=>o.type===k).length}`).join('\n');const body='Pozdrav!\n\nMoj akvarijum:\n'+summary+'\n\nPNG ili PDF dokument prilažem ručno.';$('mailModal').close();window.location.href='mailto:'+$('recipientEmail').value.trim()+'?subject='+encodeURIComponent('Interaktivni akvarijum')+'&body='+encodeURIComponent(body);});
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Array.isArray(saved.items)){items=saved.items.filter(o=>species[o.type]||decorations[o.type]);nextId=saved.nextId||1;$('water').value=saved.water||'#367da5';$('zones').checked=saved.zones!==false;$('swim').checked=saved.swim!==false;items.forEach(constrain);msg('Sačuvani akvarijum učitan.');}else{add('gold');add('clown');add('betta');add('neon');add('cat');add('plant');add('rock');add('shell');selected=null;}}catch(e){msg('Lokalna pohrana nije dostupna.');}update();requestAnimationFrame(frame);
