/* eService staff-ui.js — แดชบอร์ดใหม่ + ธีม/โลโก้/ชื่อหน่วยงาน (โหลดหลัง staff.html) */
(function(){
'use strict';
var BRAND={orgName:'',orgSub:'',primary:'#176B43',accent:'#2E8B57',logo:''};
var PRESETS=[['เขียวธรรมชาติ','#176B43','#2E8B57'],['น้ำเงินราชการ','#1E3A8A','#3B82F6'],['ม่วงอมชมพู','#6D28D9','#A855F7'],['ส้มอุ่น','#C2410C','#F97316'],['แดงเข้ม','#9F1239','#E11D48'],['เทาเข้ม','#334155','#64748B']];
var HEX=/^#[0-9a-fA-F]{6}$/;
function mix(hex,t){var n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;function m(c){return Math.round(c+(255-c)*t)}return'#'+[m(r),m(g),m(b)].map(function(x){return x.toString(16).padStart(2,'0')}).join('')}

/* ---- CSS ---- */
var css=document.createElement('style');css.textContent=
'.logo img{width:100%;height:100%;object-fit:contain;border-radius:inherit;background:#fff}'+
'.hero{display:flex;align-items:center;gap:14px;padding:18px;border-radius:18px;color:#fff;background:linear-gradient(135deg,var(--g),var(--g2));box-shadow:0 6px 18px rgba(0,0,0,.12);margin-bottom:12px}'+
'.hero .hl{width:56px;height:56px;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:26px;color:var(--g);flex:none;overflow:hidden}'+
'.hero .hl img{width:100%;height:100%;object-fit:contain}'+
'.hero h2{margin:0;font-size:20px;line-height:1.25}.hero p{margin:3px 0 0;opacity:.92;font-size:13.5px}'+
'.chips{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}.chips button{border:1px solid #d5e2d8;background:#fff;border-radius:999px;padding:7px 14px;font:inherit;font-size:13.5px;cursor:pointer}.chips button.on{background:var(--g);color:#fff;border-color:var(--g)}'+
'.kc{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:8px 0}'+
'.kcard{display:flex;gap:10px;align-items:center;text-align:left;background:#fff;border:1px solid #e3ece5;border-radius:16px;padding:12px;font:inherit;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.05)}.kcard:active{transform:scale(.98)}'+
'.kcard .ic{width:42px;height:42px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;flex:none}'+
'.kcard b{display:block;font-size:24px;line-height:1.1}.kcard span{font-size:12.5px;color:#5d6f64}'+
'.panel{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:12px}'+
'.donutw{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.donutw ul{list-style:none;margin:0;padding:0;flex:1;min-width:150px;font-size:13.5px}.donutw li{display:flex;gap:8px;align-items:center;margin:4px 0}.donutw li i{width:11px;height:11px;border-radius:3px;flex:none}.donutw li b{margin-left:auto}'+
'.gauges{display:flex;gap:14px;justify-content:space-around;flex-wrap:wrap}.gauge{text-align:center;font-size:13px;color:#5d6f64}.gauge svg{display:block;margin:auto}'+
'.dstack{margin:10px 0;cursor:pointer}.dstack .t{display:flex;font-size:13.5px;gap:8px}.dstack .t b{margin-left:auto}.dstack .bx{display:flex;height:12px;border-radius:99px;overflow:hidden;background:#eef3ef;margin-top:4px}'+
'.pv{border:1px dashed #cbd9ce;border-radius:16px;padding:0;overflow:hidden}.sw{display:flex;gap:8px;flex-wrap:wrap}.sw button{border:2px solid #fff;outline:1px solid #cdd8cf;width:38px;height:38px;border-radius:50%;cursor:pointer}'+
'.row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cp{display:flex;gap:8px;align-items:center}.cp input[type=color]{width:46px;height:38px;padding:0;border:1px solid #cdd8cf;border-radius:8px;background:#fff}';
document.head.appendChild(css);

/* ---- apply brand ---- */
function applyBrand(b){
  if(!b)return;BRAND=Object.assign({},BRAND,b);
  var p=HEX.test(BRAND.primary)?BRAND.primary:'#176B43',a=HEX.test(BRAND.accent)?BRAND.accent:'#2E8B57',r=document.documentElement.style;
  r.setProperty('--g',p);r.setProperty('--g2',a);r.setProperty('--lg',mix(p,.9));r.setProperty('--bg',mix(p,.96));
  var name=BRAND.orgName||'eService',el=document.getElementById('brandName'),lg=document.getElementById('brandLogo');
  if(el)el.textContent=name+' หลังบ้าน';
  if(lg)lg.innerHTML=BRAND.logo?'<img alt="" src="'+BRAND.logo+'">':'e';
  document.title=name+' หลังบ้าน';
  var m=document.querySelector('meta[name=theme-color]');if(m)m.content=p;
}
var _call=window.call;
window.call=async function(action,payload){var r=await _call(action,payload);if(action==='boMe'&&r&&r.brand)applyBrand(r.brand);return r};
window.applyBrand=applyBrand;

/* ---- nav + go ---- */
var _nav=window.buildNav;
window.buildNav=function(){_nav();if(ME&&ME.role==='ADMIN'){nav.push(['brand','🎨','ธีม/โลโก้']);var n=document.getElementById('nav');n.innerHTML=nav.map(function(x){return'<button data-v="'+x[0]+'"><i>'+x[1]+'</i>'+x[2]+'</button>'}).join('')}};
var _go=window.go;
window.go=function(v,params){
  if(v!=='brand')return _go(v,params);
  view='brand';document.querySelectorAll('#nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v==='brand')});
  scrollTo(0,0);vBrand();
};

/* ---- charts ---- */
var PAL={RECEIVED:'#64748B',VERIFYING:'#0EA5E9',WAITING_DOCUMENT:'#F59E0B',ASSIGNED:'#8B5CF6',IN_PROGRESS:'#3B82F6',WAITING_APPROVAL:'#F97316',COMPLETED:'#16A34A',REJECTED:'#DC2626',CANCELLED:'#94A3B8',PAID:'#0D9488'};
function colorFor(code,i){return PAL[code]||['#64748B','#0EA5E9','#F59E0B','#8B5CF6','#3B82F6','#16A34A'][i%6]}
function donut(items,total){
  var R=52,C=2*Math.PI*R,off=0,segs='';
  items.forEach(function(it){var len=total?it.n/total*C:0;segs+='<circle r="'+R+'" cx="70" cy="70" fill="none" stroke="'+it.c+'" stroke-width="22" stroke-dasharray="'+len+' '+(C-len)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 70 70)"><title>'+esc(it.l)+' '+it.n+'</title></circle>';off+=len});
  return'<svg viewBox="0 0 140 140" width="150" height="150"><circle r="'+R+'" cx="70" cy="70" fill="none" stroke="#eef3ef" stroke-width="22"/>'+segs+'<text x="70" y="68" text-anchor="middle" font-size="24" font-weight="800" fill="#1f2d25">'+total+'</text><text x="70" y="86" text-anchor="middle" font-size="11" fill="#5d6f64">คำร้อง</text></svg>';
}
function ring(pct,label,color){
  var R=34,C=2*Math.PI*R,p=Math.max(0,Math.min(100,+pct||0)),len=p/100*C;
  return'<div class="gauge"><svg viewBox="0 0 90 90" width="96" height="96"><circle r="'+R+'" cx="45" cy="45" fill="none" stroke="#eef3ef" stroke-width="10"/><circle r="'+R+'" cx="45" cy="45" fill="none" stroke="'+color+'" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+len+' '+(C-len)+'" transform="rotate(-90 45 45)"/><text x="45" y="50" text-anchor="middle" font-size="17" font-weight="800" fill="#1f2d25">'+p+'%</text></svg>'+esc(label)+'</div>';
}
function bars(monthly){
  if(!monthly.length)return'<p class="mut">ยังไม่มีข้อมูล</p>';
  var max=Math.max(1,Math.max.apply(null,monthly.map(function(m){return Math.max(m.created,m.completed)}))),W=600,H=150,bw=W/monthly.length,g='';
  for(var i=0;i<=3;i++){var y=H-i/3*130;g+='<line x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="#e6eee8"/><text x="0" y="'+(y-3)+'" font-size="9" fill="#8a9a90">'+Math.round(max*i/3)+'</text>'}
  var b=monthly.map(function(m,i){var h1=m.created/max*130,h2=m.completed/max*130,x=i*bw+8,w=Math.max(4,bw/2-8);return'<rect rx="3" x="'+x+'" y="'+(H-h1)+'" width="'+w+'" height="'+h1+'" fill="var(--g2)"><title>'+monthLabel(m.month)+' รับ '+m.created+'</title></rect><rect rx="3" x="'+(x+w+2)+'" y="'+(H-h2)+'" width="'+w+'" height="'+h2+'" fill="#3984C6"><title>'+monthLabel(m.month)+' เสร็จ '+m.completed+'</title></rect><text x="'+(x+w)+'" y="168" font-size="10" text-anchor="middle" fill="#5d6f64">'+monthLabel(m.month)+'</text>'}).join('');
  return'<svg viewBox="0 0 '+W+' 175" style="width:100%">'+g+b+'</svg>';
}
function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

/* ---- dashboard ---- */
window.vDash=async function vDash(){
  var r=await call('boKpi',df),k=r.kpi,now=new Date();
  var today=ymd(now),d7=ymd(new Date(now-6*864e5)),d30=ymd(new Date(now-29*864e5)),y0=now.getFullYear()+'-01-01';
  var preset=!df.from&&!df.to?'all':(df.to===today&&df.from===d7?'7':(df.to===today&&df.from===d30?'30':(df.to===today&&df.from===y0?'y':'c')));
  var codes=Object.keys(r.byStatus),items=codes.map(function(c,i){return{l:CFG.statuses[c]||c,n:r.byStatus[c],c:colorFor(c,i)}}),total=k.total;
  function kc(n,l,ic,bg,grp){return'<button class="kcard" '+(grp?'data-grp="'+grp+'"':'data-x="1"')+'><span class="ic" style="background:'+bg+'">'+ic+'</span><div><b>'+n+'</b><span>'+l+'</span></div></button>'}
  var big=ME.role==='ADMIN'||ME.role==='EXEC';
  var dep=r.departments.map(function(d){var t=Math.max(1,d.total),ov=Math.min(d.overdue,d.open),op=d.open-ov;return'<div class="dstack" data-dept="'+esc(d.department)+'"><div class="t"><span>'+esc(d.department)+'</span><b>'+d.total+'</b></div><div class="bx"><i style="width:'+d.completed/t*100+'%;background:#16A34A"></i><i style="width:'+op/t*100+'%;background:#3B82F6"></i><i style="width:'+ov/t*100+'%;background:#DC2626"></i></div></div>'}).join('');
  var hello=ME&&ME.name?('สวัสดี '+esc(ME.name)):'สวัสดี';
  document.getElementById('main').innerHTML=
  '<div class="hero"><div class="hl">'+(BRAND.logo?'<img alt="" src="'+BRAND.logo+'">':'e')+'</div><div><h2>'+esc(BRAND.orgName||'eService')+'</h2><p>'+esc(BRAND.orgSub||'ระบบบริการประชาชนออนไลน์')+'</p><p>'+hello+' · '+new Intl.DateTimeFormat('th-TH',{dateStyle:'full'}).format(now)+' · ขอบเขต: '+esc(r.scope)+'</p></div></div>'+
  '<div class="chips" id="chips">'+[['all','ทั้งหมด'],['7','7 วัน'],['30','30 วัน'],['y','ปีนี้']].map(function(c){return'<button data-p="'+c[0]+'" class="'+(preset===c[0]?'on':'')+'">'+c[1]+'</button>'}).join('')+'<button data-p="c" class="'+(preset==='c'?'on':'')+'">กำหนดเอง</button></div>'+
  '<form class="filters card" id="dform" '+(preset==='c'||df.department||df.service?'':'hidden')+'><div><label>ตั้งแต่วันที่</label><input type="date" name="from" value="'+df.from+'"></div><div><label>ถึงวันที่</label><input type="date" name="to" value="'+df.to+'"></div>'+(big?'<div><label>กอง/หน่วยงาน</label><select name="department">'+deptOpts(df.department,'ทั้งหมด')+'</select></div>':'')+'<div><label>ประเภทบริการ</label><select name="service">'+opts(Object.entries(SVC).filter(function(x){return x[0]!=='default'}),df.service,'ทั้งหมด')+'</select></div><div class="row wide"><button class="btn">กรองข้อมูล</button><button type="button" class="btn sec" id="dreset">ล้างตัวกรอง</button></div></form>'+
  '<div class="kc">'+kc(k.total,'คำร้องทั้งหมด','📥','#E0F2FE','all')+kc(k.completed,'ปิดงานแล้ว','✅','#DCFCE7','closed')+kc(k.inProgress,'กำลังดำเนินการ','🛠','#DBEAFE','progress')+kc(k.waitingApproval,'รอตรวจสอบ/อนุมัติ','📝','#FFEDD5','approval')+kc(k.overdue,'เกินกำหนด SLA','⏰','#FEE2E2','overdue')+kc(k.unassigned,'ยังไม่มอบหมาย','👤','#FEF3C7','unassigned')+kc(k.near,'ใกล้ครบกำหนด','⚠️','#FEF9C3','near')+kc(k.avgHours,'เวลาเฉลี่ย (ชม.)','⏱','#F1F5F9')+'</div>'+
  '<div class="panel"><div class="card"><h3>สัดส่วนตามสถานะ</h3><div class="donutw">'+donut(items,total)+'<ul>'+(items.map(function(it){return'<li><i style="background:'+it.c+'"></i>'+esc(it.l)+'<b>'+it.n+'</b></li>'}).join('')||'<li class="mut">ยังไม่มีข้อมูล</li>')+'</ul></div></div>'+
  '<div class="card"><h3>ผลงานภาพรวม</h3><div class="gauges">'+ring(k.closedRate,'อัตราปิดงาน','#16A34A')+ring(k.slaRate,'ตรงตาม SLA','#3B82F6')+'</div><p class="mut" style="font-size:12.5px;text-align:center;margin:8px 0 0">ค้างอยู่ '+k.open+' เรื่อง · ปฏิเสธ/ยกเลิก '+(k.rejected+k.cancelled)+' เรื่อง</p></div></div>'+
  '<div class="panel"><div class="card"><h3>แนวโน้มรายเดือน <small class="mut">(<span style="color:var(--g2)">■</span> รับเรื่อง <span style="color:#3984C6">■</span> ปิดงาน)</small></h3>'+bars(r.monthly)+'</div>'+
  (big?'<div class="card"><h3>รายกอง <small class="mut">(<span style="color:#16A34A">■</span> ปิด <span style="color:#3B82F6">■</span> ค้าง <span style="color:#DC2626">■</span> เกิน SLA)</small></h3>'+(dep||'<p class="mut">ยังไม่มีข้อมูล</p>')+'</div>':'')+'</div>'+
  '<div class="card" style="margin-top:12px"><h3>งานเร่งด่วนที่ต้องสั่งการ</h3>'+(r.urgent.map(function(u){return'<button class="tk '+u.state+'" data-id="'+esc(u.ticketId)+'"><div class="r1"><b class="id">'+esc(u.ticketId)+'</b><span class="pill st">'+esc(u.status)+'</span>'+(u.state==='overdue'?'<span class="pill overdue">เกินกำหนด</span>':'')+(u.priority==='ด่วน'?'<span class="pill urgent">ด่วน</span>':'')+'<span class="mut sp" style="text-align:right;font-size:12.5px">กำหนด '+fmt(u.due)+'</span></div><h4>'+esc(u.subject)+'</h4><p>'+esc(u.department)+'</p></button>'}).join('')||'<p class="mut">ไม่มีงานเร่งด่วน 🎉</p>')+'</div>'+
  '<p class="note">อัตราปิดงาน = ปิดงาน ÷ (ทั้งหมด − ยกเลิก); ตรง SLA = ปิดทันกำหนด ÷ ปิดทั้งหมด; เกินกำหนด = งานที่ยังไม่ปิดและเลยเวลา SLA (ไม่นับช่วงรอเอกสาร) · คลิกการ์ด/แถบกองเพื่อดูรายการต้นทาง</p>';
  var main=document.getElementById('main');
  document.getElementById('chips').onclick=function(e){var b=e.target.closest('button');if(!b)return;var p=b.dataset.p;
    if(p==='c'){document.getElementById('dform').hidden=false;return}
    df.from=p==='all'?'':p==='7'?d7:p==='30'?d30:y0;df.to=p==='all'?'':today;go('dash')};
  document.getElementById('dform').onsubmit=function(e){e.preventDefault();df=Object.fromEntries(new FormData(e.target));go('dash')};
  document.getElementById('dreset').onclick=function(){df={from:'',to:'',department:'',service:''};go('dash')};
  main.querySelectorAll('[data-grp]').forEach(function(b){b.onclick=function(){go('tickets',{group:b.dataset.grp==='all'?'':b.dataset.grp,department:df.department,service:df.service,from:df.from,to:df.to,mine:ME.role==='STAFF'})}});
  main.querySelectorAll('[data-dept]').forEach(function(b){b.onclick=function(){go('tickets',{department:b.dataset.dept,from:df.from,to:df.to,service:df.service})}});
  main.querySelectorAll('.tk[data-id]').forEach(function(b){b.onclick=function(){openTicket(b.dataset.id)}});
};

/* ---- brand view ---- */
function resizeLogo(file){return new Promise(function(res,rej){
  var img=new Image(),u=URL.createObjectURL(file);
  img.onload=function(){var s=Math.min(1,192/Math.max(img.width,img.height)),w=Math.round(img.width*s),h=Math.round(img.height*s),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(u);
    var out=c.toDataURL('image/png');if(out.length>44000)out=c.toDataURL('image/jpeg',.85);
    out.length>44000?rej(new Error('รูปโลโก้ซับซ้อนเกินไป ลองใช้รูปที่เรียบง่าย/ขนาดเล็กกว่านี้')):res(out)};
  img.onerror=function(){rej(new Error('เปิดไฟล์รูปไม่ได้'))};img.src=u})}
async function vBrand(){
  var f=Object.assign({},BRAND),main=document.getElementById('main');
  function pv(){var p=HEX.test(f.primary)?f.primary:'#176B43',a=HEX.test(f.accent)?f.accent:'#2E8B57';
    document.getElementById('pv').innerHTML='<div style="background:linear-gradient(135deg,'+p+','+a+');color:#fff;padding:16px;display:flex;gap:12px;align-items:center"><div style="width:52px;height:52px;border-radius:13px;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;color:'+p+';font-weight:800;font-size:24px">'+(f.logo?'<img alt="" style="width:100%;height:100%;object-fit:contain" src="'+f.logo+'">':'e')+'</div><div><b style="font-size:18px">'+esc(f.orgName||'ชื่อหน่วยงานของท่าน')+'</b><div style="opacity:.92;font-size:13px">'+esc(f.orgSub||'คำอธิบายใต้ชื่อ')+'</div></div></div><div style="padding:12px;display:flex;gap:8px;background:#fff"><span style="background:'+p+';color:#fff;border-radius:99px;padding:6px 14px;font-size:13px">ปุ่มหลัก</span><span style="background:'+mix(p,.9)+';color:'+p+';border-radius:99px;padding:6px 14px;font-size:13px">ป้ายสถานะ</span><span style="border:1px solid '+a+';color:'+a+';border-radius:99px;padding:6px 14px;font-size:13px">สีรอง</span></div>'}
  main.innerHTML='<h2>🎨 ธีม / โลโก้ / ชื่อหน่วยงาน</h2><div class="card"><label>ชื่อหน่วยงาน</label><input id="bn" maxlength="80" placeholder="เช่น เทศบาลตำบล…" value="'+esc(f.orgName)+'"><label style="margin-top:8px">ข้อความรอง (จังหวัด/สโลแกน)</label><input id="bs" maxlength="120" value="'+esc(f.orgSub)+'">'+
  '<label style="margin-top:12px">ชุดสีสำเร็จรูป</label><div class="sw" id="sw">'+PRESETS.map(function(p,i){return'<button type="button" data-i="'+i+'" title="'+p[0]+'" style="background:linear-gradient(135deg,'+p[1]+' 50%,'+p[2]+' 50%)"></button>'}).join('')+'</div>'+
  '<div class="row2" style="margin-top:10px"><div><label>สีหลัก</label><div class="cp"><input type="color" id="cp1" value="'+f.primary+'"><code id="ch1">'+f.primary+'</code></div></div><div><label>สีรอง</label><div class="cp"><input type="color" id="cp2" value="'+f.accent+'"><code id="ch2">'+f.accent+'</code></div></div></div>'+
  '<label style="margin-top:12px">โลโก้ (PNG/JPG — ระบบย่อให้อัตโนมัติ)</label><div class="row"><input type="file" id="lf" accept="image/png,image/jpeg,image/webp"><button type="button" class="btn sec" id="lc">ลบโลโก้</button></div></div>'+
  '<div class="card"><h3>ตัวอย่าง</h3><div class="pv" id="pv"></div></div><div class="row" style="margin:12px 0"><button class="btn" id="bsave">บันทึก</button><button class="btn sec" id="brev">คืนค่าเดิม</button></div><p class="note">การเปลี่ยนแปลงมีผลกับเจ้าหน้าที่ทุกคนในหน้าหลังบ้านนี้ (บันทึกใน Audit Log)</p>';
  function live(){f.orgName=document.getElementById('bn').value;f.orgSub=document.getElementById('bs').value;pv()}
  document.getElementById('bn').oninput=live;document.getElementById('bs').oninput=live;
  function setC(p,a){f.primary=p;f.accent=a;document.getElementById('cp1').value=p;document.getElementById('cp2').value=a;document.getElementById('ch1').textContent=p;document.getElementById('ch2').textContent=a;pv()}
  document.getElementById('sw').onclick=function(e){var b=e.target.closest('button');if(b){var p=PRESETS[+b.dataset.i];setC(p[1],p[2])}};
  document.getElementById('cp1').oninput=function(e){setC(e.target.value,f.accent)};document.getElementById('cp2').oninput=function(e){setC(f.primary,e.target.value)};
  document.getElementById('lf').onchange=async function(e){var fl=e.target.files[0];if(!fl)return;try{f.logo=await resizeLogo(fl);pv()}catch(x){toast(x.message)}};
  document.getElementById('lc').onclick=function(){f.logo='';document.getElementById('lf').value='';pv()};
  document.getElementById('brev').onclick=function(){vBrand()};
  document.getElementById('bsave').onclick=async function(e){var b=e.target;busy(b,true);try{var r=await call('boSaveBranding',{orgName:f.orgName,orgSub:f.orgSub,primary:f.primary,accent:f.accent,logo:f.logo});applyBrand(r.brand);toast('บันทึกแล้ว');vBrand()}catch(x){toast(x.message)}busy(b,false)};
  pv();
}
})();
