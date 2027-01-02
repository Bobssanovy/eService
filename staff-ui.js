/* eService staff-ui.js — แดชบอร์ดใหม่ + ธีม/โลโก้/ชื่อหน่วยงาน (โหลดหลัง staff.html) */
(function(){
'use strict';
var BRAND={orgName:'',orgSub:'',primary:'#176B43',accent:'#2E8B57',logo:''};var DEM=window.DEM='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCABgAGADASIAAhEBAxEB/8QAHAAAAQQDAQAAAAAAAAAAAAAABgMEBQcBAggA/8QAOBAAAQMDAgQDBQYGAwEAAAAAAQIDBAAFEQYhBxIxQRNRYRQiMnGBFUJSkaGxFiMkM2JjcoLR8P/EABkBAAIDAQAAAAAAAAAAAAAAAAIEAAEDBf/EACkRAAICAAUDAwUBAQAAAAAAAAECAAMEERIhMUFR0RMioTJhkcHwQoH/2gAMAwEAAhEDEQA/AOmaeg7Uyp3RGDEpspuJFdfeOG2xkmt21FbaFEYyAcUJcSpymbKmAyP6ufzojb/E82nxUo/7chHzIp5ozUUW9afjzEOpSOQE8xxjtg+oO30oGJQgng/3n8SAhswORCOsKUACSQAO9JsPIfb8Rs5QSQD5471HXqay20WC4nmVuoZ6ChstWtNZMJUJbTJU1jNM7dMblsjlcQpxGAsJPT1pWRJajFHjrCEqyApXTI9aJbFK689pRUg6ZifKRCiqkPHDSMcx8h50uN+hzQDxRvfJBas0EhydcXBHQAe6up+QSSonttRRpm6MXexx5kM80dZWhtX40oWUBX1Cc/WrTNs2HHH9/dILEA6eslicCm9K9qSo5QnqdU1pzmoZcDOLlpau2jneaSiJJiuofjSFq5Utug4TzK+6DnHN2yD2qm9Faret+r37ff2TCVMPhymXQEJTIzlDpHRPMdiR7p5uauj58Ri4Qn4k1pL0Z9tTTraui0kYIP0rmHiVpaRp65fZDd3hy4HJzxI92V4TiGz91p1WAoDoQFD1TvuxUEsQ1PwYvaGRhYnInR9ovMaagNZ8J9HuKbVsQRsR8/So/UMv2N13Phq8Ygtlahy5wBggfF5+lc/6J1+5ZrhFh6oKy2kpbROYdS4pKOiQ7gkOJTthWeYAdxtVl21U6bckWiRHUiXgoKnkc6MJOeYg7KTjoodiMVx8bXdUoqffPgidDDtXYS6/9EsCwPIeLslJQhsICdlpUCQTk83cU11BfIIbciKcQUhJW84r4W0J3Uo57Ad/oNzQNJuqra+89JadYg25ZemOFOeRDfbsMnolI7qqntQ6rm6nK4lsbbi2vmBdEqUhtcgj4fFUVDYdkJ2Hqd6PB024lNC7KOT4gYh0pOo7noJKzdQTNVahuKrUnwkuILXtLx5UQYYGDk9EAgZUepzyjrv0ppi2x7Rp22wIZUY8dhCEFSeUq2zkjsSSTj1qkuEukP4jcS/d7lGk2mA6laYFuT/SreG451gBKyOpA5j0yrtV/k11byoyROBEaVO7NyZk9KSrbNa0vGBPU4pvS5NSWZmovUNlgX+3OQ7pEjSWlA8vjtBwIVjZQB71JVFTJ7rsow7eApwf3HOyKzstFQzMioX2lC3vgjdZF5UymRp+DacBXtLEdaHDknKfDKlHP/YDerkgNRNPWTxH5bns0dhtMmdIVjn5EhOQnOATjoOpNCWq+I1tspeatbQu0xpXhuSHFYYQv8Ixus+g/Oom26Z1Xr6QxL1dIcg2cHnRHCfDUof4N/d/5K3rVqr8QAcQQqjp1My9auolaRqb4kfqe/N8RrDOtaHkWe6yVpVG9qWoMS2UrJSjPRCyQMnoSn8obhZwzuU65y2tT2i2w2Le6ltxMqCpTr2Rn3FBQQRj72FdatfVmm7Y/bWodwt6fs6OgNxnWBhUdI2AB/8AdjQ1b1at0y0PsGczqG0o+GM+f5rY8hvkfQ/SpXjat6h7Dn1/R8yNRYMnb3DuPEtqHFjQYrcWCw1HjNDlQ00gJSkeQApegTS/EaNeLqxaZ1snW26O5CW3U5QSASd9iNgeoo4UrAyTgVbKV+qWjBh7ZsVAdKxTUTWDJbjhwF5YKkpHcDqadUCsrDNTnNdJXmepaka3KquCY1vEv2K2yHwfeSn3fmdhQBq+XJg2C12W3veDc9QveEp/u01jLi/ok/qaKdcOcmnnT/sQP1qvOJsgt6wtG+Axp2e636KLShms6V14rf8AyNvnxJcdNG3UxXhDp6FdJDmpVRgIDDio1njrGQ22g4Lx81qO+fPPpi13JDac8y+nWgXRcxFp4VaaCfd54SVZHyKlH9f1pSzWI6gji53154tOZLMVCyhCEeZ+dZ4rE2NeaqhuO/SHh6FWoO3Bhqh9pw8oUCT2Peh6+aZtzrb0tkOw5DaVL54y+QEgZ3HSomXbW7JIS7bJ+Iav7jL7mQn1QfOiOJJVddPuKawXXGltg9AVYIB/alq7heWqsAJHabshqydDsZWrLypXFvSHMVrV7E4oq6nGHNzRvqS7xrK0t6VICklXI2kq3cX2SPM1F3KdadH2kypTjRltsJjvSUjKl4JIab+pP7npsJ6Jsc7iBeG9S6laLVlYV/Qwz0dwevqnI3P3jt0FEtBxVSVnYINz9+w/czaz0HZhuWPH27wo4dyXbtfbjcZBypDSUJA6J5ldB9E1YlQlhsMSyOTTC5ktyXA5yHfkwMYB8utTdM4er0qwplWPrYkT1Z+dYpncp7cGM86v3loZceSjuoIGT+4/OtjsMzMzvIXiO4EaXeP+1v8Ac1VvGWV7Pqy1KJ+LTstIHzSRRzJWvU+glpgLEq5qWlx5oKAXzBW4we2OnoKGOLmjr5qCRpifaIRW83EdhzELcS34SVJG5KiB15htQ4Nwb9Z4IH7kxKEVaRyD4j6JkcLNHuHPhexIQv0ykEfsafWVN7vbCWoikMQWMNBx1Q2wOyB1+tL6SbYg8PbbpzUK2X7gxH9nWxBX46sBR5SCkbHGPrUdFDGj1LfvN2Wz3aiMkB9ae3iYJCR/9mudiqQ+ILjdTzkY3RZppCnYjiGUHTMGKfHnLVNfSMl2QfdT8k9APnQtr3iLAs0JSGnsN4KUlGy3fRA7DzVQFqPiPd9V3H7J0tDcmPLPuMsAqQn/ACWfvfM4SK9M0u1oK1DUerVsXrVD6gmJDdVmO0rqVK/GEjfskHAHXNP1YTV7QNKn8nwPuYrZiNPuJzPwPMW0rp5/Vl+tlx104I0KSVfZlpJIVICRzFRT1CMDJJwVbDYYzfjaUoQlDaUoQkBKUpGAAOgA7CqG4ENXLVOtbvq+8yHJXgNmKy6sYBWvGQgdAlKew/EKvkmm7EFZFa8DoIvWS2bnkzalab5yRTisjNlmKE9eQ7uWYN10603KuFuWsqguK5UzGFpCXGs9lbJKT5p9aLK0NQHIyMM5z9I1RoEylJnvX3TM5P8AciSIqjyHyBAO1ISeIGgIg5Gn79fXfuox4SCfqQf0roCXEjTAEy4zEgDoHmkrx+YNJRrbAinmiwYbB82mEIP6CgGHw+eej5lm67jVKDb1ZrvULRi6J0uuywD1ebb5CR5qecwB9Pzr2j+F8fUVzf8A4k1ZFmy2iFybfbZAcXk/jcPX5gH51dusNNW7VtnXbbyl5bCjzJU06ULQrzBH7HI9K5v1dwl1TpCQqXp8u3WAjJQ7EBRJaB80J3+qcj5U5VoIyXJYs+obneW1fdX6P4X25y2WSLHVNA3hxTvzebzm5H1JPpVMMI1Lxf1WoNr/AJYwJEopIZitZ+FI/ZPVR69zRBoPgdc7opuZrF1dvhk83sTSgX1/8juEfqr5V0JY7Rb7DbWrfZ4jUSG18LbYwM9yT1JPmd6PWtX0bnvA0F/q47RPS9ihaasUS02tvkjR04BPxLUd1LUe6idzUmTWpNepY95tMg7indM+4p5QNNEn/9k=';var DLOGO='<img alt="" src="logo.png" onerror="this.onerror=null;this.src=DEM">';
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
'.wh{display:flex;align-items:center;gap:8px}.wh h3{margin:0;flex:1}.wsel{font-size:12px;padding:2px 4px;border:1px solid #d5ddd7;border-radius:6px;background:#fff;color:#5d6f64;max-width:130px}.bmap{height:260px;border-radius:10px;margin-top:8px;z-index:0}.dz,.hz{cursor:pointer;transition:opacity .15s,stroke-width .15s,filter .15s}svg.hv:hover .dz,svg.hv:hover .hz{opacity:.4}svg.hv .dz:hover,svg.hv .hz:hover{opacity:1;filter:brightness(1.08)}svg.hv .dz:hover{stroke-width:27}.dstack{border-radius:8px;transition:background .15s}.dstack:hover{background:#eef5f0}.dlg li{cursor:pointer;border-radius:6px}.dlg li:hover{background:#eef5f0}'+
'.panel{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;margin-top:12px}'+
'.donutw{display:flex;gap:14px;align-items:center;flex-wrap:wrap}.donutw ul{list-style:none;margin:0;padding:0;flex:1;min-width:150px;font-size:13.5px}.donutw li{display:flex;gap:8px;align-items:center;margin:4px 0}.donutw li i{width:11px;height:11px;border-radius:3px;flex:none}.donutw li b{margin-left:auto}'+
'.gauges{display:flex;gap:14px;justify-content:space-around;flex-wrap:wrap}.gauge{text-align:center;font-size:13px;color:#5d6f64}.gauge svg{display:block;margin:auto}'+
'.dstack{margin:10px 0;cursor:pointer}.dstack .t{display:flex;font-size:13.5px;gap:8px}.dstack .t b{margin-left:auto}.dstack .bx{display:flex;height:12px;border-radius:99px;overflow:hidden;background:#eef3ef;margin-top:4px}'+
'.pv{border:1px dashed #cbd9ce;border-radius:16px;padding:0;overflow:hidden}.sw{display:flex;gap:8px;flex-wrap:wrap}.sw button{border:2px solid #fff;outline:1px solid #cdd8cf;width:38px;height:38px;border-radius:50%;cursor:pointer}'+
'.row2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cp{display:flex;gap:8px;align-items:center}.cp input[type=color]{width:46px;height:38px;padding:0;border:1px solid #cdd8cf;border-radius:8px;background:#fff}';
css.textContent+='@media print{header,nav,.noprint,.filters,#rform,.toast{display:none!important}body{background:#fff!important}main{padding:0!important;margin:0!important}.card{box-shadow:none!important;border:0!important}table{font-size:10px}.tw{overflow:visible!important}@page{size:A4 landscape;margin:10mm}}';
css.textContent+='#roleBadge{display:none!important}#acct{margin-left:auto;display:flex;align-items:center;gap:8px;position:relative}'+
'#contactBtn{border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.14);color:#fff;border-radius:99px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}'+
'#acctBtn{display:flex;align-items:center;gap:8px;border:0;background:rgba(255,255,255,.16);border-radius:99px;padding:3px 12px 3px 3px;cursor:pointer;color:#fff;font:inherit}'+
'#acctBtn .av{width:34px;height:34px;border-radius:50%;background:#fff;color:var(--g);display:flex;align-items:center;justify-content:center;font-weight:800;overflow:hidden;flex:none}#acctBtn .av img{width:100%;height:100%;object-fit:cover}'+
'#acctBtn .rl{font-size:12.5px;font-weight:700}'+
'#acctMenu{position:absolute;right:0;top:48px;width:290px;max-width:88vw;background:#fff;color:#1f2d25;border-radius:16px;box-shadow:0 12px 32px rgba(0,0,0,.22);padding:14px;z-index:60}'+
'#acctMenu .who{display:flex;gap:10px;align-items:center;margin-bottom:10px}#acctMenu .who .av{width:48px;height:48px;border-radius:50%;background:var(--lg);color:var(--g);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;overflow:hidden;flex:none}#acctMenu .who .av img{width:100%;height:100%;object-fit:cover}'+
'#acctMenu .ok{display:inline-block;font-size:12px;background:#DCFCE7;color:#166534;border-radius:99px;padding:2px 10px;margin-top:3px}'+
'#acctMenu button.mi{display:flex;width:100%;gap:10px;align-items:center;text-align:left;border:0;background:#f4f8f5;border-radius:10px;padding:10px 12px;margin-top:8px;font:inherit;font-size:14px;cursor:pointer}#acctMenu button.mi:hover{background:var(--lg)}#acctMenu button.out{background:#fef2f2;color:#b91c1c}'+
'#fsBtn{border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.14);color:#fff;border-radius:99px;width:36px;height:36px;font-size:18px;cursor:pointer;line-height:1;padding:0}'+
'#appfoot{font-weight:300;font-size:11.5px;line-height:1.55;color:#8a9a90;text-align:center;padding:14px 0 84px}'+
'nav#nav button.navc{margin-top:auto}'+
'#tabs{display:flex;gap:8px;margin:0 0 12px;flex-wrap:wrap}#tabs button{border:1px solid #d5e2d8;background:#fff;border-radius:999px;padding:8px 16px;font:inherit;font-size:14px;cursor:pointer}#tabs button.on{background:var(--g);color:#fff;border-color:var(--g)}'+
'body.isfs header,body.isfs nav#nav,body.isfs #appfoot,body.isfs .chips,body.isfs .filters{display:none!important}body.isfs main{margin-left:0!important;max-width:none!important;padding:16px 24px!important}body.isfs #urgCard,body.isfs #perfTbl,body.isfs .note{display:none!important}'+
'#fsExit{display:none}body.isfs #fsExit{display:block;position:fixed;top:10px;right:12px;z-index:70;border:0;border-radius:99px;background:rgba(0,0,0,.35);color:#fff;width:34px;height:34px;font-size:15px;cursor:pointer;opacity:.35}body.isfs #fsExit:hover{opacity:1}'+
'@media(max-width:560px){#acctBtn .rl{display:none}#acctBtn{padding:3px}}'+
'@media(min-width:960px){#appfoot{position:fixed;left:0;bottom:0;width:200px;box-sizing:border-box;text-align:left;padding:8px 16px 12px;background:#fff;border-right:1px solid var(--line);z-index:21}nav#nav{bottom:58px!important}}';
document.head.appendChild(css);

/* ---- apply brand ---- */
function applyBrand(b){
  if(!b)return;BRAND=Object.assign({},BRAND,b);
  var p=HEX.test(BRAND.primary)?BRAND.primary:'#176B43',a=HEX.test(BRAND.accent)?BRAND.accent:'#2E8B57',r=document.documentElement.style;
  r.setProperty('--g',p);r.setProperty('--g2',a);r.setProperty('--lg',mix(p,.9));r.setProperty('--bg',mix(p,.96));
  var name=BRAND.orgName||'eService',el=document.getElementById('brandName'),lg=document.getElementById('brandLogo');
  if(el)el.textContent=name;
  if(lg)lg.innerHTML=BRAND.logo?'<img alt="" src="'+BRAND.logo+'">':DLOGO;
  document.title=name;
  var m=document.querySelector('meta[name=theme-color]');if(m)m.content=p;
}
var TENANT=(new URLSearchParams(location.search).get('t')||'').toLowerCase().replace(/[^a-z0-9_-]/g,'');
var _call=window.call;
window.__uiReady=true;window.call=async function(action,payload){payload=payload||{};if(TENANT&&!payload.tenant)payload.tenant=TENANT;var r;try{r=await _call(action,payload)}catch(e){if(e&&/MFA_REQUIRED/.test(String(e.message||''))){location.replace('index.html'+(TENANT?'?t='+encodeURIComponent(TENANT):''));return new Promise(function(){})}throw e}if(action==='boMe'&&r){window.__platform=!!r.platform;window.__tenant=r.tenant||'';window.__features=r.features||{};window.__lapsed=r.lapsedFrom||'';if(r.me&&r.platform){r.me.name='Super_Admin';r.me.roleName='Super Admin'}try{if(r.roleNames&&typeof ROLE!=='undefined')Object.assign(ROLE,r.roleNames)}catch(e){}try{expBanner(r)}catch(e){}try{var ft=document.getElementById('appfoot');if(ft&&r.version)ft.innerHTML='เวอร์ชัน '+String(r.version).replace(/^eService-/,'')+'<br>@PowerBy-TadaGroup'}catch(e){}if(r.brand)applyBrand(r.brand);try{initAcct(r.me)}catch(e){console.error('initAcct',e.message)}}return r};
var ADMIN_OA='@632mvydc',REG_OA='@204rngww',UI_VERSION='3.11-bn';
function openUrl(u){try{if(window.liff&&liff.isInClient&&liff.openWindow){liff.openWindow({url:u,external:true});return}}catch(e){}window.open(u,'_blank','noopener')}
function avIn(me){var p=me.photoUrl||window.__pic||'',i=esc((me.name||'?').trim().charAt(0));if(!p)return i;return'<img alt="" referrerpolicy="no-referrer" src="'+esc(p)+'" data-i="'+i+'" onerror="this.replaceWith(document.createTextNode(this.dataset.i))">'}
function initAcct(me){
  var h=document.querySelector('header');if(!h||document.getElementById('acct'))return;
  var el=document.createElement('div');el.id='acct';
  var ini=esc((me.name||'?').trim().charAt(0));
  el.innerHTML='<button id="fsBtn" type="button" title="เต็มหน้าจอ (สำหรับนำเสนอ)">⛶</button><button id="acctBtn" type="button"><span class="av" id="avTop">'+avIn(me)+'</span><span class="rl">'+esc(me.roleName||ROLE[me.role]||me.role)+'</span></button><div id="acctMenu" hidden></div>';
  h.appendChild(el);
  var menu=document.getElementById('acctMenu');
  function pic(){return me.photoUrl||window.__pic||''}
  function fill(){menu.innerHTML='<div class="who"><span class="av" id="avMenu">'+ini+'</span><div><b>'+esc(me.name)+'</b><div class="mut" style="font-size:13px">'+esc(me.roleName||ROLE[me.role]||me.role)+(me.department?' · '+esc(me.department):'')+'</div><span class="ok">✓ ลงทะเบียนแล้ว</span></div></div>'+
    '<button class="mi" type="button" id="miReg">🖼 แก้ไขรูปโปรไฟล์ / เปลี่ยนรหัสผ่าน</button><button class="mi out" type="button" id="miOut">🚪 ออกจากระบบ</button>';
    if(pic()){document.getElementById('avMenu').innerHTML=avIn(me)}
    document.getElementById('miReg').onclick=function(){menu.hidden=true;acctDlg()};
    document.getElementById('miOut').onclick=logout}
  document.getElementById('fsBtn').onclick=toggleFs;
  document.getElementById('acctBtn').onclick=function(e){e.stopPropagation();if(menu.hidden)fill();menu.hidden=!menu.hidden};
  document.addEventListener('click',function(e){if(!menu.hidden&&!el.contains(e.target))menu.hidden=true});
  try{if(window.liff&&!window.__call&&liff.getProfile)liff.getProfile().then(function(p){if(p&&p.pictureUrl){window.__pic=p.pictureUrl;document.getElementById('avTop').innerHTML='<img alt="" src="'+p.pictureUrl+'">'}}).catch(function(){})}catch(e){}
}
function contactAdmin(){openUrl('https://line.me/R/ti/p/'+encodeURIComponent(ADMIN_OA))}
function toggleFs(){var d=document,e=d.documentElement,on=d.fullscreenElement||d.webkitFullscreenElement;
  try{if(on){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{var f=e.requestFullscreen||e.webkitRequestFullscreen;if(!f)throw 0;var r=f.call(e);if(r&&r.catch)r.catch(function(){toast('อุปกรณ์นี้ไม่รองรับโหมดเต็มหน้าจอ')})}}catch(x){toast('อุปกรณ์นี้ไม่รองรับโหมดเต็มหน้าจอ')}}
function fsSync(){var b=document.getElementById('fsBtn'),on=document.fullscreenElement||document.webkitFullscreenElement;if(b){b.textContent=on?'🗗':'⛶';b.title=on?'ออกจากเต็มหน้าจอ':'เต็มหน้าจอ (สำหรับนำเสนอ)'}document.body.classList.toggle('isfs',!!on);fitFs();if(!on){[150,500].forEach(function(t){setTimeout(function(){if(!fsOn()){var m=document.getElementById('main');if(m)m.style.zoom='';document.body.classList.remove('isfs')}},t)})}}
var fitT=0;function fsOn(){return document.body.classList.contains('isfs')&&!!(document.fullscreenElement||document.webkitFullscreenElement)}
function fitFs(){clearTimeout(fitT);var m=document.getElementById('main');if(!m)return;m.style.zoom='';if(!fsOn()||!m.querySelector('.kc,#perfTbl'))return;
  fitT=setTimeout(function(){if(!fsOn()){m.style.zoom='';return}var z=1;var av=innerHeight;for(var i=0;i<8;i++){m.style.zoom=z;var h=m.scrollHeight*z;var nz=Math.max(.4,Math.min(1.5,z*av/Math.max(h,1)*.985));if(Math.abs(nz-z)<.005)break;z=nz}for(var j=0;j<10&&z>.4;j++){m.style.zoom=z;if(m.scrollHeight*z<=av-2)break;z=Math.max(.4,z*.96)}m.style.zoom=z},60)}
window.addEventListener('resize',function(){if(fsOn())fitFs();else{clearTimeout(fitT);var m=document.getElementById('main');if(m&&!document.body.classList.contains('isfs'))m.style.zoom=''}});
document.addEventListener('fullscreenchange',fsSync);document.addEventListener('webkitfullscreenchange',fsSync);
(function(){var f=document.createElement('div');f.id='appfoot';f.innerHTML='เวอร์ชัน '+UI_VERSION+'<br>@PowerBy-TadaGroup';document.body.appendChild(f);var x=document.createElement('button');x.id='fsExit';x.type='button';x.title='ออกจากเต็มหน้าจอ (Esc)';x.textContent='✕';x.onclick=toggleFs;document.body.appendChild(x)})();
function logout(){
  var web=!!(window.__fbUser||window.__sess),back=function(){location.replace(window.__sup?'staff.html':'./')};
  try{sessionStorage.removeItem('relog');sessionStorage.removeItem('eservice.sess'+(TENANT?'.'+TENANT:''))}catch(e){}
  if(web){var done=false,go1=function(){if(!done){done=true;back()}};var ld=function(u){return new Promise(function(o,e){var x=document.createElement('script');x.src=u;x.onload=o;x.onerror=e;document.head.appendChild(x)})};var ens=(window.firebase&&firebase.apps&&firebase.apps.length)?Promise.resolve():ld('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js').then(function(){return ld('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js')}).then(function(){if(!firebase.apps.length)firebase.initializeApp({apiKey:"AIzaSyDSG6uFKTgtewsqoZELr0eSX7HtBxR9pzM",authDomain:"eservice-tadagroup.firebaseapp.com",projectId:"eservice-tadagroup",appId:"1:312542240471:web:7ef7f4089a34a5d1b0da92"})});ens.then(function(){return new Promise(function(r){var f=firebase.auth().onAuthStateChanged(function(){f();r()})})}).then(function(){return firebase.auth().signOut()}).then(go1,go1);setTimeout(go1,6000);return}
  try{firebase.auth().signOut()}catch(e){}
  try{if(window.liff&&!window.__call&&liff.isLoggedIn&&liff.isLoggedIn())liff.logout()}catch(e){}
  var n=document.getElementById('nav');if(n){n.hidden=true;n.style.display='none'}var a=document.getElementById('acct');if(a)a.remove();
  var w=document.getElementById('who');if(w)w.textContent='ออกจากระบบแล้ว';
  document.getElementById('main').innerHTML='<div class="card center" style="max-width:420px;margin:40px auto;text-align:center"><div style="font-size:42px">👋</div><h3>ออกจากระบบแล้ว</h3><p class="mut">ขอบคุณที่ใช้งาน ปิดหน้านี้ หรือเข้าสู่ระบบอีกครั้งได้</p><button class="btn" id="relogin">เข้าสู่ระบบอีกครั้ง</button></div>';
  document.getElementById('relogin').onclick=function(){if(window.__fbUser||window.__sess){location.href='index.html'+(TENANT?'?t='+TENANT:'');return}try{if(window.liff&&!window.__call)liff.login({redirectUri:location.href});else location.reload()}catch(e){location.reload()}};
}
(function(){var e=document.getElementById('brandName');if(e)e.textContent='eService'})();
(function(){var n=0,t=setInterval(function(){n++;try{if(typeof ME!=='undefined'&&ME){clearInterval(t);if(!document.getElementById('acct'))initAcct(ME)}}catch(e){}if(n>40)clearInterval(t)},150)})();
window.applyBrand=applyBrand;

/* ---- nav + go ---- */
var _nav=window.buildNav;
window.buildNav=function(){_nav();if(!ME)return;
  var at=nav.findIndex(function(x){return x[0]==='users'||x[0]==='depts'||x[0]==='settings'||x[0]==='audit'});if(at<0)at=nav.length;
  var add=[['perf','⭐',ME.role==='STAFF'?'ผลงานของฉัน':'ผลงาน/ความพึงพอใจ'],['report','📄','รายงาน']];nav.splice.apply(nav,[at,0].concat(add));
  nav.forEach(function(x){if(x[0]==='settings'){x[1]='⚙️';x[2]='ตั้งค่า'}});
  nav=nav.filter(function(x){return x[0]!=='depts'&&!(ME.role==='ADMIN'&&x[0]==='users')});
  var F=window.__features||{};
  if((ME.role==='HEAD'||ME.role==='ADMIN'||(ME.role==='STAFF'&&ME.delegated>0))){var dl=nav.findIndex(function(x){return x[0]==='users'||x[0]==='depts'||x[0]==='settings'||x[0]==='audit'});if(dl<0)dl=nav.length;nav.splice(dl,0,['deleg','🤝',ME.role==='STAFF'?'สิทธิ์ที่ได้รับ':ME.role==='ADMIN'?'การมอบสิทธิ์':'มอบสิทธิ์'])}
  if(ME.role==='ADMIN'&&window.__tenant&&window.__tenant!=='default'){nav.push(['upgrade','📦','แพ็กเกจ']);nav.push(['line','🔗','เชื่อมต่อ LINE'])}if(window.__platform)nav.push(['platform','🏛','แพลตฟอร์ม']);
  var n=document.getElementById('nav');n.innerHTML=nav.map(function(x){var lk=window.__isLocked&&window.__isLocked('nav',x[0]);return'<button data-v="'+x[0]+'"'+(lk?' class="lk" title="สำหรับแพ็กเกจ Enterprise เท่านั้น"':'')+'><i>'+x[1]+'</i>'+x[2]+(lk?' <span class="crown">👑</span>':'')+'</button>'}).join('')+'<button data-v="contact" class="navc"><i>💬</i>ติดต่อ Admin</button>'};
function expBanner(r){var o=document.getElementById('expBanner');if(o)o.remove();if(!r||!r.me||r.me.role!=='ADMIN')return;var d=r.daysLeft,lap=r.lapsedFrom;if(!lap&&(d==null||d>30))return;var m=document.getElementById('main');if(!m||!m.parentNode)return;
  var b=document.createElement('div');b.id='expBanner';b.style.cssText='margin:8px 12px;padding:10px 14px;border-radius:10px;background:#fff4e5;border:1px solid #f5a623;color:#7a4a00;font-size:14px';
  b.textContent=lap?'⚠️ แพ็กเกจ '+lap+' หมดอายุแล้ว ระบบกลับเป็น Basic (ข้อมูลเดิมยังอยู่ ต่ออายุแล้วกลับมาดูได้ทันที)':'⚠️ แพ็กเกจขององค์กรนี้จะหมดอายุ'+(d<=0?'วันนี้':'ในอีก '+d+' วัน (วันที่ '+r.expiresAt+')');
  if(r.tenant&&r.tenant!=='default'){var a=document.createElement('a');a.href='#';a.textContent=' 📦 ต่ออายุ/อัปเกรด';a.style.cssText='font-weight:600;margin-left:6px';a.onclick=function(e){e.preventDefault();go('upgrade')};b.appendChild(a)}
  else b.textContent+=' กรุณาติดต่อผู้ดูแลระบบเพื่อต่ออายุ';
  m.parentNode.insertBefore(b,m)}
/* ---- platform (Super Admin): customers / tenants ---- */
function pEl(id){return document.getElementById(id)}
function pDlg(html){var d=pEl('dlg');pEl('dlgBody').innerHTML='<button class="x" type="button" id="pX">×</button>'+html;try{d.showModal()}catch(e){d.setAttribute('open','')}pEl('pX').onclick=function(){pClose()}}
function pClose(){var d=pEl('dlg');try{d.close()}catch(e){d.removeAttribute('open')}}
function pCopy(t){try{navigator.clipboard.writeText(t).then(function(){toast('คัดลอกแล้ว')},function(){toast('คัดลอกไม่สำเร็จ')})}catch(e){toast('คัดลอกไม่สำเร็จ')}}
function pKpi(n,l,c){return'<div class="kpi plain '+(c||'')+'"><b>'+n+'</b><span>'+l+'</span></div>'}

/* ---- 3.11-bm: Super Admin home = customer topology (packages by colour) ---- */
var PK_C={enterprise:['#2DD4BF','◆','Enterprise'],premium:['#C084FC','▲','Premium'],standard:['#60A5FA','■','Standard'],basic:['#FBBF24','●','Basic'],other:['#94A3B8','◇','อื่นๆ']},PK_O=['enterprise','premium','standard','basic','other'];
function pkOf(t){var k=String(t.packageId||'').toLowerCase();return PK_C[k]&&k!=='other'?k:'other'}
function topoClick(t){if(t.isDefault){go('dash');return}if(t.status==='active')pEnter(t);else toast('ลูกค้านี้'+(t.expired?'หมดอายุแล้ว':'ถูกระงับ')+' ไปที่มุมมอง "รายการ" เพื่อเปิดใช้งานก่อน')}
function topoDots(n,c){var m=Math.min(n,10),h='';for(var i=0;i<m;i++)h+='<i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:'+c+';margin:0 2px"></i>';if(n>m)h+='<span style="font-size:12px;color:#AEBBCF;margin-left:3px">+'+(n-m)+'</span>';return h}
function drawTopo(T){
  var box=pEl('topoBox');if(!box)return;var byId={};T.forEach(function(t){byId[t.tenantId]=t});
  var W=box.clientWidth||900,live=T.filter(function(t){return t.status!=='deleted'}),def=live.filter(function(t){return t.isDefault})[0],oth=live.filter(function(t){return!t.isDefault});
  oth.sort(function(a,b){return PK_O.indexOf(pkOf(a))-PK_O.indexOf(pkOf(b))||String(a.name).localeCompare(String(b.name),'th')});
  var cnt={};PK_O.forEach(function(k){cnt[k]=0});oth.forEach(function(t){cnt[pkOf(t)]++});
  var legend='<div style="display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;padding:10px 12px;color:#fff;font-size:14px">'+PK_O.filter(function(k){return cnt[k]>0||k!=='other'}).map(function(k){var c=PK_C[k];return'<span style="display:inline-flex;align-items:center;gap:7px"><span aria-hidden="true" style="width:22px;height:22px;border-radius:6px;background:'+c[0]+';color:#0B1426;display:inline-flex;align-items:center;justify-content:center;font-size:11px">'+c[1]+'</span>'+c[2]+' · '+cnt[k]+'</span>'}).join('')+'</div>';
  var node=function(t,style){var k=pkOf(t),c=PK_C[k][0],off=t.status!=='active',tag=t.isDefault?'ระบบหลัก':(off?(t.expired?'หมดอายุ':'ระงับ'):'');var col=t.isDefault?'#F75E22':c;
    return'<button type="button" class="tnode" data-id="'+esc(t.tenantId)+'" title="'+esc(t.name)+(t.isDefault?' — เข้าหลังบ้านระบบหลัก':' — เข้าหลังบ้าน')+'" style="'+(style?'position:absolute;':'')+style+'background:'+col+';'+(off&&!t.isDefault?'opacity:.6;outline:2px dashed #fff;outline-offset:-4px;':'')+'">'
      +'<span style="display:flex;align-items:center;gap:6px;max-width:100%"><span aria-hidden="true" style="font-size:11px">'+(t.isDefault?'★':PK_C[k][1])+'</span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(t.name)+'</span></span>'
      +'<small>'+(t.users||0)+' ผู้ใช้'+(tag&&!t.isDefault?' · '+tag:'')+'</small></button>'
      +'<div aria-hidden="true" style="position:absolute;pointer-events:none;'+style.replace(/width:[^;]+;height:[^;]+;/,'').replace(/left:([\d.]+)px;top:([\d.]+)px;/,function(m,l,tp){return'left:'+l+'px;top:'+(parseFloat(tp)+58)+'px;'})+'width:176px;text-align:center;line-height:10px">'+topoDots(t.users||0,col)+'</div>'};
  var css='<style>#topoBox .tnode{border:0;border-radius:12px;color:#0B1426;font:700 15px/22px Sarabun,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px 10px;cursor:pointer;width:176px;height:52px}#topoBox .tnode small{font:400 12px/16px Sarabun,system-ui,sans-serif}#topoBox .tnode:hover{filter:brightness(1.1);transform:translateY(-1px)}#topoBox .tnode:focus-visible{outline:3px solid #fff;outline-offset:2px}@media(prefers-reduced-motion:no-preference){#topoBox .tnode{transition:transform .15s,filter .15s}}#topoBox .tgrp{margin:0 0 12px;padding:12px;border-radius:14px}#topoBox .tgrp h4{margin:0 0 8px;color:#fff;font-size:16px}#topoBox .tgrp .tnode{position:static;width:100%;margin:0 0 8px}</style>';
  var head='<div style="text-align:center;color:#fff;padding:14px 12px 0"><div style="font-size:20px;font-weight:700">ผังลูกค้าตามแพ็กเกจ</div><div style="font-size:14px;color:#AEBBCF">ลูกค้า '+oth.length+' องค์กร · ผู้ใช้ '+oth.reduce(function(a,t){return a+(t.users||0)},0)+' คน (ไม่รวมระบบหลัก) · กดที่กล่องเพื่อเข้าหลังบ้าน</div></div>';
  var html;
  if(W<720){ /* narrow screens: grouped colour cards, no lines */
    html=css+head+'<div style="padding:12px">'+PK_O.map(function(k){var g=oth.filter(function(t){return pkOf(t)===k});if(!g.length)return'';var c=PK_C[k];return'<div class="tgrp" style="background:'+c[0]+'22;border:1.5px solid '+c[0]+'"><h4>'+c[1]+' '+c[2]+' · '+g.length+' ลูกค้า</h4>'+g.map(function(t){return node(t,'').replace(/<div aria-hidden[\s\S]*$/,'')}).join('')+'</div>'}).join('')+(def?'<div class="tgrp" style="background:#F75E2222;border:1.5px solid #F75E22"><h4>ระบบหลัก</h4>'+node(def,'').replace(/<div aria-hidden[\s\S]*$/,'')+'</div>':'')+'</div>';
    box.style.cssText='background:#0F1B2D;border-radius:16px;overflow:hidden';box.innerHTML=html;
  }else{
    var H=W>=1100?640:600,cx=W/2,cy=H/2-8,rx=W/2-110,ry=H/2-78,n=oth.length,two=n>14,lines='',nodes='';
    oth.forEach(function(t,i){var a=(90+360*(i+1)/(n+1))*Math.PI/180,f=two&&i%2?0.64:1,x=cx+rx*f*Math.cos(a),y=cy+ry*f*Math.sin(a);lines+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(0)+'" y2="'+y.toFixed(0)+'" stroke="#90A4AE" stroke-width="1.5" stroke-opacity="0.35"/>';nodes+=node(t,'left:'+(x-88).toFixed(0)+'px;top:'+(y-26).toFixed(0)+'px;width:176px;height:52px;')});
    if(def){var dx=cx,dy=cy+ry;lines+='<line x1="'+cx+'" y1="'+cy+'" x2="'+dx+'" y2="'+dy.toFixed(0)+'" stroke="#90A4AE" stroke-width="1.5" stroke-opacity="0.35"/>';nodes+=node(def,'left:'+(dx-88)+'px;top:'+(dy-26).toFixed(0)+'px;width:176px;height:52px;')}
    html=css+'<div style="position:relative;height:'+H+'px"><svg aria-hidden="true" width="'+W+'" height="'+H+'" style="position:absolute;left:0;top:0">'+lines+'</svg>'
      +'<div style="position:absolute;left:0;right:0;top:0;">'+head+'</div>'
      +'<div style="position:absolute;left:'+(cx-46)+'px;top:'+(cy-46)+'px;width:92px;height:92px;border-radius:50%;background:#F8FAFC;box-shadow:0 0 0 5px #0F1B2D,0 0 0 7px #F75E22;display:flex;align-items:center;justify-content:center;text-align:center;color:#0B1426;font:700 16px/20px Sarabun,system-ui,sans-serif">Super<br>Admin</div>'+nodes+'</div>'+legend;
    box.style.cssText='background:#0F1B2D;border-radius:16px;overflow:hidden';box.innerHTML=html;
  }
  box.querySelectorAll('.tnode').forEach(function(b){b.onclick=function(){var t=byId[b.dataset.id];if(t)topoClick(t)}});
  if(!window.__topoRe){window.__topoRe=1;var tm;window.addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){if(pEl('topoBox')&&window.__topoT)drawTopo(window.__topoT)},150)})}
  window.__topoT=T}
function pToggle(mode){return'<div class="row" style="margin:8px 0"><button type="button" class="btn sm'+(mode==='map'?'':' sec')+'" id="pvMap" aria-pressed="'+(mode==='map')+'">🕸 ผังเครือข่าย</button><button type="button" class="btn sm'+(mode==='list'?'':' sec')+'" id="pvList" aria-pressed="'+(mode==='list')+'" style="margin-left:6px">☰ รายการ</button></div>'}
function pToggleBind(){var a=pEl('pvMap'),b=pEl('pvList');if(a)a.onclick=function(){window.__pMode='map';go('platform')};if(b)b.onclick=function(){window.__pMode='list';go('platform')}}
async function vPlatform(){
  var showDel=!!window.__pDel,r=await call('paTenants',{showDeleted:showDel}),s=r.summary,T=r.tenants,main=pEl('main');
  if((window.__pMode||'map')==='map'){main.innerHTML='<h2>🏛 แพลตฟอร์ม — ผังลูกค้า</h2>'+pToggle('map')+'<div id="topoBox"></div><div class="grid kpis" style="margin-top:12px">'+pKpi(s.total,'ลูกค้าทั้งหมด')+pKpi(s.active,'ใช้งานอยู่')+pKpi(s.suspended,'ถูกระงับ','red')+pKpi(s.expired||0,'หมดอายุแล้ว','red')+pKpi(s.expiring,'ใกล้หมดอายุ (ภายใน 30 วัน)','amber')+'</div>';
    drawTopo(T);pToggleBind();if(window.pUpg)window.pUpg();if(window.pUsr)window.pUsr();if(window.pSgn)window.pSgn();if(window.pLn)window.pLn();return}
  var chip=function(ok,t){return'<span class="pill '+(ok?'ok':'overdue')+'">'+(ok?'✓ ':'✗ ')+t+'</span>'};
  var st={active:['ok','ใช้งาน'],suspended:['overdue','ระงับ'],deleted:['paused','ลบแล้ว']};
  main.innerHTML='<h2>🏛 แพลตฟอร์ม — ลูกค้าทั้งหมด</h2><div class="grid kpis">'+pKpi(s.total,'ลูกค้าทั้งหมด')+pKpi(s.active,'ใช้งานอยู่')+pKpi(s.suspended,'ถูกระงับ','red')+pKpi(s.expired||0,'หมดอายุแล้ว','red')+pKpi(s.expiring,'ใกล้หมดอายุ (ภายใน 30 วัน)','amber')+'</div>'
  +'<div class="row" style="margin:12px 0"><button class="btn" id="pAdd">＋ เพิ่มลูกค้า</button><button class="btn sec" id="pPk" style="margin-left:6px">📦 จัดการแพ็กเกจ</button><span class="sp"></span><label style="margin:0;display:flex;gap:6px;align-items:center;font-weight:500"><input type="checkbox" id="pDel" style="width:auto"'+(showDel?' checked':'')+'> แสดงที่ลบแล้ว ('+s.deleted+')</label></div>'
  +T.map(function(t){var m=(t.expired?['overdue','หมดอายุ']:st[t.status])||['','?'],ex=t.expiresAt?('หมดอายุ '+esc(t.expiresAt)+(t.daysLeft!=null?(t.daysLeft<0?' (เลยกำหนด '+(-t.daysLeft)+' วัน)':' (อีก '+t.daysLeft+' วัน)'):'')):'ไม่กำหนดวันหมดอายุ';
    return'<div class="card" data-t="'+esc(t.tenantId)+'"><div class="row"><h3 style="margin:0">'+esc(t.name)+'</h3><span class="pill '+m[0]+'">'+m[1]+'</span>'+(t.isDefault?'<span class="pill st">ระบบหลัก</span>':'')+'<span class="sp"></span><span class="mut">รหัส: '+esc(t.tenantId)+'</span></div>'
    +'<p class="mut" style="margin:6px 0">แพ็กเกจ: <b>'+esc(t.packageName||t.packageId||'-')+'</b>'+(t.packageKnown?'':' <span class="pill overdue">ไม่รู้จักแพ็กเกจ</span>')+' · '+ex+(t.expiring?' <span class="pill near">ใกล้หมดอายุ</span>':'')+'</p>'
    +(t.status==='deleted'?'':'<p style="margin:6px 0">เจ้าหน้าที่ <b>'+t.staff+'</b> · ผู้ใช้ทั้งหมด <b>'+t.users+'</b> · คำร้องเดือนนี้ <b>'+t.month+'</b> · ทั้งหมด <b>'+t.tickets+'</b>'+(t.statsError?' <span class="err">(อ่านชีตไม่ได้)</span>':'')+'</p>'
      +'<p style="margin:6px 0">'+chip(t.lineTokenSet,'LINE token')+' '+chip(t.loginChannelSet,'Login channel')+(t.isDefault?'':' '+chip(!!t.liffId,'LIFF'))+'</p>')
    +(t.ownerEmail?'<p class="mut" style="margin:4px 0;font-size:13px">เจ้าขององค์กร: '+esc(t.ownerEmail)+'</p>':'')+(t.note?'<p class="mut" style="margin:4px 0;font-size:13px">'+esc(t.note)+'</p>':'')
    +'<div class="row" style="margin-top:8px">'+(t.status==='deleted'?'<button class="btn sm sec" data-a="restore">กู้คืน</button>':
      (t.isDefault?'<button class="btn sm sec" data-a="links">ลิงก์</button>':'<button class="btn sm sec" data-a="edit">แก้ไข</button><button class="btn sm sec" data-a="line">ตั้งค่า LINE</button>'+(t.status==='active'?'<button class="btn sm" data-a="enter">🔓 เข้าหลังบ้าน</button>':'')+'<button class="btn sm sec" data-a="links">ลิงก์</button>'
      +(t.status==='active'?'<button class="btn sm warn" data-a="suspend">ระงับ</button>':'<button class="btn sm" data-a="activate">เปิดใช้งาน</button>')+'<button class="btn sm danger" data-a="del">ลบ</button>'))+'</div></div>'}).join('')
  +'<p class="mut" style="font-size:13px">การลบคือซ่อนองค์กรและหยุดให้บริการ (ข้อมูลในชีตยังอยู่ กู้คืนได้) • ค่า LINE token ไม่ถูกแสดงซ้ำหลังบันทึก</p>';
  main.querySelector('h2').insertAdjacentHTML('afterend',pToggle('list'));pToggleBind();
  var byId=function(id){return T.filter(function(x){return x.tenantId===id})[0]};
  pEl('pDel').onchange=function(){window.__pDel=this.checked;go('platform')};
  pEl('pAdd').onclick=function(){pForm(null)};pEl('pPk').onclick=pPkgs;if(window.pUpg)window.pUpg();if(window.pUsr)window.pUsr();if(window.pSgn)window.pSgn();if(window.pLn)window.pLn();
  main.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){var id=b.closest('[data-t]').dataset.t,t=byId(id),a=b.dataset.a;
    if(a==='enter')pEnter(t);else if(a==='edit')pForm(t);else if(a==='line')pLine(t);else if(a==='links')pLinks(t);
    else if(a==='suspend'||a==='activate'||a==='restore')pStatus(t,a==='suspend'?'suspended':'active');else if(a==='del')pDelete(t)}});
}
// 3.11-as: Super Admin opens a customer's back office with ADMIN rights (signed 4-hour pass, audited)
async function pEnter(t){var w=window.open('','_blank');try{var r=await call('paEnterTenant',{tenantId:t.tenantId});var u=location.origin+location.pathname.replace(/[^\/]*$/,'')+'staff.html?t='+encodeURIComponent(r.tenantId)+'#sup='+encodeURIComponent(r.tok);if(w)w.location.href=u;else location.href=u;toast('เปิดหลังบ้านของ '+r.name+' แล้ว (สิทธิ์ผู้ดูแล '+r.hours+' ชม.)')}catch(x){if(w)w.close();toast(x.message)}}
async function pForm(t){var e=!!t,pk;try{pk=(await call('paPackages')).packages}catch(x){toast(x.message);return}
  var cur=e&&pk.some(function(p){return p.packageId===t.packageId})?t.packageId:'standard';
  pDlg('<h3>'+(e?'แก้ไขลูกค้า: '+esc(t.name):'เพิ่มลูกค้าใหม่')+'</h3><form id="pF"><label>ชื่อองค์กร</label><input name="name" required maxlength="120" value="'+esc(e?t.name:'')+'" placeholder="เช่น เทศบาลตำบลตัวอย่าง">'
  +'<label style="margin-top:8px">รหัสองค์กร (a-z 0-9 - _ ใช้ในลิงก์ เปลี่ยนไม่ได้ภายหลัง)</label><input name="tenantId" required maxlength="24" pattern="[a-z0-9][a-z0-9_\\-]{1,23}" value="'+esc(e?t.tenantId:'')+'"'+(e?' disabled':'')+' placeholder="เช่น tasao">'
  +'<label style="margin-top:8px">แพ็กเกจ</label><select name="packageId">'+pk.map(function(p){return'<option value="'+esc(p.packageId)+'"'+(p.packageId===cur?' selected':'')+'>'+esc(p.name)+' ('+esc(p.packageId)+')</option>'}).join('')+'</select>'
  +'<label style="margin-top:8px">วันหมดอายุ (ว่าง = ไม่กำหนด)</label><input type="date" name="expiresAt" value="'+esc(e?t.expiresAt:'')+'">'
  +'<label style="margin-top:8px">อีเมลเจ้าขององค์กร (Google ที่ยืนยันแล้ว เข้าระบบครั้งแรกจะได้สิทธิ์ผู้ดูแล)</label><input type="email" name="ownerEmail" maxlength="120" value="'+esc(e?t.ownerEmail:'')+'">'
  +'<label style="margin-top:8px">หมายเหตุ</label><input name="note" maxlength="300" value="'+esc(e?t.note:'')+'">'
  +'<div class="row" style="margin-top:12px"><button class="btn" id="pSave" type="submit">'+(e?'บันทึก':'สร้างลูกค้า')+'</button><button class="btn sec" type="button" id="pCancel">ยกเลิก</button></div>'+(e?'':'<p class="mut" style="font-size:13px">ระบบจะสร้างชีตข้อมูลของลูกค้า คัดลอกหัวข้อบริการ (Topics) จากระบบหลัก และตั้งกองเริ่มต้น ใช้เวลาไม่กี่วินาที</p>')+'</form>');
  pEl('pCancel').onclick=pClose;
  pEl('pF').onsubmit=async function(ev){ev.preventDefault();var f=ev.target,b=pEl('pSave'),o={};['name','packageId','expiresAt','ownerEmail','note'].forEach(function(k){o[k]=f.elements[k].value.trim()});o.tenantId=e?t.tenantId:f.elements.tenantId.value.trim().toLowerCase();
    b.disabled=true;b.textContent=e?'กำลังบันทึก…':'กำลังสร้าง…';try{var r=await call('paSaveTenant',o);pClose();toast(r.created?'สร้างลูกค้าแล้ว ต่อไปตั้งค่า LINE ของลูกค้า':'บันทึกแล้ว');go('platform')}catch(x){toast(x.message);b.disabled=false;b.textContent=e?'บันทึก':'สร้างลูกค้า'}};
}
async function pPkgs(){var r;try{r=await call('paPackages')}catch(x){toast(x.message);return}
  var fs=r.features;
  var blk=function(p,isNew){return'<div class="card" data-p="'+esc(p.packageId)+'" style="margin:8px 0"><div class="row"><b>'+(isNew?'แพ็กเกจใหม่':esc(p.name)+' <span class="mut">('+esc(p.packageId)+')</span>')+'</b><span class="sp"></span>'+(isNew?'':'<span class="mut">ใช้อยู่ '+p.used+' ราย</span>')+'</div>'
    +(isNew?'<label>รหัส (a-z 0-9 - _)</label><input data-f="id" maxlength="20" placeholder="เช่น gold">':'')+'<label style="margin-top:6px">ชื่อแพ็กเกจ</label><input data-f="name" maxlength="60" value="'+esc(isNew?'':p.name)+'">'
    +'<div style="margin:8px 0">'+fs.map(function(f){return'<label style="display:flex;gap:6px;align-items:center;font-weight:500;margin:2px 0"><input type="checkbox" data-ft="'+f.key+'" style="width:auto"'+(p.features.indexOf(f.key)>=0?' checked':'')+'> '+esc(f.label)+'</label>'}).join('')+'</div>'
    +'<div class="row"><button class="btn sm" type="button" data-s="1">บันทึก</button>'+(isNew?'':'<button class="btn sm sec" type="button" data-d="1">'+(p.builtin?'คืนค่ามาตรฐาน':'ลบ')+'</button>')+'</div></div>'};
  pDlg('<h3>📦 จัดการแพ็กเกจ'+(r.specVersion?' <small class="mut">(ฟีเจอร์ Ver '+esc(r.specVersion)+')</small>':'')+'</h3><p class="mut" style="margin-top:0">ติ๊กฟีเจอร์ที่แต่ละแพ็กเกจเปิดให้ใช้ มีผลกับทุกองค์กรที่ใช้แพ็กเกจนั้นทันที ส่วนพื้นฐาน (คำร้อง ผู้ใช้ กอง ตั้งค่า SLA) เปิดให้ทุกแพ็กเกจ</p>'+r.packages.map(function(p){return blk(p,false)}).join('')+blk({packageId:'',name:'',features:[],used:0},true)+'<div class="row" style="margin-top:12px"><button class="btn sec" type="button" id="pPc">ปิด</button></div>');
  pEl('pPc').onclick=function(){pClose();go('platform')};
  pEl('dlg').querySelectorAll('[data-p]').forEach(function(c){
    c.querySelector('[data-s]').onclick=async function(){var id=c.dataset.p||c.querySelector('[data-f=id]').value.trim().toLowerCase(),ft=[].map.call(c.querySelectorAll('[data-ft]:checked'),function(i){return i.dataset.ft});
      try{await call('paSavePackage',{packageId:id,name:c.querySelector('[data-f=name]').value.trim(),features:ft});toast('บันทึกแพ็กเกจแล้ว');pPkgs()}catch(x){toast(x.message)}};
    var d=c.querySelector('[data-d]');if(d)d.onclick=async function(){try{await call('paDeletePackage',{packageId:c.dataset.p});toast('ดำเนินการแล้ว');pPkgs()}catch(x){toast(x.message)}}})}
function pLine(t){
  pDlg('<h3>ตั้งค่า LINE: '+esc(t.name)+'</h3><p class="mut" style="margin-top:0">กรอกเฉพาะช่องที่ต้องการตั้งหรือเปลี่ยน ช่องที่เว้นว่างจะไม่ถูกแก้ ค่าที่บันทึกแล้วจะไม่ถูกแสดงกลับ</p>'
  +'<form id="pL" autocomplete="off"><label>Channel access token (Messaging API) '+(t.lineTokenSet?'<span class="pill ok">ตั้งแล้ว</span>':'<span class="pill overdue">ยังไม่ตั้ง</span>')+'</label><input name="lineToken" type="password" autocomplete="new-password" placeholder="ยาวประมาณ 170 ตัวอักษร">'
  +'<label style="margin-top:8px">LINE Login channel ID '+(t.loginChannelSet?'<span class="pill ok">ตั้งแล้ว</span>':'<span class="pill overdue">ยังไม่ตั้ง</span>')+'</label><input name="loginChannelId" inputmode="numeric" placeholder="ตัวเลข 10 หลัก">'
  +'<label style="margin-top:8px">LIFF ID '+(t.liffId?'<span class="pill ok">'+esc(t.liffId)+'</span>':'<span class="pill overdue">ยังไม่ตั้ง</span>')+'</label><input name="liffId" placeholder="1234567890-AbCdEfGh">'
  +'<label style="margin-top:8px">ThaiD Client ID '+(t.thaidSet?'<span class="pill ok">ตั้งแล้ว</span>':'<span class="pill overdue">ยังไม่ตั้ง</span>')+'</label><input name="thaidClientId" autocomplete="off" placeholder="จากกรมการปกครอง (DOPA)"><label style="margin-top:8px">ThaiD Client Secret</label><input name="thaidClientSecret" type="password" autocomplete="new-password">'
  +'<div class="row" style="margin-top:12px"><button class="btn" id="pLs" type="submit">บันทึก</button><button class="btn sec" type="button" id="pLc">ปิด</button></div></form>');
  pEl('pLc').onclick=pClose;
  pEl('pL').onsubmit=async function(ev){ev.preventDefault();var f=ev.target,o={tenantId:t.tenantId,lineToken:f.elements.lineToken.value.trim(),loginChannelId:f.elements.loginChannelId.value.trim(),liffId:f.elements.liffId.value.trim(),thaidClientId:f.elements.thaidClientId.value.trim(),thaidClientSecret:f.elements.thaidClientSecret.value.trim()},b=pEl('pLs');
    b.disabled=true;try{var r=await call('paSetSecrets',o);pClose();toast('บันทึกแล้ว: '+r.saved.join(', '));go('platform')}catch(x){toast(x.message);b.disabled=false}};
}
function pLinks(t){var rows=[['Webhook URL (ตั้งใน LINE Developers → Messaging API)',t.webhookUrl],['ลิงก์เข้าระบบเจ้าหน้าที่ (ล็อกอิน)',t.loginUrl],['ลิงก์หลังบ้าน',t.staffUrl]];
  pDlg('<h3>ลิงก์ของ '+esc(t.name)+'</h3>'+rows.map(function(x,i){return'<label style="margin-top:8px">'+esc(x[0])+'</label><div class="row"><input readonly value="'+esc(x[1])+'" style="flex:1"><button class="btn sm sec" type="button" data-c="'+i+'">คัดลอก</button></div>'}).join('')+'<div class="row" style="margin-top:12px"><button class="btn sec" type="button" id="pKc">ปิด</button></div>');
  pEl('pKc').onclick=pClose;pEl('pX').parentNode.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){pCopy(rows[+b.dataset.c][1])}});}
function pStatus(t,st){var lab={suspended:'ระงับ',active:'เปิดใช้งาน'}[st];
  pDlg('<h3>'+lab+'ลูกค้า: '+esc(t.name)+'?</h3><p>'+(st==='suspended'?'ผู้ใช้และบอท LINE ขององค์กรนี้จะใช้งานไม่ได้จนกว่าจะเปิดใช้งานอีกครั้ง (ข้อมูลไม่หาย)':'องค์กรนี้จะกลับมาใช้งานได้ตามปกติ')+'</p><div class="row"><button class="btn '+(st==='suspended'?'warn':'')+'" id="pOk">ยืนยัน'+lab+'</button><button class="btn sec" id="pNo">ยกเลิก</button></div>');
  pEl('pNo').onclick=pClose;pEl('pOk').onclick=async function(){this.disabled=true;try{await call('paSetStatus',{tenantId:t.tenantId,status:st});pClose();toast('ดำเนินการแล้ว');go('platform')}catch(x){toast(x.message);this.disabled=false}};}
function pDelete(t){
  pDlg('<h3>ลบลูกค้า: '+esc(t.name)+'</h3><p>องค์กรนี้จะหยุดให้บริการและถูกซ่อนจากรายการ ข้อมูลในชีตยังอยู่และกู้คืนได้ พิมพ์รหัสองค์กร <b>'+esc(t.tenantId)+'</b> เพื่อยืนยัน</p><input id="pCf" placeholder="'+esc(t.tenantId)+'" autocomplete="off"><div class="row" style="margin-top:12px"><button class="btn danger" id="pOk" disabled>ลบ</button><button class="btn sec" id="pNo">ยกเลิก</button></div>');
  pEl('pNo').onclick=pClose;pEl('pCf').oninput=function(){pEl('pOk').disabled=this.value.trim().toLowerCase()!==t.tenantId};
  pEl('pOk').onclick=async function(){this.disabled=true;try{await call('paSetStatus',{tenantId:t.tenantId,status:'deleted',confirm:pEl('pCf').value.trim()});pClose();toast('ลบ (ซ่อน) แล้ว');go('platform')}catch(x){toast(x.message);this.disabled=false}};}

var _go=window.go;
function addTabs(active){var m=document.getElementById('main');if(ME.role!=='ADMIN'||!m)return;var F=window.__features||{};
  var T=[['settings','⏱ SLA / วันหยุด'],['depts','🏢 กอง/หน่วยงาน'],['roles','🎭 บทบาท'],['users','👥 ผู้ใช้/บุคลากร']];T.splice(1,0,['kpi','🎯 KPI']);T.splice(2,0,['esc','🚨 Escalation']);T.push(['exec','📨 Executive Summary']);T.push(['brand','🎨 ธีม / โลโก้']);T.push(['msgs','💬 ข้อความตอบกลับ']);
  m.insertAdjacentHTML('afterbegin','<div id="tabs">'+T.map(function(t){var lk=window.__isLocked&&window.__isLocked('tab',t[0]);return'<button type="button" data-t="'+t[0]+'" class="'+(active===t[0]?'on':'')+(lk?' lk':'')+'">'+t[1]+(lk?' <span class="crown">👑</span>':'')+'</button>'}).join('')+'</div>');
  document.getElementById('tabs').onclick=function(e){var b=e.target.closest('button');if(b&&!b.classList.contains('on'))go(b.dataset.t)}}
function showMsgs(){return window.call('boMessages').then(function(r){var m=document.getElementById('main');
  m.innerHTML='<div class="card"><h3>💬 ข้อความตอบกลับของบอท LINE</h3><p class="mut">แก้ไขข้อความที่บอทตอบอัตโนมัติ มีผลทันทีหลังบันทึก กด “คืนค่าเดิม” เพื่อใช้ข้อความมาตรฐาน ตัวแปรที่ใช้ได้: {municipality} = ชื่อเทศบาล (ตั้งที่ ธีม / โลโก้); ในข้อความนอกเวลาทำการใช้ {name} = ชื่อผู้แจ้ง, {hours} = เวลาทำการ</p>'+(r.office?'<div style="margin:12px 0"><b>🕒 เวลาทำการ</b> <span class="mut">(จันทร์–ศุกร์ ไม่รวมวันหยุด ใช้กับข้อความนอกเวลาทำการ งาน SOS ไม่ใช้ข้อความนี้)</span><div class="row" style="margin-top:6px;gap:8px;align-items:center"><input type="time" id="offS" value="'+esc(r.office.start)+'" style="width:auto"> ถึง <input type="time" id="offE" value="'+esc(r.office.end)+'" style="width:auto"></div></div>':'')+r.items.map(function(x){return '<label style="margin-top:14px;display:block"><b>'+esc(x.label)+'</b></label><textarea data-k="'+esc(x.key)+'" rows="4" style="width:100%">'+esc(x.text)+'</textarea><button type="button" class="btn ghost" data-r="'+esc(x.key)+'" style="margin-top:4px">คืนค่าเดิม</button>'}).join('')+'<div style="margin-top:16px"><button class="btn" id="msgSave" type="button">บันทึก</button></div></div>';
  m.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){var d=r.items.filter(function(x){return x.key===b.dataset.r})[0];m.querySelector('textarea[data-k="'+b.dataset.r+'"]').value=d.def}});
  document.getElementById('msgSave').onclick=function(){var items=[].map.call(m.querySelectorAll('textarea[data-k]'),function(t){return{key:t.dataset.k,text:t.value}});window.call('boSaveMessages',(function(){var q={items:JSON.stringify(items)},a=document.getElementById('offS'),b=document.getElementById('offE');if(a&&b){q.officeStart=a.value;q.officeEnd=b.value}return q})()).then(function(){toast('บันทึกข้อความแล้ว')}).catch(function(e){toast(e.message)})};
  addTabs('msgs')})}
function showBrand(){return vBrand().then(function(){addTabs('brand')})}
function SLAOFF(){return(window.__features||{}).sla===false}
/* ---- 3.11-al: KPI / Escalation / Executive Summary settings ---- */
function setPage(title,body,tab){var m=document.getElementById('main');m.innerHTML='<h2>'+title+'</h2>'+body;addTabs(tab);return m}
function showKpi(){return window.call('boSettings').then(function(r){
  var ed=true,row=function(k){return'<tr><td><input name="service" value="'+esc(k.service)+'" style="min-width:90px"></td><td><input name="category" value="'+esc(k.category)+'" placeholder="(ทุกบริการย่อย)"></td><td><input type="number" min="0" max="100" name="targetRate" value="'+k.targetRate+'" style="width:90px"> %</td></tr>'};
  var m=setPage('🎯 ตั้งค่า KPI','<div class="card"><p class="mut" style="margin-top:0">กำหนดเป้าหมาย “% ปิดงานทันเวลา SLA” ต่อบริการหลัก/บริการย่อย (แถวบริการย่อยว่างหมายถึงใช้กับทั้งบริการหลัก) ระบบนำไปเทียบกับผลงานเจ้าหน้าที่ในหน้า ผลงาน/ความพึงพอใจ</p><div class="tw"><table id="kpit"><tr><th>บริการหลัก</th><th>บริการย่อย</th><th>เป้าหมาย</th></tr>'+r.kpi.map(row).join('')+'</table></div><div class="row" style="margin-top:8px"><button class="btn sec sm" id="kadd" type="button">+ เพิ่มแถว</button><button class="btn sec sm" id="ksync" type="button">เพิ่มรายการที่มีใน SLA แต่ยังไม่มีที่นี่</button><button class="btn sm" id="ksave" type="button">บันทึก KPI</button></div></div>','kpi');
  var tb=m.querySelector('#kpit'),rows=function(){return[].slice.call(tb.querySelectorAll('tr')).slice(1).map(function(tr){var o={};[].forEach.call(tr.querySelectorAll('input'),function(i){o[i.name]=i.value});return o}).filter(function(x){return x.service})};
  m.querySelector('#kadd').onclick=function(){tb.insertAdjacentHTML('beforeend',row({service:'',category:'',targetRate:90}))};
  m.querySelector('#ksync').onclick=function(){var have={};rows().forEach(function(x){have[x.service+'|'+x.category]=1});var n=0;r.sla.forEach(function(s){if(!have[s.service+'|'+s.category]){tb.insertAdjacentHTML('beforeend',row({service:s.service,category:s.category,targetRate:90}));n++}});toast(n?'เพิ่ม '+n+' แถว (อย่าลืมกดบันทึก)':'ครบแล้ว')};
  m.querySelector('#ksave').onclick=function(){window.call('boSaveKpi',{rows:rows()}).then(function(){toast('บันทึก KPI แล้ว')}).catch(function(e){toast(e.message)})}})}
function showEsc(){return window.call('boSettings').then(function(r){
  var RN={HEAD:'หัวหน้างานของกองนั้น',ADMIN:'ผอ.กอง / ปลัด (บทบาทผู้ดูแลระบบ)',EXEC:'นายก / รองนายก (บทบาทผู้บริหาร)'};
  var row=function(l,i){return'<tr data-i="'+i+'"><td><b>ระดับ '+(i+1)+'</b></td><td><select name="role">'+Object.keys(RN).map(function(k){return'<option value="'+k+'"'+(l.role===k?' selected':'')+'>'+RN[k]+'</option>'}).join('')+'</select></td><td>หลังเกินกำหนด <input type="number" min="0" name="after" value="'+l.after+'" style="width:80px"> <select name="unit"><option value="minutes"'+(l.unit==='minutes'?' selected':'')+'>นาที</option><option value="hours"'+(l.unit==='hours'?' selected':'')+'>ชั่วโมง</option></select></td><td><label><input type="checkbox" name="active"'+(l.active?' checked':'')+'> เปิดใช้</label></td></tr>'};
  var m=setPage('🚨 ตั้งค่า Escalation','<div class="card"><p class="mut" style="margin-top:0">เมื่องานเกินกำหนด SLA แล้ว ระบบจะแจ้งเตือนผ่าน LINE ไปยังผู้รับในแต่ละระดับ ตามเวลาที่ตั้ง (นับจากเวลาครบกำหนด) ระดับละ 1 ครั้งต่อเรื่อง ระบบตรวจทุกชั่วโมง จึงอาจคลาดเคลื่อนได้ไม่เกิน 1 ชั่วโมง</p><div class="tw"><table id="esct"><tr><th>ระดับ</th><th>ผู้รับแจ้ง</th><th>เวลา</th><th></th></tr>'+r.esc.map(row).join('')+'</table></div><div class="row" style="margin-top:8px"><button class="btn sm" id="esave" type="button">บันทึก Escalation</button></div></div>','esc');
  m.querySelector('#esave').onclick=function(){var rows=[].slice.call(m.querySelectorAll('#esct tr[data-i]')).map(function(tr){return{role:tr.querySelector('[name=role]').value,after:tr.querySelector('[name=after]').value,unit:tr.querySelector('[name=unit]').value,active:tr.querySelector('[name=active]').checked}});window.call('boSaveEsc',{rows:rows}).then(function(){toast('บันทึก Escalation แล้ว')}).catch(function(e){toast(e.message)})}})}
function showExec(){return window.call('boSettings').then(function(r){
  var c=r.exec||{freq:'off',hour:8,recipients:[]},RN={ADMIN:'ผู้ดูแลระบบ',EXEC:'ผู้บริหาร',HEAD:'หัวหน้างาน'},hrs='';for(var h=5;h<=18;h++)hrs+='<option value="'+h+'"'+(c.hour===h?' selected':'')+'>'+('0'+h).slice(-2)+':00</option>';
  var m=setPage('📨 Executive Summary','<div class="card"><p class="mut" style="margin-top:0">ส่งสรุปภาพรวม (งานใหม่ ค้าง เกิน SLA ความพึงพอใจ กองที่มีงานเกินกำหนด) เข้า LINE ของผู้รับที่เลือก ผู้รับต้องเคยเข้าสู่ระบบด้วย LINE และเป็นเพื่อนกับ LINE OA ขององค์กร</p><label>ความถี่</label><select id="xf"><option value="off"'+(c.freq==='off'?' selected':'')+'>ปิด</option><option value="daily"'+(c.freq==='daily'?' selected':'')+'>รายวัน</option><option value="weekly"'+(c.freq==='weekly'?' selected':'')+'>รายสัปดาห์ (ทุกวันจันทร์)</option></select> <label>เวลาส่ง (หลังเวลานี้)</label><select id="xh">'+hrs+'</select><h3 style="margin-top:14px">ผู้รับ</h3>'+(r.execUsers.length?r.execUsers.map(function(u){return'<label style="display:block;margin:4px 0"><input type="checkbox" class="xr" value="'+esc(u.id)+'"'+(c.recipients.indexOf(u.id)>=0?' checked':'')+'> '+esc(u.name)+' <span class="mut">('+RN[u.role]+(u.department?' • '+esc(u.department):'')+')</span></label>'}).join(''):'<p class="mut">ยังไม่มีผู้ดูแล/ผู้บริหาร/หัวหน้างานที่ผูก LINE</p>')+'<div class="row" style="margin-top:10px"><button class="btn sm" id="xsave" type="button">บันทึก</button><button class="btn sec sm" id="xsend" type="button">ส่งตัวอย่างตอนนี้</button></div></div>','exec');
  var body=function(){return{freq:m.querySelector('#xf').value,hour:m.querySelector('#xh').value,recipients:[].map.call(m.querySelectorAll('.xr:checked'),function(i){return i.value})}};
  m.querySelector('#xsave').onclick=function(){window.call('boSaveExec',body()).then(function(){toast('บันทึกแล้ว')}).catch(function(e){toast(e.message)})};
  m.querySelector('#xsend').onclick=function(){window.call('boSaveExec',body()).then(function(){return window.call('boSendExecNow')}).then(function(x){toast('ส่งแล้ว '+x.sent+' คน')}).catch(function(e){toast(e.message)})}})}
window.go=function(v,params){
  if(v==='contact'){contactAdmin();return}
  var X={brand:showBrand,perf:vPerf,report:vReport,deleg:vDeleg};if(ME&&ME.role==='ADMIN'){X.depts=showDepts;X.roles=vRoles;X.kpi=showKpi;X.esc=showEsc;X.exec=showExec}if(window.__platform)X.platform=vPlatform;if(v==='upgrade'&&ME&&ME.role==='ADMIN'&&window.vUpgrade)X.upgrade=window.vUpgrade;if(v==='line'&&ME&&ME.role==='ADMIN'&&window.vLine)X.line=window.vLine;if(v==='msgs'&&ME&&ME.role==='ADMIN')X.msgs=showMsgs;
  if(v==='settings'&&ME&&ME.role==='ADMIN')X.settings=function(){return vSettings().then(function(){addTabs('settings');if((window.__features||{}).sla===false){var m=document.getElementById('main');if(m)m.insertAdjacentHTML('afterbegin','<div class="card" style="border-left:4px solid #e08a00">แพ็กเกจขององค์กรนี้ไม่รวมระบบ SLA จึงบันทึกค่า SLA และวันหยุดไม่ได้ กรุณาติดต่อผู้ดูแลระบบเพื่ออัปเกรดเป็น Premium ขึ้นไป</div>')}})};
  if(!X[v])return _go(v,params);
  view=v;document.querySelectorAll('#nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v===v||((v==='brand'||v==='msgs'||v==='depts'||v==='roles'||v==='kpi'||v==='esc'||v==='exec')&&b.dataset.v==='settings'))});
  document.getElementById('main').innerHTML='<div class="center"><div class="spin"></div></div>';scrollTo(0,0);
  X[v]().catch(function(e){document.getElementById('main').innerHTML='<div class="card err">'+esc(e.message)+'</div>'});
};

/* ---- my account: profile photo upload + change password (3.11-x) ---- */
function sqImg(file,n){return new Promise(function(res,rej){var img=new Image,u=URL.createObjectURL(file);img.onload=function(){var m=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=n;c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,n,n);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.85).split(',')[1])};img.onerror=function(){rej(new Error('อ่านรูปภาพไม่ได้'))};img.src=u})}
function pwProvider(){try{var u=window.__fbUser;if(!u)return window.__sess||window.__call?'line':'';var ids=(u.providerData||[]).map(function(p){return p.providerId});return ids.indexOf('password')>=0?'password':ids.indexOf('google.com')>=0?'google':'other'}catch(e){return ''}}
function pwErr(e){var c=e&&e.code||'';return({'auth/wrong-password':'รหัสผ่านปัจจุบันไม่ถูกต้อง','auth/invalid-credential':'รหัสผ่านปัจจุบันไม่ถูกต้อง','auth/weak-password':'รหัสผ่านใหม่ง่ายเกินไป (อย่างน้อย 8 ตัวอักษร)','auth/too-many-requests':'ลองผิดหลายครั้ง กรุณารอสักครู่แล้วลองใหม่','auth/requires-recent-login':'กรุณาออกจากระบบแล้วเข้าสู่ระบบใหม่ก่อนเปลี่ยนรหัสผ่าน','auth/network-request-failed':'เชื่อมต่อไม่ได้ กรุณาลองใหม่'})[c]||(e&&e.message)||'เปลี่ยนรหัสผ่านไม่สำเร็จ'}
function acctDlg(){
  var pv=pwProvider(),has=!!ME.photoUrl;
  var pw=pv==='password'?'<form id="pwF" autocomplete="off"><label>รหัสผ่านปัจจุบัน</label><input type="password" name="cur" autocomplete="current-password" required><label>รหัสผ่านใหม่ (อย่างน้อย 8 ตัวอักษร)</label><input type="password" name="nw" minlength="8" autocomplete="new-password" required><label>พิมพ์รหัสผ่านใหม่อีกครั้ง</label><input type="password" name="nw2" minlength="8" autocomplete="new-password" required><div class="row" style="margin-top:10px"><button class="btn" type="submit">เปลี่ยนรหัสผ่าน</button></div></form>'
   :pv==='google'?'<p class="mut">บัญชีนี้เข้าสู่ระบบด้วย Google จึงไม่มีรหัสผ่านในระบบนี้ เปลี่ยนรหัสผ่านได้ที่ <a target="_blank" rel="noopener" href="https://myaccount.google.com/security">บัญชี Google ของท่าน</a></p>'
   :'<p class="mut">บัญชีนี้เข้าสู่ระบบด้วย LINE/ThaiD จึงไม่มีรหัสผ่านในระบบนี้</p>';
  pDlg('<h3>🖼 รูปโปรไฟล์</h3><div style="display:flex;justify-content:center;margin:6px 0" id="acAv">'+avatar({id:ME.id,photo:ME.photoUrl||''},96)+'</div>'
   +'<input type="file" id="acFile" accept="image/*"><p class="mut" style="font-size:12.5px;margin:6px 0">ระบบจะตัดรูปเป็นสี่เหลี่ยมจัตุรัสให้อัตโนมัติ รูปจริงจะแสดงให้ผู้ที่เปิดหน้าผลงานเห็น ควรใช้รูปที่เจ้าตัวยินยอมเท่านั้น</p>'
   +'<div class="row"><button class="btn" type="button" id="acUp">อัปโหลดรูป</button>'+(has?'<button class="btn sec" type="button" id="acRm">ลบรูป (ใช้รูปเริ่มต้น)</button>':'')+'</div>'
   +'<hr style="margin:16px 0;border:0;border-top:1px solid #e3ebe5"><h3>🔑 เปลี่ยนรหัสผ่าน</h3>'+pw+'<div class="row" style="margin-top:14px"><button class="btn sec" type="button" id="acX">ปิด</button></div>');
  pEl('acX').onclick=pClose;
  function applyPhoto(u){ME.photoUrl=u;var t=document.getElementById('avTop');if(t)t.innerHTML=avIn(ME)}
  pEl('acUp').onclick=async function(){var f=pEl('acFile').files[0];if(!f)return toast('กรุณาเลือกรูปก่อน');if(!/^image\//.test(f.type))return toast('รองรับเฉพาะรูปภาพ');var b=this;b.disabled=true;
    try{var r=await call('boSetPhoto',{mime:'image/jpeg',data:await sqImg(f,256)});applyPhoto(r.photoUrl);toast('เปลี่ยนรูปโปรไฟล์แล้ว');acctDlg()}catch(x){toast(x.message);b.disabled=false}};
  var rm=pEl('acRm');if(rm)rm.onclick=async function(){this.disabled=true;try{await call('boSetPhoto',{remove:true});applyPhoto('');toast('ลบรูปแล้ว');acctDlg()}catch(x){toast(x.message);this.disabled=false}};
  var pf=pEl('pwF');if(pf)pf.onsubmit=async function(e){e.preventDefault();var f=e.target,btn=f.querySelector('button');
    if(f.nw.value!==f.nw2.value)return toast('รหัสผ่านใหม่ทั้งสองครั้งไม่ตรงกัน');if(f.nw.value===f.cur.value)return toast('รหัสผ่านใหม่ต้องไม่ซ้ำรหัสเดิม');
    btn.disabled=true;try{var u=firebase.auth().currentUser;await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,f.cur.value));await u.updatePassword(f.nw.value);f.reset();toast('เปลี่ยนรหัสผ่านแล้ว')}catch(x){toast(pwErr(x))}btn.disabled=false};
}
/* ---- my profile: photo link + personal slogan (3.4-e) ---- */
function profDlg(){
  pDlg('<h3>รูปและสโลแกนของฉัน</h3><form id="pff"><div style="display:flex;justify-content:center;margin:6px 0">'+avatar({id:ME.id,photo:ME.photoUrl||''},96)+'</div>'
   +'<label>สโลแกนประจำตัว (ไม่เกิน 80 ตัวอักษร)</label><input name="slogan" maxlength="80" value="'+esc(ME.slogan||'')+'" placeholder="เช่น ทำวันนี้ให้ดีที่สุด">'
   +'<label>ลิงก์รูปใบหน้า (https://… ไม่บังคับ)</label><input name="photoUrl" value="'+esc(ME.photoUrl||'')+'" placeholder="เว้นว่าง = ใช้ภาพการ์ตูนที่ระบบสร้างให้">'
   +'<p class="mut" style="font-size:12.5px">รูปจริงจะแสดงให้ผู้ที่เปิดหน้าผลงานเห็น ควรใช้รูปที่เจ้าตัวยินยอมเท่านั้น</p>'
   +'<div class="row" style="margin-top:12px"><button class="btn" type="submit">บันทึก</button><button class="btn sec" type="button" id="pfC">ยกเลิก</button></div></form>');
  pEl('pfC').onclick=pClose;
  pEl('pff').onsubmit=async function(e){e.preventDefault();var f=e.target;try{var r=await call('boSetProfile',{slogan:f.slogan.value,photoUrl:f.photoUrl.value});ME.slogan=r.slogan;ME.photoUrl=r.photoUrl;toast('บันทึกแล้ว');pClose();go('perf')}catch(x){toast(x.message)}};
}
/* ---- delegations + owner (3.3-d) ---- */
var PERM_L={close:'ปิดงาน/อนุมัติ',assign:'มอบหมายงาน'};
function permTxt(a){return(a||[]).map(function(x){return PERM_L[x]||x}).join(', ')}
async function vDeleg(){
  var r=await call('boDelegations'),m=pEl('main'),h='<h2>🤝 '+(r.role==='ADMIN'?'การมอบสิทธิ์ทั้งหมด':r.role==='HEAD'?'มอบสิทธิ์ให้เจ้าหน้าที่':'สิทธิ์ที่ได้รับ')+'</h2>';
  var rows=function(a,who,canRev){return a.length?'<div class="card tw"><table><tr><th>'+who+'</th><th>ขอบเขต</th><th>สิทธิ์</th><th>ถึงวันที่</th><th></th></tr>'+a.map(function(d){return'<tr><td>'+esc(who==='ผู้รับสิทธิ์'?d.delegateName:d.headName)+(r.role==='ADMIN'?'<br><small class="mut">หัวหน้า: '+esc(d.headName)+' → '+esc(d.delegateName)+'</small>':'')+'</td><td>'+(d.ticketId?'งาน '+esc(d.ticketId):'ทั้งกอง'+(d.department?' '+esc(d.department):''))+'</td><td>'+esc(permTxt(d.perms))+'</td><td>'+(d.until?esc(d.until)+(d.expired?' <span class="pill overdue">หมดอายุ</span>':''):'ไม่กำหนด')+'</td><td>'+(canRev?'<button class="btn sm danger" data-rv="'+esc(d.id)+'">ยกเลิก</button>':'')+'</td></tr>'}).join('')+'</table></div>':'<div class="card mut">ไม่มีรายการ</div>'};
  if(r.role==='HEAD'){
    h+='<p class="mut">มอบสิทธิ์ให้เจ้าหน้าที่ในกอง'+esc(r.department||'')+' ปิดงาน/อนุมัติ หรือมอบหมายงานแทนท่านได้ ทุกการกระทำจะบันทึกว่า "ในนามหัวหน้า '+esc(ME.name||'')+'" • ท่านยกเลิกได้ทุกเมื่อ</p><div class="row" style="margin:10px 0"><button class="btn" id="dgAdd">＋ มอบสิทธิ์</button></div>'+rows(r.mine||[],'ผู้รับสิทธิ์',true);
  }
  if(r.role==='ADMIN')h+=rows(r.all||[],'ผู้รับสิทธิ์',true);
  if(r.role!=='ADMIN')h+='<h3>สิทธิ์ที่ท่านได้รับ</h3>'+rows(r.received||[],'หัวหน้าผู้มอบ',false);
  m.innerHTML=h;
  m.querySelectorAll('[data-rv]').forEach(function(b){b.onclick=async function(){if(!confirm('ยกเลิกการมอบสิทธิ์นี้?'))return;try{await call('boRevokeDelegation',{delegationId:b.dataset.rv});toast('ยกเลิกแล้ว');go('deleg')}catch(e){toast(e.message)}}});
  var add=pEl('dgAdd');if(add)add.onclick=function(){dgForm(r)};
}
function dgForm(r){
  if(!(r.candidates||[]).length){toast('ไม่มีเจ้าหน้าที่คนอื่นในกองของท่าน');return}
  pDlg('<h3>มอบสิทธิ์</h3><form id="dgf"><label>มอบให้</label><select name="delegateId">'+r.candidates.map(function(c){return'<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>'}).join('')+'</select>'
   +'<label>ขอบเขต</label><select name="ticketId"><option value="">ทั้งกอง ('+esc(r.department||'')+')</option>'+(r.tickets||[]).map(function(t){return'<option value="'+esc(t.id)+'">เฉพาะงาน '+esc(t.id)+' '+esc(t.subject)+'</option>'}).join('')+'</select>'
   +'<label>สิทธิ์ที่มอบ</label><label style="font-weight:500"><input type="checkbox" name="close" style="width:auto" checked> ปิดงาน/อนุมัติ (และส่งกลับแก้ไข)</label><label style="font-weight:500"><input type="checkbox" name="assign" style="width:auto"> มอบหมายงาน</label>'
   +'<label>ถึงวันที่ (ไม่บังคับ)</label><input type="date" name="until"><div class="row" style="margin-top:12px"><button class="btn" type="submit">บันทึก</button><button class="btn sec" type="button" id="dgC">ยกเลิก</button></div></form>');
  pEl('dgC').onclick=pClose;
  pEl('dgf').onsubmit=async function(e){e.preventDefault();var f=e.target,bt=e.submitter,perms=[];if(f.close.checked)perms.push('close');if(f.assign.checked)perms.push('assign');
    try{await call('boSaveDelegation',{delegateId:f.delegateId.value,ticketId:f.ticketId.value,perms:perms,until:f.until.value});toast('บันทึกแล้ว');pClose();go('deleg')}catch(x){toast(x.message)}};
}
/* ---- 3.6-g: departments + roles under Settings, richer user editing ---- */
var LEVELS={ADMIN:'ผู้ดูแลระบบ — จัดการได้ทุกอย่างในองค์กร (ดู Audit Log ได้)',EXEC:'ผู้บริหาร — ดูภาพรวมและรายงาน (เบอร์โทร/เลขบัตรถูกอำพราง)',HEAD:'หัวหน้ากอง — อนุมัติและมอบหมายงานในกองของตน',STAFF:'เจ้าหน้าที่ — ทำงานที่ได้รับมอบหมาย',USER:'ประชาชน — ไม่เข้าหลังบ้าน'};
var LVN={ADMIN:'ผู้ดูแลระบบ',EXEC:'ผู้บริหาร',HEAD:'หัวหน้ากอง',STAFF:'เจ้าหน้าที่',USER:'ประชาชน'};
async function showDepts(){await vDepts();addTabs('depts')}
async function vRoles(){
  var r=await call('boRoles'),m=pEl('main');
  m.innerHTML='<h2>บทบาท</h2><p class="note">ตั้งชื่อบทบาทให้ตรงกับองค์กร เช่น “นายช่างอาวุโส” แล้วเลือกระดับสิทธิ์ที่ใช้จริง (สิทธิ์การทำงานของระบบมี 4 ระดับ) จากนั้นไปกำหนดบทบาทให้ผู้ใช้ที่เมนู ผู้ใช้/บุคลากร บทบาทมาตรฐานเปลี่ยนชื่อได้แต่ปิดหรือเปลี่ยนระดับสิทธิ์ไม่ได้</p>'
  +'<form class="card row" id="rf"><input name="name" placeholder="ชื่อบทบาทใหม่" maxlength="40" style="flex:1;min-width:200px" required><select name="base" required><option value="">ระดับสิทธิ์…</option>'+['STAFF','HEAD','EXEC','ADMIN'].map(function(k){return'<option value="'+k+'">'+esc(LEVELS[k])+'</option>'}).join('')+'</select><button class="btn">เพิ่ม</button></form>'
  +'<div class="card tw"><table><tr><th>ชื่อบทบาท</th><th>ระดับสิทธิ์</th><th>ผู้ใช้</th><th>สถานะ</th><th></th></tr>'+r.roles.filter(function(x){return x.id!=='USER'}).map(function(x){
    return'<tr><td>'+esc(x.name)+(x.builtin?' <span class="pill st">มาตรฐาน</span>':'')+'</td><td>'+esc(LVN[x.base])+'</td><td>'+x.users+'</td><td>'+(x.active?'<span class="pill ok">ใช้งาน</span>':'<span class="pill overdue">ปิด</span>')+'</td><td><button class="btn sm sec" data-r="'+esc(x.id)+'">แก้ไข</button></td></tr>'}).join('')+'</table></div>';
  pEl('rf').onsubmit=async function(e){e.preventDefault();var f=e.target;try{await call('boSaveRole',{name:f.name.value,base:f.base.value});toast('เพิ่มบทบาทแล้ว');go('roles')}catch(x){toast(x.message)}};
  m.querySelectorAll('[data-r]').forEach(function(b){b.onclick=function(){roleDlg(r.roles.filter(function(x){return x.id===b.dataset.r})[0])}});
  addTabs('roles');
}
function roleDlg(x){
  pDlg('<h3>แก้ไขบทบาท</h3><form id="rdf"><label>ชื่อบทบาท</label><input name="name" maxlength="40" value="'+esc(x.name)+'" required>'
   +(x.builtin?'<p class="mut" style="font-size:13px">ระดับสิทธิ์: '+esc(LEVELS[x.base])+'<br>ชื่อมาตรฐาน: '+esc(x.defaultName)+'</p>'
    :'<label>ระดับสิทธิ์</label><select name="base"'+(x.users?' disabled':'')+'>'+['STAFF','HEAD','EXEC','ADMIN'].map(function(k){return'<option value="'+k+'"'+(k===x.base?' selected':'')+'>'+esc(LEVELS[k])+'</option>'}).join('')+'</select>'+(x.users?'<p class="mut" style="font-size:12.5px">เปลี่ยนระดับสิทธิ์ไม่ได้ขณะที่ยังมีผู้ใช้ '+x.users+' คนอยู่ในบทบาทนี้</p>':'')
     +'<label style="display:flex;gap:6px;align-items:center;margin-top:10px"><input type="checkbox" name="active" style="width:auto"'+(x.active?' checked':'')+'> เปิดใช้งานบทบาท (ปิดแล้วเลือกให้ผู้ใช้ใหม่ไม่ได้)</label>')
   +'<div class="row" style="margin-top:12px"><button class="btn" type="submit">บันทึก</button>'+(x.builtin&&x.name!==x.defaultName?'<button class="btn sec" type="button" id="rdR">คืนชื่อมาตรฐาน</button>':'')+'<button class="btn sec" type="button" id="rdC">ยกเลิก</button></div></form>');
  pEl('rdC').onclick=pClose;var rr=pEl('rdR');if(rr)rr.onclick=function(){pEl('rdf').name.value=x.defaultName};
  pEl('rdf').onsubmit=async function(e){e.preventDefault();var f=e.target,p={id:x.id,name:f.name.value};if(!x.builtin){p.active=f.active.checked;if(!x.users)p.base=f.base.value}
    try{await call('boSaveRole',p);toast('บันทึกแล้ว');pClose();go('roles')}catch(z){toast(z.message)}};
}
var usort={k:'name',d:1},usel={};
var UCOLS=[['name','ชื่อ',function(u){return u.name||''},'t'],['role','บทบาท',function(u){return u.roleName||ROLE[u.role]||u.role||''},'t'],['dept','กอง',function(u){return u.department||''},'t'],['pos','ตำแหน่ง',function(u){return u.position||''},'t'],['reg','ลงทะเบียน',function(u){return u.registeredAt?Date.parse(u.registeredAt):0},'d'],['st','สถานะ',function(u){return u.active?1:0},'s']];
var UTIP={t:['ก → ฮ','ฮ → ก'],d:['เก่า → ใหม่','ใหม่ → เก่า'],s:['ระงับก่อน','ใช้งานก่อน']};
function uSel(u){return canAdmin()&&!u.isSuper&&!u.isOwner&&u.id!==ME.id}
function uFmt(d){if(!d)return'-';var x=new Date(d);return isNaN(x)?'-':x.toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'2-digit'})}
async function vUsers2(){var r=await call('boUsers',uq);window.__uRes=r;usel={};drawUsers(r)}
function drawUsers(r){
  var adm=canAdmin(),main=pEl('main'),n=adm?7:6;
  if(!document.getElementById('uCss')){var st=document.createElement('style');st.id='uCss';st.textContent='.sw{position:relative;display:inline-block;width:42px;height:24px;vertical-align:middle}.sw input{opacity:0;width:0;height:0;position:absolute}.sw span{position:absolute;inset:0;background:#cbd5e1;border-radius:24px;transition:.2s;cursor:pointer}.sw span:before{content:"";position:absolute;height:18px;width:18px;left:3px;top:3px;background:#fff;border-radius:50%;transition:.2s}.sw input:checked+span{background:var(--g)}.sw input:checked+span:before{transform:translateX(18px)}.sw input:disabled+span{opacity:.4;cursor:not-allowed}th.us{cursor:pointer;user-select:none;white-space:nowrap}th.us:hover{background:#eef5f0}th.us b{color:var(--g);font-size:12px;margin-left:3px}';document.head.appendChild(st)}
  var ro=function(sel,all){return(all?'<option value="">ทั้งหมด</option>':'')+r.roles.map(function(x){return'<option value="'+esc(x.id)+'"'+(x.id===sel?' selected':'')+'>'+esc(x.name)+'</option>'}).join('')};
  var col=UCOLS.filter(function(c){return c[0]===usort.k})[0]||UCOLS[0];
  var list=r.users.slice().sort(function(a,b){var va=col[2](a),vb=col[2](b),c=col[3]==='t'?String(va).localeCompare(String(vb),'th'):va-vb;if(!c)c=String(a.name||'').localeCompare(String(b.name||''),'th');return c*usort.d});
  var sels=list.filter(uSel),nSel=sels.filter(function(u){return usel[u.id]}).length;
  var head=UCOLS.map(function(c){var on=c[0]===usort.k,tip=UTIP[c[3]];return'<th class="us" data-s="'+c[0]+'" title="'+tip[0]+' / '+tip[1]+' (กดเพื่อสลับ)">'+c[1]+'<b>'+(on?(usort.d>0?'▲ '+tip[0]:'▼ '+tip[1]):'⇅')+'</b></th>'}).join('');
  main.innerHTML='<h2>'+(adm?'ผู้ใช้และบุคลากร':'เจ้าหน้าที่ในกอง '+esc(ME.department))+'</h2>'+(!adm&&ME.department?'<div class="card row" id="ubar" style="align-items:center;gap:8px"><span class="mut">เชิญเจ้าหน้าที่ใหม่เข้ากองของท่านด้วยลิงก์</span><span style="flex:1"></span><button type="button" class="btn sm" id="uInv">✉️ เชิญเจ้าหน้าที่</button></div>':'')+(adm?'<p class="note">ผู้ที่ลงทะเบียนแล้วจะปรากฏที่นี่ (คนที่เพิ่มเพื่อน LINE หรือส่งเรื่องโดยไม่ลงทะเบียนดูได้ที่ปุ่ม "ผู้ใช้ LINE ที่ยังไม่ลงทะเบียน") — กดหัวคอลัมน์เพื่อเรียงลำดับ, กดแก้ไขเพื่อกำหนดบทบาท กอง/หน่วยงาน และตำแหน่ง, เปิด-ปิดการใช้งานได้ที่สวิตช์ (ติ๊กเลือกหลายคนแล้วเปิด/ปิดพร้อมกันได้; Super Admin, เจ้าขององค์กร และตัวท่านเองปิดไม่ได้)</p>':'')
  +'<form class="filters card" id="uform"><div class="wide"><label>ค้นหาชื่อ/โทรศัพท์</label><input name="q" value="'+esc(uq.q)+'"></div><div><label>บทบาท</label><select name="role">'+ro(uq.role,true)+'</select></div><div class="row"><button class="btn" style="margin-top:18px">ค้นหา</button></div></form>'
  +(adm?'<div class="card row" id="ubar" style="align-items:center;gap:8px"><button type="button" class="btn sm sec" id="uAll">'+(sels.length&&nSel===sels.length?'ล้างการเลือก':'เลือกทั้งหมด ('+sels.length+')')+'</button><span class="mut" id="uCnt">เลือกแล้ว '+nSel+' คน</span><span style="flex:1"></span><button type="button" class="btn sm" id="uInv">✉️ เชิญบุคลากร</button><button type="button" class="btn sm sec" id="uGst">👤 ผู้ใช้ LINE ที่ยังไม่ลงทะเบียน</button><button type="button" class="btn sm sec" id="uPend">⏳ รออนุมัติ ('+(r.pendingCount||0)+')'+(uq.pending?' ✓':'')+'</button><button type="button" class="btn sm sec" id="uLink">🔔 ผูก LINE รับแจ้งอนุมัติ</button><button type="button" class="btn sm" id="uOn"'+(nSel?'':' disabled')+'>✅ เปิดใช้งานที่เลือก</button><button type="button" class="btn sm danger" id="uOff"'+(nSel?'':' disabled')+'>⛔ ปิดใช้งานที่เลือก</button></div>':'')
  +'<div class="card tw"><table><tr>'+(adm?'<th style="width:34px"><input type="checkbox" id="uChk" title="เลือกทั้งหมด" style="width:auto"'+(sels.length&&nSel===sels.length?' checked':'')+(sels.length?'':' disabled')+'></th>':'')+head+(adm?'<th></th>':'')+'</tr>'+(list.map(function(u){
    var badge=(u.isSuper?' <span class="pill st">Super Admin</span>':'')+(u.isOwner?' <span class="pill st">👑 เจ้าขององค์กร</span>':'')+(u.approval==='PENDING'?' <span class="pill st">⏳ รออนุมัติ</span>':'')+(adm&&r.mfaOn&&u.mfa&&!u.isSuper?' <button type="button" class="btn sm sec" data-mfa="'+esc(u.id)+'" title="ผู้ใช้เปลี่ยนเครื่องหรือลืมแอป Authenticator">🔐 รีเซ็ต 2FA</button>':'');
    return'<tr>'+(adm?'<td>'+(uSel(u)?'<input type="checkbox" data-c="'+esc(u.id)+'" style="width:auto"'+(usel[u.id]?' checked':'')+'>':'')+'</td>':'')
    +'<td><div style="display:flex;gap:8px;align-items:center"><span style="width:34px;height:34px;flex:none;display:inline-block">'+avatar({id:u.id,photo:u.photo},34)+'</span><div>'+esc(u.name)+badge+'<br><small class="mut">'+esc(u.phone||'')+'</small></div></div></td><td>'+esc(u.roleName||ROLE[u.role]||u.role)+'</td><td>'+esc(u.department||'-')+'</td><td>'+esc(u.position||'-')+'</td><td>'+uFmt(u.registeredAt)+'</td>'
    +'<td>'+(adm?'<label class="sw" title="'+(uSel(u)?'เปิด/ปิดการใช้งาน':'ปิดบัญชีนี้ไม่ได้')+'"><input type="checkbox" data-sw="'+esc(u.id)+'"'+(u.active?' checked':'')+(uSel(u)?'':' disabled')+'><span></span></label> <small class="mut">'+(u.active?'ใช้งาน':'ระงับ')+'</small>':(u.active?'<span class="pill ok">ใช้งาน</span>':'<span class="pill overdue">ระงับ</span>'))+'</td>'
    +(adm?'<td>'+(u.approval==='PENDING'?'<button class="btn sm" data-ap="'+esc(u.id)+'">✅ อนุมัติ</button> <button class="btn sm danger" data-rj="'+esc(u.id)+'">⛔ ไม่อนุมัติ</button> ':'')+'<button class="btn sm sec" data-u="'+esc(u.id)+'">แก้ไข</button>'+(r.meOwner&&u.role==='ADMIN'&&u.active&&!u.isOwner?' <button class="btn sm sec" data-own="'+esc(u.id)+'">👑 โอนความเป็นเจ้าของ</button>':'')+'</td>':'')+'</tr>'}).join('')||'<tr><td colspan="'+n+'" class="mut">ไม่พบผู้ใช้</td></tr>')+'</table></div>';
  if(adm&&r.ownerId&&!r.meOwner)main.insertAdjacentHTML('afterbegin','<p class="mut" style="font-size:13px;margin:4px 0">เฉพาะเจ้าขององค์กร (👑) ที่เพิ่มหรือลดผู้ดูแลระบบ (ADMIN) ได้</p>');
  pEl('uform').onsubmit=function(e){e.preventDefault();uq=Object.fromEntries(new FormData(e.target));go('users')};
  main.querySelectorAll('th.us').forEach(function(h){h.onclick=function(){var k=h.dataset.s;if(usort.k===k)usort.d=-usort.d;else{usort.k=k;usort.d=1}drawUsers(r)}});
  main.querySelectorAll('[data-u]').forEach(function(b){b.onclick=function(){userDlg2(r.users.filter(function(u){return u.id===b.dataset.u})[0],r)}});
  main.querySelectorAll('[data-own]').forEach(function(b){b.onclick=async function(){if(!confirm('โอนความเป็นเจ้าขององค์กรให้ผู้ใช้นี้? ท่านจะยังเป็นผู้ดูแลระบบ แต่จะเพิ่ม/ลดผู้ดูแลระบบอื่นไม่ได้อีก'))return;try{await call('boSetOwner',{userId:b.dataset.own});toast('โอนแล้ว');go('users')}catch(e){toast(e.message)}}});
  if(!adm&&pEl('uInv'))pEl('uInv').onclick=function(){inviteDlg(r)};
  if(adm){
    var setAct=async function(ids,on){try{var x=await call('boSetActive',{ids:JSON.stringify(ids),active:on});(x.done||[]).forEach(function(id){var u=r.users.filter(function(y){return y.id===id})[0];if(u)u.active=on});usel={};
        if(x.skipped&&x.skipped.length){pDlg('<h3>ทำรายการสำเร็จ '+(x.done||[]).length+' คน · ข้าม '+x.skipped.length+' คน</h3><ul style="padding-left:18px">'+x.skipped.map(function(k){return'<li>'+esc(k.name)+' — '+esc(k.reason)+'</li>'}).join('')+'</ul><div class="row" style="margin-top:12px"><button class="btn" id="uOk">ปิด</button></div>');pEl('uOk').onclick=pClose}
        else toast((on?'เปิดใช้งาน ':'ปิดใช้งาน ')+(x.done||[]).length+' คนแล้ว');drawUsers(r)}catch(e){toast(e.message);drawUsers(r)}};
    main.querySelectorAll('[data-c]').forEach(function(c){c.onchange=function(){if(c.checked)usel[c.dataset.c]=1;else delete usel[c.dataset.c];drawUsers(r)}});
    main.querySelectorAll('[data-sw]').forEach(function(c){c.onchange=function(){setAct([c.dataset.sw],c.checked)}});
    pEl('uChk').onchange=function(){usel={};if(this.checked)sels.forEach(function(u){usel[u.id]=1});drawUsers(r)};
    pEl('uAll').onclick=function(){var all=sels.length&&nSel===sels.length;usel={};if(!all)sels.forEach(function(u){usel[u.id]=1});drawUsers(r)};
    pEl('uInv').onclick=function(){inviteDlg(r)};
    pEl('uGst').onclick=function(){guestsPage(r)};
    var pick=function(){return Object.keys(usel)};
    pEl('uOn').onclick=function(){var ids=pick();if(ids.length)setAct(ids,true)};
    pEl('uOff').onclick=function(){var ids=pick();if(ids.length&&confirm('ปิดใช้งานผู้ใช้ที่เลือก '+ids.length+' คน? (ผู้ที่ถูกปิดจะเข้าใช้งานไม่ได้จนกว่าจะเปิดใหม่)'))setAct(ids,false)};
    pEl('uPend').onclick=function(){uq.pending=uq.pending?'':'1';go('users')};
    pEl('uLink').onclick=async function(){try{var x=await call('boLinkCode',{});pDlg('<h3>🔔 ผูก LINE เพื่อรับแจ้งเตือนคำขออนุมัติ</h3><p>ส่งข้อความนี้ไปที่ LINE OA ของระบบ (ภายใน 10 นาที):</p><p style="font-size:22px;font-weight:700;letter-spacing:2px;text-align:center;background:#eef5f0;padding:10px;border-radius:8px">ผูกแอดมิน '+esc(x.code)+'</p><p class="mut">สถานะ: '+(x.linked?'บัญชีนี้ผูก LINE แล้ว':'ยังไม่ได้ผูก')+' · ผู้รับแจ้งเตือนทั้งหมด '+x.recipients+' คน</p><div class="row" style="margin-top:12px"><button class="btn" id="lkOk">ปิด</button></div>');pEl('lkOk').onclick=pClose}catch(e){toast(e.message)}};
    main.querySelectorAll('[data-ap]').forEach(function(b){b.onclick=async function(){if(!confirm('อนุมัติให้ใช้งานในสิทธิ์ "เจ้าหน้าที่"? ระบบจะส่งลิงก์เข้าใช้งานให้ผู้สมัครทาง LINE/อีเมล (ปรับสิทธิ์/กองภายหลังได้)'))return;try{var x=await call('boApprove',{userId:b.dataset.ap,approve:true});toast(x.already?'รายการนี้ดำเนินการไปแล้ว':'อนุมัติแล้ว'+(x.sent&&x.sent.length?' · ส่งลิงก์ทาง '+x.sent.join('+'):' · ผู้สมัครไม่มีช่องทางรับข้อความ'));go('users')}catch(e){toast(e.message)}}});
    main.querySelectorAll('[data-rj]').forEach(function(b){b.onclick=function(){pDlg('<h3>ไม่อนุมัติ</h3><label>เหตุผล (ผู้สมัครจะได้รับข้อความนี้)</label><textarea id="rjT" rows="3" style="width:100%"></textarea><div class="row" style="margin-top:12px"><button class="btn danger" id="rjOk">ยืนยันไม่อนุมัติ</button><button class="btn sec" id="rjNo">ยกเลิก</button></div>');pEl('rjNo').onclick=pClose;pEl('rjOk').onclick=async function(){var t=pEl('rjT').value.trim();if(!t){toast('กรุณาระบุเหตุผล');return}try{await call('boApprove',{userId:b.dataset.rj,approve:false,reason:t});pClose();toast('บันทึกไม่อนุมัติและแจ้งผู้สมัครแล้ว');go('users')}catch(e){toast(e.message)}}}});
    addTabs('users');document.querySelectorAll('#nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v==='settings')});
  }
}
// 3.11-ar: LINE contacts that are not registered users (added the OA, chatted, or sent a ticket as a guest) — show LINE name + UID, set role/department.
var gsrc={follow:'เพิ่มเพื่อน',message:'ส่งข้อความ',ticket:'ส่งคำร้อง'};
async function guestsPage(r,q){
  var main=pEl('main');main.innerHTML='<h2>ผู้ใช้ LINE ที่ยังไม่ลงทะเบียน</h2><p class="mut">กำลังโหลดรายชื่อ… (ครั้งแรกอาจใช้เวลาสักครู่เพราะระบบดึงชื่อจาก LINE)</p>';
  var g;try{g=await call('boGuests',{q:q||''})}catch(e){toast(e.message);drawUsers(r);return}
  var rows=g.guests.map(function(u){
    var nm=u.lineName||u.requesterName||'(ไม่ทราบชื่อ)',sub=u.lineName&&u.requesterName&&u.requesterName!==u.lineName?'<br><small class="mut">ชื่อที่แจ้งในคำร้อง: '+esc(u.requesterName)+'</small>':'';
    return'<tr><td><div style="display:flex;gap:8px;align-items:center"><span style="width:34px;height:34px;flex:none;display:inline-block">'+avatar({id:u.id,photo:u.photo},34)+'</span><div>'+esc(nm)+sub+'</div></div></td>'
    +'<td><code style="font-size:11px;word-break:break-all">'+esc(u.id)+'</code><br><button class="btn sm sec" data-cpid="'+esc(u.id)+'" style="margin-top:3px">คัดลอก UID</button>'+(u.isLine?'':' <small class="mut">(ไม่ใช่บัญชี LINE)</small>')+'</td>'
    +'<td>'+uFmt(u.firstSeen)+'</td><td>'+uFmt(u.lastSeen)+'</td><td style="text-align:center">'+(u.tickets||0)+'</td><td>'+esc(gsrc[u.source]||'-')+(u.status==='unfollow'?'<br><small class="mut">เลิกติดตาม/บล็อก</small>':'')+'</td>'
    +'<td><button class="btn sm" data-pg="'+esc(u.id)+'">กำหนดบทบาท</button></td></tr>'}).join('')||'<tr><td colspan="7" class="mut">ยังไม่พบรายชื่อ — ระบบเริ่มเก็บตั้งแต่ตอนนี้ คนที่เพิ่มเพื่อนหรือส่งข้อความต่อจากนี้จะปรากฏที่นี่</td></tr>';
  main.innerHTML='<h2>ผู้ใช้ LINE ที่ยังไม่ลงทะเบียน ('+g.total+')</h2><p class="note">รายชื่อผู้ที่เพิ่มเพื่อน LINE OA ส่งข้อความ หรือส่งคำร้องโดยไม่ลงทะเบียน (ยังไม่มีบัญชีผู้ใช้) — ใช้ LINE UID ติดตามข้อมูลได้ และกด "กำหนดบทบาท" เพื่อสร้างบัญชีพร้อมบทบาท กอง/หน่วยงาน และตำแหน่ง · คนที่เพิ่มเพื่อนก่อนอัปเดตนี้และไม่เคยส่งเรื่อง จะยังไม่ปรากฏจนกว่าจะมีการติดต่อเข้ามาอีกครั้ง</p>'
  +'<form class="filters card" id="gform"><div class="wide"><label>ค้นหาชื่อ LINE / ชื่อในคำร้อง / UID</label><input name="q" value="'+esc(q||'')+'"></div><div class="row"><button class="btn" style="margin-top:18px">ค้นหา</button> <button type="button" class="btn sec" id="gBack" style="margin-top:18px">← กลับรายชื่อผู้ใช้</button></div></form>'
  +'<div class="card tw"><table><tr><th>ชื่อ LINE</th><th>LINE UID</th><th>พบครั้งแรก</th><th>พบล่าสุด</th><th>คำร้อง</th><th>ที่มา</th><th></th></tr>'+rows+'</table></div>';
  pEl('gform').onsubmit=function(e){e.preventDefault();guestsPage(r,new FormData(e.target).get('q'))};
  pEl('gBack').onclick=function(){go('users')};
  main.querySelectorAll('[data-cpid]').forEach(function(b){b.onclick=function(){try{navigator.clipboard.writeText(b.dataset.cpid);toast('คัดลอก UID แล้ว')}catch(e){toast(b.dataset.cpid)}}});
  main.querySelectorAll('[data-pg]').forEach(function(b){b.onclick=function(){promoteDlg(g,g.guests.filter(function(x){return x.id===b.dataset.pg})[0],r)}});
  addTabs('users');document.querySelectorAll('#nav button').forEach(function(b){b.classList.toggle('on',b.dataset.v==='settings')});
}
function promoteDlg(g,u,r){
  var roles=g.roles.filter(function(x){return x.active&&(x.base!=='ADMIN'||g.isOwner||!g.ownerId)}),dn=u.lineName||u.requesterName||'';
  pDlg('<h3>กำหนดบทบาทให้ '+esc(dn||'ผู้ใช้ LINE')+'</h3><p class="mut" style="font-size:13px;margin-top:0">LINE UID: <code style="font-size:11px">'+esc(u.id)+'</code><br>ระบบจะสร้างบัญชีผู้ใช้ให้ทันที เมื่อเขาล็อกอินด้วย LINE นี้ จะได้สิทธิ์ตามที่กำหนด</p>'
  +'<label>ชื่อที่แสดง</label><input id="pgN" value="'+esc(dn)+'" maxlength="80"><label>บทบาท</label><select id="pgR">'+roles.map(function(x){return'<option value="'+esc(x.id)+'"'+(x.id==='STAFF'?' selected':'')+'>'+esc(x.name)+'</option>'}).join('')+'</select>'
  +'<label>กอง/หน่วยงาน (จำเป็นสำหรับหัวหน้า/เจ้าหน้าที่)</label><select id="pgD"><option value="">-</option>'+g.departments.map(function(d){return'<option>'+esc(d)+'</option>'}).join('')+'</select><label>ตำแหน่ง/หน้าที่รับผิดชอบ</label><input id="pgP" maxlength="80">'
  +'<div class="row" style="margin-top:12px"><button class="btn" id="pgOk">บันทึก</button><button class="btn sec" id="pgNo">ยกเลิก</button></div>');
  pEl('pgNo').onclick=pClose;
  pEl('pgOk').onclick=async function(){try{await call('boPromoteGuest',{userId:u.id,roleId:pEl('pgR').value,department:pEl('pgD').value,position:pEl('pgP').value.trim(),displayName:pEl('pgN').value.trim()});pClose();toast('กำหนดบทบาทแล้ว');go('users')}catch(e){toast(e.message)}};
}
function inviteDlg(r,res){
  var hd=!canAdmin(),roles=r.roles.filter(function(x){return x.active&&x.id!=='USER'&&(hd?x.base==='STAFF':(x.base!=='ADMIN'||r.meOwner||!r.ownerId))}),ST={open:'<span class="pill ok">รอใช้</span>',used:'<span class="pill st">ใช้แล้ว</span>',expired:'<span class="pill overdue">หมดอายุ</span>',revoked:'<span class="pill overdue">ยกเลิก</span>'};
  var list=(res&&res.invites||[]).map(function(i){return'<tr><td>'+esc(i.roleName||i.role)+'<br><small class="mut">'+esc(i.department||'-')+(i.position?' • '+esc(i.position):'')+'</small></td><td>'+ST[i.status]+(i.usedBy?'<br><small>'+esc(i.usedBy)+'</small>':'')+'</td><td><small class="mut">ถึง '+uFmt(i.expiresAt)+'</small></td><td>'+(i.status==='open'?'<button class="btn sm sec" data-cp="'+esc(i.link)+'">คัดลอกลิงก์</button> <button class="btn sm danger" data-rv="'+esc(i.token)+'">ยกเลิก</button>':'')+'</td></tr>'}).join('');
  pDlg('<h3>✉️ เชิญบุคลากร</h3><p class="mut" style="font-size:13px;margin-top:0">สร้างลิงก์ส่งให้บุคลากรทาง LINE/อีเมล เขากดลิงก์ ล็อกอิน (LINE / Google / ThaiD) แล้วได้สิทธิ์ที่กำหนดทันที ไม่ต้องรออนุมัติ ลิงก์ใช้ได้ 1 ครั้ง</p>'
   +'<form id="ivf"><label>บทบาท</label><select name="roleId">'+roles.map(function(x){return'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>'}).join('')+'</select><label>กอง/หน่วยงาน'+(hd?'':' (จำเป็นสำหรับหัวหน้า/เจ้าหน้าที่)')+'</label><select name="department">'+(hd?'<option>'+esc(ME.department)+'</option>':'<option value="">— ไม่ระบุ —</option>'+r.departments.map(function(d){return'<option>'+esc(d)+'</option>'}).join(''))+'</select><label>ตำแหน่ง (ไม่บังคับ)</label><input name="position" maxlength="80"><label>ลิงก์หมดอายุใน</label><select name="days"><option value="3">3 วัน</option><option value="7" selected>7 วัน</option><option value="14">14 วัน</option><option value="30">30 วัน</option></select>'
   +'<div class="row" style="margin-top:12px"><button class="btn" type="submit">สร้างลิงก์เชิญ</button><button class="btn sec" type="button" id="ivC">ปิด</button></div></form>'
   +(res&&res.link?'<div class="card" style="margin-top:12px;background:#eef5f0"><b>ลิงก์เชิญใหม่</b><div style="word-break:break-all;font-size:13px;margin:6px 0">'+esc(res.link)+'</div><button class="btn sm" type="button" data-cp="'+esc(res.link)+'">คัดลอกลิงก์</button></div>':'')
   +(list?'<div class="tw" style="margin-top:12px"><table><tr><th>บทบาท/กอง</th><th>สถานะ</th><th>หมดอายุ</th><th></th></tr>'+list+'</table></div>':''));
  pEl('ivC').onclick=pClose;
  var dl=pEl('dlgBody');
  dl.querySelectorAll('[data-cp]').forEach(function(b){b.onclick=function(){var t=b.dataset.cp;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast('คัดลอกลิงก์แล้ว')}).catch(function(){window.prompt('คัดลอกลิงก์นี้',t)})}});
  dl.querySelectorAll('[data-rv]').forEach(function(b){b.onclick=async function(){if(!confirm('ยกเลิกลิงก์เชิญนี้?'))return;try{inviteDlg(r,await call('boRevokeInvite',{token:b.dataset.rv}))}catch(e){toast(e.message)}}});
  pEl('ivf').onsubmit=async function(e){e.preventDefault();var f=e.target;try{inviteDlg(r,await call('boCreateInvite',{roleId:f.roleId.value,department:f.department.value,position:f.position.value,days:f.days.value}))}catch(x){toast(x.message)}};
  if(!res)call('boInvites').then(function(x){if(x&&x.invites&&x.invites.length&&pEl('ivf'))inviteDlg(r,x)}).catch(function(){});
}
function userDlg2(u,r){
  var depts=r.departments.slice();if(u.department&&depts.indexOf(u.department)<0)depts.push(u.department);
  var pos=[];r.users.forEach(function(x){if(x.position&&pos.indexOf(x.position)<0)pos.push(x.position)});
  var roles=r.roles.filter(function(x){return x.active||x.id===u.roleId});
  pDlg('<h3>แก้ไขผู้ใช้: '+esc(u.name)+'</h3><form id="uf2"><label>บทบาท</label><select name="roleId">'+roles.map(function(x){return'<option value="'+esc(x.id)+'"'+(x.id===u.roleId?' selected':'')+'>'+esc(x.name)+'</option>'}).join('')+'</select><p class="mut" id="uLv" style="font-size:12.5px;margin:2px 0 6px"></p>'
   +'<label>กอง/หน่วยงาน (จำเป็นสำหรับหัวหน้า/เจ้าหน้าที่)</label><select name="department"><option value="">— ไม่ระบุ —</option>'+depts.map(function(d){return'<option'+(d===u.department?' selected':'')+'>'+esc(d)+'</option>'}).join('')+'</select>'
   +'<label>ตำแหน่ง</label><input name="position" list="posList" value="'+esc(u.position||'')+'" maxlength="80" placeholder="พิมพ์ใหม่หรือเลือกจากที่เคยใช้"><datalist id="posList">'+pos.map(function(p){return'<option value="'+esc(p)+'">'}).join('')+'</datalist>'
   +'<label style="display:flex;gap:6px;align-items:center;margin-top:10px"><input type="checkbox" name="active" style="width:auto"'+(u.active?' checked':'')+'> เปิดใช้งานบัญชี (ยกเลิกเพื่อระงับ)</label>'
   +'<div class="row" style="margin-top:12px"><button class="btn" type="submit">บันทึก</button><button class="btn sec" type="button" id="uC">ยกเลิก</button></div></form>');
  var f=pEl('uf2'),lv=function(){var x=r.roles.filter(function(y){return y.id===f.roleId.value})[0];pEl('uLv').textContent=x?'ระดับสิทธิ์: '+(LEVELS[x.base]||''):''};lv();f.roleId.onchange=lv;pEl('uC').onclick=pClose;
  f.onsubmit=async function(e){e.preventDefault();try{await call('boSetUser',{userId:u.id,roleId:f.roleId.value,department:f.department.value,position:f.position.value,active:f.active.checked});toast('บันทึกแล้ว');pClose();go('users')}catch(x){toast(x.message)}};
}
window.vUsers=vUsers2;

/* ---- charts ---- */
var PAL={RECEIVED:'#64748B',VERIFYING:'#0EA5E9',WAITING_DOCUMENT:'#F59E0B',ASSIGNED:'#8B5CF6',IN_PROGRESS:'#3B82F6',WAITING_APPROVAL:'#F97316',COMPLETED:'#16A34A',REJECTED:'#DC2626',CANCELLED:'#94A3B8',PAID:'#0D9488'};
function colorFor(code,i){return PAL[code]||['#64748B','#0EA5E9','#F59E0B','#8B5CF6','#3B82F6','#16A34A'][i%6]}
function donut(items,total){
  var hint=' · คลิกเพื่อดูรายการ';
  var R=52,C=2*Math.PI*R,off=0,segs='';
  items.forEach(function(it){var len=total?it.n/total*C:0;segs+='<circle class="dz" data-st="'+esc(it.k||'')+'" r="'+R+'" cx="70" cy="70" fill="none" stroke="'+it.c+'" stroke-width="22" stroke-dasharray="'+len+' '+(C-len)+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 70 70)"><title>'+esc(it.l)+' '+it.n+' ('+(total?Math.round(it.n/total*1000)/10:0)+'%)'+hint+'</title></circle>';off+=len});
  return'<svg class="hv" viewBox="0 0 140 140" width="150" height="150"><circle r="'+R+'" cx="70" cy="70" fill="none" stroke="#eef3ef" stroke-width="22"/>'+segs+'<text x="70" y="68" text-anchor="middle" font-size="24" font-weight="800" fill="#1f2d25">'+total+'</text><text x="70" y="86" text-anchor="middle" font-size="11" fill="#5d6f64">คำร้อง</text></svg>';
}
function ring(pct,label,color){
  var R=34,C=2*Math.PI*R,p=Math.max(0,Math.min(100,+pct||0)),len=p/100*C;
  return'<div class="gauge"><svg viewBox="0 0 90 90" width="96" height="96"><circle r="'+R+'" cx="45" cy="45" fill="none" stroke="#eef3ef" stroke-width="10"/><circle r="'+R+'" cx="45" cy="45" fill="none" stroke="'+color+'" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+len+' '+(C-len)+'" transform="rotate(-90 45 45)"/><text x="45" y="50" text-anchor="middle" font-size="17" font-weight="800" fill="#1f2d25">'+p+'%</text></svg>'+esc(label)+'</div>';
}
function bars(monthly){
  if(!monthly.length)return'<p class="mut">ยังไม่มีข้อมูล</p>';
  var max=Math.max(1,Math.max.apply(null,monthly.map(function(m){return Math.max(m.created,m.completed)}))),W=600,H=150,bw=W/monthly.length,g='';
  for(var i=0;i<=3;i++){var y=H-i/3*130;g+='<line x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="#e6eee8"/><text x="0" y="'+(y-3)+'" font-size="9" fill="#8a9a90">'+Math.round(max*i/3)+'</text>'}
  var b=monthly.map(function(m,i){var h1=m.created/max*130,h2=m.completed/max*130,x=i*bw+8,w=Math.max(4,bw/2-8);return'<rect class="hz" data-m="'+esc(m.month)+'" rx="3" x="'+x+'" y="'+(H-h1)+'" width="'+w+'" height="'+h1+'" fill="var(--g2)"><title>'+monthLabel(m.month)+' รับ '+m.created+' · คลิกดูรายการเดือนนี้</title></rect><rect class="hz" data-m="'+esc(m.month)+'" rx="3" x="'+(x+w+2)+'" y="'+(H-h2)+'" width="'+w+'" height="'+h2+'" fill="#3984C6"><title>'+monthLabel(m.month)+' เสร็จ '+m.completed+' · คลิกดูรายการเดือนนี้</title></rect><text x="'+(x+w)+'" y="168" font-size="10" text-anchor="middle" fill="#5d6f64">'+monthLabel(m.month)+'</text>'}).join('');
  return'<svg class="hv" viewBox="0 0 '+W+' 175" style="width:100%">'+g+b+'</svg>';
}
function pareto(list){
  if(!list||!list.length)return'<p class="mut">ยังไม่มีข้อมูล</p>';
  var top=list.slice(0,8),rest=list.slice(8).reduce(function(a,x){return a+x.n},0);if(rest)top.push({l:'อื่น ๆ',n:rest});
  var tot=top.reduce(function(a,x){return a+x.n},0),max=Math.max.apply(null,top.map(function(x){return x.n})),W=600,L=34,R=34,pw=W-L-R,y0=150,ph=130,bw=pw/top.length,cum=0,g='',b='',pts=[];
  [0,.5,1].forEach(function(f){var y=y0-f*ph;g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" stroke="#e6eee8"/><text x="'+(L-4)+'" y="'+(y+3)+'" font-size="9" text-anchor="end" fill="#8a9a90">'+Math.round(max*f)+'</text><text x="'+(W-R+4)+'" y="'+(y+3)+'" font-size="9" fill="#8a9a90">'+Math.round(f*100)+'%</text>'});
  var y80=y0-.8*ph;g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y80+'" y2="'+y80+'" stroke="#F59E0B" stroke-dasharray="4 3"/><text x="'+(L+2)+'" y="'+(y80-3)+'" font-size="9" fill="#B45309">80%</text>';
  top.forEach(function(x,i){var h=x.n/max*ph,cx=L+i*bw+bw/2;cum+=x.n;var cy=y0-cum/tot*ph;pts.push(cx+','+cy);var lb=x.l.length>11?x.l.slice(0,10)+'…':x.l;
    b+='<rect class="hz" '+(x.l==='อื่น ๆ'&&rest?'':'data-cat="'+esc(x.l)+'" ')+'rx="3" x="'+(L+i*bw+5)+'" y="'+(y0-h)+'" width="'+Math.max(4,bw-10)+'" height="'+h+'" fill="#3984C6"><title>'+esc(x.l)+' '+x.n+' เรื่อง ('+Math.round(x.n/tot*1000)/10+'%) สะสม '+Math.round(cum/tot*1000)/10+'%'+(x.l==='อื่น ๆ'&&rest?'':' · คลิกดูรายการ')+'</title></rect><circle cx="'+cx+'" cy="'+cy+'" r="3" fill="#DC2626"/><text transform="translate('+cx+',164) rotate(-30)" font-size="10" text-anchor="end" fill="#5d6f64">'+esc(lb)+'</text><text x="'+cx+'" y="'+(y0-h-3)+'" font-size="9" text-anchor="middle" fill="#1f2d25">'+x.n+'</text>'});
  return'<svg class="hv" viewBox="0 0 '+W+' 205" style="width:100%">'+g+b+'<polyline points="'+pts.join(' ')+'" fill="none" stroke="#DC2626" stroke-width="1.6"/></svg>';
}
function loadLeaflet(cb){
  if(window.L)return cb();
  if(!document.getElementById('lfCss')){var l=document.createElement('link');l.id='lfCss';l.rel='stylesheet';l.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.appendChild(l)}
  var sc=document.getElementById('lfJs');if(!sc){sc=document.createElement('script');sc.id='lfJs';sc.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';document.head.appendChild(sc)}
  sc.addEventListener('load',cb);sc.addEventListener('error',function(){var e=document.getElementById('bmap');if(e)e.innerHTML='<p class="mut" style="padding:10px">โหลดแผนที่ไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่</p>'});
}
function initBMap(pts,onPick){
  var el=document.getElementById('bmap');if(!el)return;
  if(!pts.length){el.innerHTML='<p class="mut" style="padding:10px">ยังไม่มีเรื่องที่มีพิกัด GPS ในช่วงที่เลือก</p>';return}
  loadLeaflet(function(){
    el=document.getElementById('bmap');if(!el||el._lf)return;el._lf=1;
    var m=L.map(el,{scrollWheelZoom:false}).setView([pts[0].lat,pts[0].lng],12),mx=pts[0].n;
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(m);
    var grp=L.featureGroup(pts.slice().reverse().map(function(p){return L.circleMarker([p.lat,p.lng],{radius:7+24*Math.sqrt(p.n/mx),color:'#1f5f94',weight:1,fillColor:'#3984C6',fillOpacity:.45}).bindTooltip(esc(p.a||'พื้นที่นี้')+' · '+p.n+' เรื่อง · คลิกดูรายการ').on('click',function(){if(onPick)onPick(p)}).on('mouseover',function(){this.setStyle({weight:3,fillOpacity:.75})}).on('mouseout',function(){this.setStyle({weight:1,fillOpacity:.45})})})).addTo(m);
    m.fitBounds(grp.getBounds().pad(.2),{maxZoom:16});setTimeout(function(){m.invalidateSize()},200);
  });
}
function ymd(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

/* ---- dashboard ---- */
window.vDash=async function vDash(){
  var r=await call('boKpi',df),k=r.kpi,now=new Date();
  var today=ymd(now),d7=ymd(new Date(now-6*864e5)),d30=ymd(new Date(now-29*864e5)),y0=now.getFullYear()+'-01-01';
  var preset=!df.from&&!df.to?'all':(df.to===today&&df.from===d7?'7':(df.to===today&&df.from===d30?'30':(df.to===today&&df.from===y0?'y':'c')));
  var codes=Object.keys(r.byStatus),items=codes.map(function(c,i){return{k:c,l:CFG.statuses[c]||c,n:r.byStatus[c],c:colorFor(c,i)}}),total=k.total;
  function kc(n,l,ic,bg,grp){return'<button class="kcard" '+(grp?'data-grp="'+grp+'"':'data-x="1"')+'><span class="ic" style="background:'+bg+'">'+ic+'</span><div><b>'+n+'</b><span>'+l+'</span></div></button>'}
  var big=ME.role==='ADMIN'||ME.role==='EXEC';
  var dep=r.departments.map(function(d){var t=Math.max(1,d.total),ov=Math.min(d.overdue,d.open),op=d.open-ov;return'<div class="dstack" data-dept="'+esc(d.department)+'"><div class="t"><span>'+esc(d.department)+'</span><b>'+d.total+'</b></div><div class="bx"><i style="width:'+d.completed/t*100+'%;background:#16A34A"></i><i style="width:'+op/t*100+'%;background:#3B82F6"></i><i style="width:'+ov/t*100+'%;background:#DC2626"></i></div></div>'}).join('');
  var WN={status:'สัดส่วนตามสถานะ',perf:'ผลงานภาพรวม',trend:'แนวโน้มรายเดือน',dept:'รายกอง',pareto:'พาเรโต หัวข้อเรื่องร้องเรียน',map:'แผนที่ปริมาณเรื่อง (bubble map)'};
  var avail=['status','perf','trend'].concat(big?['dept']:[]).concat(['pareto','map']),slots=big?['a','b','c','d']:['a','b','c'],LK='eservice.dash.'+ME.id,layout={a:'status',b:'perf',c:'trend',d:'dept'};
  try{var sv=JSON.parse(localStorage.getItem(LK)||'null');if(sv){var seen={},ok=true;slots.forEach(function(x){if(avail.indexOf(sv[x])<0||seen[sv[x]])ok=false;seen[sv[x]]=1});if(ok)slots.forEach(function(x){layout[x]=sv[x]})}}catch(e){}
  if(!big&&avail.indexOf(layout.c)<0)layout.c='trend';
  var WB={
    status:function(){return'<div class="donutw">'+donut(items,total)+'<ul class="dlg">'+(items.map(function(it){return'<li data-st="'+esc(it.k||'')+'"><i style="background:'+it.c+'"></i>'+esc(it.l)+'<b>'+it.n+'</b></li>'}).join('')||'<li class="mut">ยังไม่มีข้อมูล</li>')+'</ul></div>'},
    perf:function(){return'<div class="gauges">'+ring(k.closedRate,'อัตราปิดงาน','#16A34A')+(SLAOFF()?'':ring(k.slaRate,'ตรงตาม SLA','#3B82F6'))+'</div><p class="mut" style="font-size:12.5px;text-align:center;margin:8px 0 0">ค้างอยู่ '+k.open+' เรื่อง · ปฏิเสธ/ยกเลิก '+(k.rejected+k.cancelled)+' เรื่อง</p>'},
    trend:function(){return'<p class="mut" style="margin:0;font-size:12.5px"><span style="color:var(--g2)">■</span> รับเรื่อง <span style="color:#3984C6">■</span> ปิดงาน</p>'+bars(r.monthly)},
    dept:function(){return'<p class="mut" style="margin:0;font-size:12.5px"><span style="color:#16A34A">■</span> ปิด <span style="color:#3B82F6">■</span> ค้าง <span style="color:#DC2626">■</span> เกิน SLA</p>'+(dep||'<p class="mut">ยังไม่มีข้อมูล</p>')},
    pareto:function(){return'<p class="mut" style="margin:0;font-size:12.5px"><span style="color:#3984C6">■</span> จำนวนเรื่อง <span style="color:#DC2626">●</span> สะสม % (เส้นประ 80%)</p>'+pareto(r.byCategory)},
    map:function(){return'<div id="bmap" class="bmap"></div><p class="mut" style="font-size:12.5px;margin:6px 0 0">วงกลมใหญ่ = แจ้งเรื่องมาก (รวมเป็นพื้นที่ละประมาณ 500 ม.)'+(r.noLoc?' · ไม่มีพิกัด '+r.noLoc+' เรื่อง':'')+'</p>'}
  };
  function W(sl){var w=layout[sl];return'<div class="card"><div class="wh"><h3>'+WN[w]+'</h3><select class="wsel" data-slot="'+sl+'" title="เปลี่ยนกราฟในช่องนี้">'+avail.map(function(x){return'<option value="'+x+'"'+(x===w?' selected':'')+'>'+WN[x]+'</option>'}).join('')+'</select></div>'+WB[w]()+'</div>'}
  document.getElementById('main').innerHTML=
  '<div class="hero"><div class="hl">'+(BRAND.logo?'<img alt="" src="'+BRAND.logo+'">':DLOGO)+'</div><div><h2>'+esc(BRAND.orgName||'eService')+'</h2><p>'+esc(BRAND.orgSub||'ระบบบริการประชาชนออนไลน์')+'</p></div></div>'+
  '<div class="chips" id="chips">'+[['all','ทั้งหมด'],['7','7 วัน'],['30','30 วัน'],['y','ปีนี้']].map(function(c){return'<button data-p="'+c[0]+'" class="'+(preset===c[0]?'on':'')+'">'+c[1]+'</button>'}).join('')+'<button data-p="c" class="'+(preset==='c'?'on':'')+'">กำหนดเอง</button></div>'+
  '<form class="filters card" id="dform" '+(preset==='c'||df.department||df.service?'':'hidden')+'><div><label>ตั้งแต่วันที่</label><input type="date" name="from" value="'+df.from+'"></div><div><label>ถึงวันที่</label><input type="date" name="to" value="'+df.to+'"></div>'+(big?'<div><label>กอง/หน่วยงาน</label><select name="department">'+deptOpts(df.department,'ทั้งหมด')+'</select></div>':'')+'<div><label>ประเภทบริการ</label><select name="service">'+opts(Object.entries(SVC).filter(function(x){return x[0]!=='default'}),df.service,'ทั้งหมด')+'</select></div><div class="row wide"><button class="btn">กรองข้อมูล</button><button type="button" class="btn sec" id="dreset">ล้างตัวกรอง</button></div></form>'+
  '<div class="kc">'+kc(k.total,'คำร้องทั้งหมด','📥','#E0F2FE','all')+kc(k.completed,'ปิดงานแล้ว','✅','#DCFCE7','closed')+kc(k.inProgress,'กำลังดำเนินการ','🛠','#DBEAFE','progress')+kc(k.waitingApproval,'รอตรวจสอบ/อนุมัติ','📝','#FFEDD5','approval')+(SLAOFF()?'':kc(k.overdue,'เกินกำหนด SLA','⏰','#FEE2E2','overdue'))+kc(k.unassigned,'ยังไม่มอบหมาย','👤','#FEF3C7','unassigned')+(SLAOFF()?'':kc(k.near,'ใกล้ครบกำหนด','⚠️','#FEF9C3','near'))+kc(k.avgHours,'เวลาเฉลี่ย (ชม.)','⏱','#F1F5F9')+'</div>'+
  '<div class="panel">'+W('a')+W('b')+'</div><div class="panel">'+W('c')+(big?W('d'):'')+'</div>'+
  '<div class="card" id="urgCard" style="margin-top:12px"><h3>งานเร่งด่วนที่ต้องสั่งการ</h3>'+(r.urgent.map(function(u){return'<button class="tk '+u.state+'" data-id="'+esc(u.ticketId)+'"><div class="r1"><b class="id">'+esc(u.ticketId)+'</b><span class="pill st">'+esc(u.status)+'</span>'+(u.state==='overdue'?'<span class="pill overdue">เกินกำหนด</span>':'')+(u.priority==='ด่วน'?'<span class="pill urgent">ด่วน</span>':'')+'<span class="mut sp" style="text-align:right;font-size:12.5px">กำหนด '+fmt(u.due)+'</span></div><h4>'+esc(u.subject)+'</h4><p>'+esc(u.department)+'</p></button>'}).join('')||'<p class="mut">ไม่มีงานเร่งด่วน 🎉</p>')+'</div>'+
  '<p class="note">อัตราปิดงาน = ปิดงาน ÷ (ทั้งหมด − ยกเลิก); ตรง SLA = ปิดทันกำหนด ÷ ปิดทั้งหมด; เกินกำหนด = งานที่ยังไม่ปิดและเลยเวลา SLA (ไม่นับช่วงรอเอกสาร) · คลิกการ์ด/แถบกองเพื่อดูรายการต้นทาง</p>';
  var main=document.getElementById('main');
  document.getElementById('chips').onclick=function(e){var b=e.target.closest('button');if(!b)return;var p=b.dataset.p;
    if(p==='c'){document.getElementById('dform').hidden=false;return}
    df.from=p==='all'?'':p==='7'?d7:p==='30'?d30:y0;df.to=p==='all'?'':today;go('dash')};
  document.getElementById('dform').onsubmit=function(e){e.preventDefault();df=Object.fromEntries(new FormData(e.target));go('dash')};
  document.getElementById('dreset').onclick=function(){df={from:'',to:'',department:'',service:''};go('dash')};
  main.querySelectorAll('[data-grp]').forEach(function(b){b.onclick=function(){go('tickets',{group:b.dataset.grp==='all'?'':b.dataset.grp,department:df.department,service:df.service,from:df.from,to:df.to,mine:ME.role==='STAFF'})}});
  main.querySelectorAll('[data-dept]').forEach(function(b){b.onclick=function(){go('tickets',{department:b.dataset.dept,from:df.from,to:df.to,service:df.service})}});
  main.querySelectorAll('[data-st]').forEach(function(b){if(!b.dataset.st)return;b.onclick=function(){go('tickets',{status:b.dataset.st,department:df.department,service:df.service,from:df.from,to:df.to,mine:ME.role==='STAFF'})}});
  main.querySelectorAll('[data-cat]').forEach(function(b){b.onclick=function(){go('tickets',{category:b.dataset.cat,department:df.department,service:df.service,from:df.from,to:df.to,mine:ME.role==='STAFF'})}});
  main.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){var p=b.dataset.m.split('-'),y=+p[0],mo=+p[1],last=new Date(y,mo,0).getDate(),z=function(n){return(n<10?'0':'')+n};go('tickets',{from:y+'-'+z(mo)+'-01',to:y+'-'+z(mo)+'-'+z(last),department:df.department,service:df.service,mine:ME.role==='STAFF'})}});
  main.querySelectorAll('.tk[data-id]').forEach(function(b){b.onclick=function(){openTicket(b.dataset.id)}});
  main.querySelectorAll('.wsel').forEach(function(sel){sel.onchange=function(){var sl=sel.dataset.slot,v=sel.value,old=layout[sl];slots.forEach(function(x){if(x!==sl&&layout[x]===v)layout[x]=old});layout[sl]=v;try{localStorage.setItem(LK,JSON.stringify(layout))}catch(e){}go('dash')}});
  if(slots.some(function(x){return layout[x]==='map'}))initBMap(r.points||[],function(p){go('tickets',{cell:p.k,department:df.department,service:df.service,from:df.from,to:df.to,mine:ME.role==='STAFF'})});
  fitFs();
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
  main.innerHTML='<h2>ตั้งค่า</h2><div class="card"><label>ชื่อหน่วยงาน</label><input id="bn" maxlength="80" placeholder="เช่น เทศบาลตำบล…" value="'+esc(f.orgName)+'"><label style="margin-top:8px">ข้อความรอง (จังหวัด/สโลแกน)</label><input id="bs" maxlength="120" value="'+esc(f.orgSub)+'">'+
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
  document.getElementById('brev').onclick=function(){showBrand()};
  document.getElementById('bsave').onclick=async function(e){var b=e.target;busy(b,true);try{var r=await call('boSaveBranding',{orgName:f.orgName,orgSub:f.orgSub,primary:f.primary,accent:f.accent,logo:f.logo});applyBrand(r.brand);toast('บันทึกแล้ว');showBrand()}catch(x){toast(x.message)}busy(b,false)};
  pv();
}

/* ---- ผลงาน / ความพึงพอใจ ---- */
var pf={from:'',to:'',department:''};
/* ---- staff faces (3.4-e): real photo link if set, otherwise a generated cartoon avatar ---- */
function avHash(t){var h=2166136261;t=String(t||'');for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function avSvg(id,size){var h=avHash(id),pick=function(a,k){return a[(h>>>(k*3))%a.length]};
  var skin=pick(['#F5D0B0','#EBB78C','#D9A070','#C48A5E','#F8DDC4'],0),hair=pick(['#2B1B12','#3E2A1C','#1B1B1F','#5A3A22','#6B6B70','#8A4B2A'],1),bg=pick(['#DCEBFF','#E3F4E6','#FFF0D6','#F6E1F0','#E0F2F1','#FDE4E1'],2),shirt=pick(['#176B43','#1E3A8A','#6D28D9','#B45309','#0F766E','#9D174D'],3),style=(h>>>12)%4,mouth=(h>>>14)%3;
  var hairBack=style===1?'<path d="M26 52c-2-26 10-34 24-34s26 8 24 34c0 8-3 14-6 17V50H32v19c-3-3-6-9-6-17z" fill="'+hair+'"/>':'';
  var hairTop=style===0?'<path d="M28 44c0-14 9-22 22-22s22 8 22 22c-6-8-14-11-22-11s-16 3-22 11z" fill="'+hair+'"/>':style===1?'<path d="M28 46c2-14 10-22 22-22s20 8 22 22c-8-5-14-10-22-10s-14 5-22 10z" fill="'+hair+'"/>':style===2?'<path d="M30 42c1-12 9-18 20-18s19 6 20 18c-6-4-12-6-20-6s-14 2-20 6z" fill="'+hair+'"/><circle cx="50" cy="20" r="8" fill="'+hair+'"/>':'<path d="M30 40c2-11 10-16 20-16s18 5 20 16c-5-3-12-3-20-3s-15 0-20 3z" fill="'+hair+'"/>';
  var m=mouth===0?'<path d="M42 66q8 7 16 0" stroke="#7a3b2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>':mouth===1?'<path d="M43 66q7 5 14 0" stroke="#7a3b2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>':'<path d="M41 65q9 10 18 0z" fill="#fff" stroke="#7a3b2e" stroke-width="2"/>';
  return'<svg viewBox="0 0 100 100" width="'+size+'" height="'+size+'" style="display:block"><rect width="100" height="100" fill="'+bg+'"/>'+hairBack+'<path d="M14 100c2-18 16-26 36-26s34 8 36 26z" fill="'+shirt+'"/><rect x="44" y="64" width="12" height="14" rx="5" fill="'+skin+'"/><ellipse cx="50" cy="50" rx="21" ry="24" fill="'+skin+'"/>'+hairTop+'<circle cx="42" cy="52" r="2.6" fill="#2b1b12"/><circle cx="58" cy="52" r="2.6" fill="#2b1b12"/>'+m+'<circle cx="37" cy="60" r="3.4" fill="#f4a8a0" opacity=".45"/><circle cx="63" cy="60" r="3.4" fill="#f4a8a0" opacity=".45"/></svg>'}
function avatar(p,size,ring){var inner=p.photo?'<img src="'+esc(p.photo)+'" alt="" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.outerHTML=window.__avSvg(\''+esc(p.id)+'\','+size+')">':avSvg(p.id,size);
  return'<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;overflow:hidden;flex:none;'+(ring?'box-shadow:0 0 0 4px '+ring+',0 6px 16px rgba(0,0,0,.18)':'box-shadow:0 0 0 1px #d6dfd8')+'">'+inner+'</div>'}
window.__avSvg=function(id,size){return avSvg(id,size)};
function podium(list){
  var top=list.filter(function(p){return !p.lowData||p.total>0}).slice(0,3);if(top.length<2)return'';
  var cfg=[{sz:132,ring:'#F59E0B',medal:'🥇',lab:'อันดับ 1',pad:0},{sz:100,ring:'#94A3B8',medal:'🥈',lab:'อันดับ 2',pad:26},{sz:100,ring:'#C2763A',medal:'🥉',lab:'อันดับ 3',pad:26}];
  var order=top.length>=3?[1,0,2]:[1,0];
  return'<div class="card" style="margin-top:12px"><h3>🏆 เจ้าหน้าที่ยอดเยี่ยม Top '+top.length+'</h3><div style="display:flex;justify-content:center;align-items:flex-start;gap:clamp(8px,3vw,36px);flex-wrap:wrap">'+order.map(function(i){var p=top[i],c=cfg[i];if(!p)return'';
    return'<div style="text-align:center;width:'+(c.sz+60)+'px;padding-top:'+c.pad+'px"><div style="position:relative;display:inline-block">'+avatar(p,c.sz,c.ring)+'<span style="position:absolute;right:-6px;bottom:-4px;font-size:'+(i===0?34:26)+'px;line-height:1">'+c.medal+'</span></div>'
    +'<div style="font-weight:800;font-size:'+(i===0?18:15.5)+'px;margin-top:10px">'+esc(p.name)+'</div><div class="mut" style="font-size:12.5px">'+esc(p.department)+'</div>'
    +'<div style="font-size:'+(i===0?20:17)+'px;margin-top:2px">'+((window.__perfShow||{}).survey===false?'':p.avgScore==null?'<span class="mut" style="font-size:12.5px">ยังไม่มีผู้ประเมิน</span>':stars(p.avgScore))+'</div>'
    +'<div style="margin-top:6px;font-size:13.5px;font-style:italic;color:#4b5d52;min-height:20px">'+(p.slogan?'“'+esc(p.slogan)+'”':'')+'</div>'
    +'<span style="display:inline-block;margin-top:6px;padding:2px 12px;border-radius:99px;color:#fff;font-weight:700;background:'+scoreCls(p.score)+'">'+p.score+' คะแนน</span></div>'}).join('')+'</div></div>'}
function scoreCls(n){return n>=80?'#16A34A':n>=60?'#F59E0B':'#DC2626'}
function stars(n){if(n==null)return'-';var f=Math.round(n);return'<span style="color:#F59E0B">'+'★'.repeat(f)+'</span><span style="color:#d6dfd8">'+'★'.repeat(5-f)+'</span> '+n}
async function vPerf(){
  var r=await call('boPerf',pf),sh=r.show||{sla:true,survey:true,kpi:false};window.__perfShow=sh;var sa=r.satisfaction,big=ME.role==='ADMIN'||ME.role==='EXEC',max=Math.max(1,Math.max.apply(null,sa.dist));
  var dist=sa.dist.map(function(n,i){return'<div style="display:flex;align-items:center;gap:8px;margin:5px 0;font-size:13.5px"><span style="width:54px">'+(i+1)+' ดาว</span><div style="flex:1;height:12px;background:#eef3ef;border-radius:99px;overflow:hidden"><i style="display:block;height:100%;width:'+n/max*100+'%;background:#F59E0B"></i></div><b style="width:30px;text-align:right">'+n+'</b></div>'}).reverse().join('');
  var rows=r.staff.map(function(p,i){return'<tr><td>'+(i+1)+'</td><td><div style="display:flex;align-items:center;gap:10px">'+avatar(p,36)+'<div><b>'+esc(p.name)+'</b><div class="mut" style="font-size:12px">'+esc(p.department)+(p.lowData?' · ข้อมูลน้อย':'')+'</div>'+(p.slogan?'<div style="font-size:12px;font-style:italic;color:#4b5d52">“'+esc(p.slogan)+'”</div>':'')+'</div></div></td><td class="right">'+p.total+'</td><td class="right">'+p.completed+'</td><td class="right">'+p.open+'</td>'+(sh.sla?'<td class="right '+(p.overdue?'err':'')+'">'+p.overdue+'</td><td class="right">'+(p.slaRate==null?'-':p.slaRate+'%')+(sh.kpi&&p.kpiTarget!=null?' <small class="mut">/ เป้า '+p.kpiTarget+'%</small>'+(p.slaRate!=null?(p.slaRate>=p.kpiTarget?' ✅':' ❌'):''):'')+'</td>':'')+'<td class="right">'+p.avgHours+'</td>'+(sh.survey?'<td class="right">'+(p.avgScore==null?'-':p.avgScore+' ('+p.ratings+')')+'</td>':'')+'<td class="right"><b style="display:inline-block;min-width:42px;padding:3px 8px;border-radius:99px;color:#fff;background:'+scoreCls(p.score)+'">'+p.score+'</b></td></tr>'}).join('')||'<tr><td colspan="10" class="mut">ยังไม่มีงานที่มอบหมายให้เจ้าหน้าที่ในช่วงนี้</td></tr>';
  document.getElementById('main').innerHTML='<h2>⭐ ผลงาน/ความพึงพอใจ <small class="mut" style="font-size:13px">ขอบเขต: '+esc(r.scope)+'</small></h2>'+
  '<form class="filters card" id="pform"><div><label>ตั้งแต่วันที่</label><input type="date" name="from" value="'+pf.from+'"></div><div><label>ถึงวันที่</label><input type="date" name="to" value="'+pf.to+'"></div>'+(big?'<div><label>กอง/หน่วยงาน</label><select name="department">'+deptOpts(pf.department,'ทั้งหมด')+'</select></div>':'')+'<div class="row wide"><button class="btn">กรอง</button><button type="button" class="btn sec" id="preset">ล้าง</button></div></form>'+
  (!sh.survey?'':'<div class="panel"><div class="card"><h3>ความพึงพอใจของประชาชน</h3><div style="text-align:center;margin-bottom:6px"><b style="font-size:34px">'+(sa.avg==null?'-':sa.avg)+'</b><span class="mut"> / 5</span><div style="font-size:20px">'+stars(sa.avg)+'</div><div class="mut" style="font-size:12.5px">ตอบแล้ว '+sa.count+' จากงานที่เสร็จ '+sa.completed+' เรื่อง ('+sa.rate+'%)</div></div>'+dist+'</div>'+
  (big?'<div class="card"><h3>คะแนนเฉลี่ยรายกอง</h3>'+(r.byDept.map(function(d){return'<div style="display:flex;gap:8px;margin:8px 0;font-size:13.5px"><span>'+esc(d.department)+'</span><span style="margin-left:auto">'+(d.avg==null?'<span class="mut">ยังไม่มีผู้ประเมิน</span>':stars(d.avg)+' <span class="mut">('+d.count+')</span>')+'</span></div>'}).join('')||'<p class="mut">ยังไม่มีข้อมูล</p>')+'</div>':'')+'</div>')+
  (ME.role==='STAFF'?'':podium(r.staff))+
  '<div class="card" id="perfTbl" style="margin-top:12px"><h3>คะแนนผลงานเจ้าหน้าที่</h3><div class="row" style="margin:4px 0 8px"><button class="btn sm sec" id="myProf" type="button">✏️ แก้รูป/สโลแกนของฉัน</button></div><div class="tw"><table><tr><th>#</th><th>เจ้าหน้าที่</th><th class="right">รับงาน</th><th class="right">เสร็จ</th><th class="right">ค้าง</th>'+(sh.sla?'<th class="right">เกิน SLA</th><th class="right">ตรง SLA'+(sh.kpi?' / เป้า KPI':'')+'</th>':'')+'<th class="right">เวลาเฉลี่ย (ชม.)</th>'+(sh.survey?'<th class="right">ความพึงพอใจ</th>':'')+'<th class="right">คะแนน</th></tr>'+rows+'</table></div></div>'+
  '<p class="note">คะแนนรวม 0–100 = ถ่วงน้ำหนัก: ปิดงานได้ 30% · ตรง SLA 30% · ความพึงพอใจ 25% · ไม่มีงานเกินกำหนด 15% (ส่วนที่ยังไม่มีข้อมูลจะถูกตัดออกแล้วคิดสัดส่วนใหม่) ใช้เป็นข้อมูลประกอบการพิจารณา ไม่ควรใช้ตัดสินเพียงลำพัง โดยเฉพาะผู้ที่มีข้อมูลน้อย</p>';
  document.getElementById('pform').onsubmit=function(e){e.preventDefault();pf=Object.fromEntries(new FormData(e.target));vPerf().catch(function(x){toast(x.message)})};
  document.getElementById('preset').onclick=function(){pf={from:'',to:'',department:''};vPerf()};
  document.getElementById('myProf').onclick=profDlg;
  fitFs();setTimeout(fitFs,700);
}

/* ---- รายงาน ---- */
var rf={from:'',to:'',department:'',service:'',status:''},RROWS=null,RMETA=null;
var RCOLS=[['ticketId','เลขที่'],['createdAt','วันที่รับ'],['service','ประเภท'],['subject','เรื่อง'],['department','กอง'],['assignedTo','ผู้รับผิดชอบ'],['status','สถานะ'],['sla','SLA'],['due','กำหนดเสร็จ'],['closedAt','วันที่ปิด'],['score','คะแนนประเมิน']];
function rv(x,k){var v=x[k];if(k==='service')return SVC[v]||v||'';if(k==='sla')return SLAT[v]||v||'';return v==null?'':v}
function csvCell(v){v=String(v);if(/^[=+\-@]/.test(v))v="'"+v;return'"'+v.replace(/"/g,'""')+'"'}
function dlCsv(){
  var lines=[RCOLS.map(function(c){return csvCell(c[1])}).join(',')].concat(RROWS.map(function(x){return RCOLS.map(function(c){return csvCell(rv(x,c[0]))}).join(',')}));
  var blob=new Blob(['﻿'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='eService-report-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000);
}
async function vReport(){
  var big=ME.role==='ADMIN'||ME.role==='EXEC';
  document.getElementById('main').innerHTML='<h2>📄 รายงาน</h2><form class="filters card" id="rform"><div><label>ตั้งแต่วันที่</label><input type="date" name="from" value="'+rf.from+'"></div><div><label>ถึงวันที่</label><input type="date" name="to" value="'+rf.to+'"></div>'+(big?'<div><label>กอง/หน่วยงาน</label><select name="department">'+deptOpts(rf.department,'ทั้งหมด')+'</select></div>':'')+'<div><label>ประเภทบริการ</label><select name="service">'+opts(Object.entries(SVC).filter(function(x){return x[0]!=='default'}),rf.service,'ทั้งหมด')+'</select></div><div><label>สถานะ</label><select name="status">'+opts(Object.entries(CFG.statuses),rf.status,'ทั้งหมด')+'</select></div><div class="row wide"><button class="btn">สร้างรายงาน</button></div></form><div id="rout"><p class="mut">เลือกเงื่อนไขแล้วกด "สร้างรายงาน"</p></div>';
  document.getElementById('rform').onsubmit=async function(e){e.preventDefault();rf=Object.fromEntries(new FormData(e.target));var o=document.getElementById('rout');o.innerHTML='<div class="center"><div class="spin"></div></div>';
    try{var r=await call('boReport',rf);RROWS=r.rows;RMETA=r;showReport()}catch(x){o.innerHTML='<div class="card err">'+esc(x.message)+'</div>'}};
  if(RROWS)showReport();
}
function showReport(){
  var o=document.getElementById('rout'),r=RMETA,rows=RROWS,done=rows.filter(function(x){return/เสร็จ/.test(x.status)}).length,late=rows.filter(function(x){return x.sla==='overdue'||x.sla==='late'}).length,sc=rows.filter(function(x){return x.score}),avg=sc.length?(sc.reduce(function(a,x){return a+Number(x.score)},0)/sc.length).toFixed(1):'-';
  o.innerHTML='<div class="card" id="rprint"><div class="rhead"><h3 style="margin:0">รายงานคำร้อง — '+esc(BRAND.orgName||'eService')+'</h3><div class="mut" style="font-size:13px">ขอบเขต: '+esc(r.scope)+' · ช่วงวันที่: '+esc(rf.from||'เริ่มต้น')+' ถึง '+esc(rf.to||'ปัจจุบัน')+' · สร้างเมื่อ '+esc(r.generatedAt)+'</div></div>'+
  '<p style="margin:10px 0"><b>'+rows.length+'</b> เรื่อง · เสร็จสิ้น <b>'+done+'</b> · เกิน/ล่าช้า SLA <b>'+late+'</b> · คะแนนประเมินเฉลี่ย <b>'+avg+'</b>'+(r.truncated?' <span class="err">(แสดง 5,000 รายการแรก)</span>':'')+'</p>'+
  '<div class="row noprint" style="margin-bottom:10px"><button class="btn" id="rcsv">⬇ ดาวน์โหลด CSV (เปิดใน Excel ได้)</button><button class="btn sec" id="rpdf">🖨 พิมพ์ / บันทึก PDF</button></div>'+
  '<div class="tw"><table><tr>'+RCOLS.map(function(c){return'<th>'+c[1]+'</th>'}).join('')+'</tr>'+rows.map(function(x){return'<tr>'+RCOLS.map(function(c){return'<td>'+esc(rv(x,c[0]))+'</td>'}).join('')+'</tr>'}).join('')+(rows.length?'':'<tr><td colspan="'+RCOLS.length+'" class="mut">ไม่พบข้อมูล</td></tr>')+'</table></div></div>';
  document.getElementById('rcsv').onclick=dlCsv;document.getElementById('rpdf').onclick=function(){window.print()};
}
})();

/* ---- 3.11-au: เมนูที่แพ็กเกจไม่รองรับ แสดงมงกุฏ กดแล้วขึ้น popup ---- */
(function(){
  var MAPN={perf:'perf',report:'report',audit:'audit',deleg:'approve'},MAPT={kpi:'kpi',esc:'escalation',exec:'execsum',brand:'branding',msgs:'msgs'};
  window.__isLocked=function(kind,k){var F=window.__features||{},f=(kind==='nav'?MAPN:MAPT)[k];return !!f&&F[f]===false};
  var st=document.createElement('style');st.textContent='nav#nav button.lk,#tabs button.lk{opacity:.62}#tabs button.lk{border-style:dashed}.crown{font-size:.95em}';document.head.appendChild(st);
  var REQN={perf:'Premium',report:'Premium',audit:'Enterprise',deleg:'Standard'},REQT={kpi:'Premium',esc:'Premium',exec:'Premium',brand:'Standard',msgs:'Standard'};
  function popup(btn){var d=document.getElementById('dlg'),b=document.getElementById('dlgBody');if(!d||!b)return;
    var tab=!!(btn&&btn.closest('#tabs')),k=btn?(tab?btn.dataset.t:btn.dataset.v):'',need=(tab?REQT:REQN)[k]||'Enterprise',adm=window.ME&&window.ME.role==='ADMIN'||(typeof ME!=='undefined'&&ME&&ME.role==='ADMIN');
    b.innerHTML='<button class="x" type="button" id="lkX">×</button><div style="text-align:center;padding:8px 4px"><div style="font-size:46px">👑</div><h3>สำหรับแพ็กเกจ '+need+' ขึ้นไป</h3><p class="mut">เมนูนี้ยังไม่เปิดให้ใช้งานในแพ็กเกจปัจจุบันขององค์กร '+(adm?'กดอัปเกรดเพื่อส่งคำขอ แนบสลิป แล้วรอผู้ดูแลแพลตฟอร์มอนุมัติ':'กรุณาแจ้งผู้ดูแล (ADMIN) ขององค์กรเพื่ออัปเกรดแพ็กเกจ')+'</p><div class="row" style="justify-content:center;margin-top:14px">'+(adm?'<button class="btn" type="button" id="lkU">📦 อัปเกรดแพ็กเกจ</button>':'')+'<button class="btn sec" type="button" id="lkC">ติดต่อ Admin</button><button class="btn sec" type="button" id="lkN">ปิด</button></div></div>';
    try{d.showModal()}catch(e){d.setAttribute('open','')}
    function close(){try{d.close()}catch(e){d.removeAttribute('open')}}
    document.getElementById('lkX').onclick=close;document.getElementById('lkN').onclick=close;
    var u=document.getElementById('lkU');if(u)u.onclick=function(){close();go('upgrade')};
    document.getElementById('lkC').onclick=function(){close();var c=document.querySelector('#nav .navc');if(c)c.click()}}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#nav button.lk,#tabs button.lk');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();popup(b)},true);
})();

/* ---- 3.11-ax: รีเซ็ต 2FA (Google Authenticator) ของผู้ใช้ โดย ADMIN ---- */
(function(){
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-mfa]');if(!b)return;
    if(!confirm('รีเซ็ต 2FA ของผู้ใช้นี้? เขาจะต้องสแกน QR ตั้งค่าใหม่ตอนล็อกอินครั้งถัดไป'))return;
    b.disabled=true;window.call('boMfaReset',{id:b.dataset.mfa}).then(function(){try{toast('รีเซ็ต 2FA แล้ว')}catch(x){}try{go('users')}catch(x){}}).catch(function(x){b.disabled=false;try{toast(x.message)}catch(y){alert(x.message)}})});
})();

/* ---- 3.11-ay: สมัคร/ต่ออายุแพ็กเกจ (ADMIN องค์กร) + อนุมัติ (Super Admin) ---- */
(function(){
  function fmt(x){try{return new Date(x).toLocaleString('th-TH',{dateStyle:'medium',timeStyle:'short'})}catch(e){return x||''}}
  function shrink(file,max){return new Promise(function(res,rej){var img=new Image,u=URL.createObjectURL(file);img.onload=function(){var s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);var q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>1250000&&q>.3){q-=.1;d=c.toDataURL('image/jpeg',q)}res(d)};img.onerror=function(){rej(new Error('อ่านรูปสลิปไม่ได้ กรุณาใช้ไฟล์ภาพ JPG/PNG'))};img.src=u})}
  var ST={PENDING:'⏳ รอตรวจสอบ',APPROVED:'✅ อนุมัติแล้ว',REJECTED:'❌ ไม่อนุมัติ'};
  window.vUpgrade=function(){
    var main=document.getElementById('main');
    return window.call('boUpgradeInfo',{}).then(function(r){
      var cur=r.lapsedFrom?'<span style="color:#b45309">⚠️ แพ็กเกจ '+esc(r.lapsedFrom)+' หมดอายุแล้ว ระบบกลับเป็น Basic (ข้อมูลเดิมยังอยู่ ต่ออายุแล้วกลับมาดูได้ทันที)</span>'
        :r.expiresAt?((r.packageId==='basic'?'ช่วงทดลองใช้ ':'')+'สิ้นสุดวันที่ '+esc(r.expiresAt)+(r.daysLeft!=null?' (อีก '+r.daysLeft+' วัน)':'')):'ไม่กำหนดวันหมดอายุ';
      var hd=document.querySelector('header,.top,.topbar,#top'),uc=hd?getComputedStyle(hd).backgroundColor:'';if(!uc||/rgba\(0, 0, 0, 0\)|transparent/.test(uc))uc='#176B43';
      var SEL=['standard','premium','enterprise'],rc=function(c){return c.id==='premium'?' rec':''};
      var th=r.cols.map(function(c){return'<th class="upc'+rc(c)+'">'+(c.id==='enterprise'?'👑 ':'')+esc(c.name)+(c.id==='premium'?'<span class="upb">แนะนำ</span>':'')+(c.id===r.packageId?'<span class="upb cur">ปัจจุบัน</span>':'')+'</th>'}).join('');
      var pr='<tr><td class="upl"><b>ราคา (ใช้ได้ 1 ปี)</b></td>'+r.cols.map(function(c){return'<td class="upc'+rc(c)+'"><b>'+(c.id==='basic'?'ทดลอง 30 วัน':(c.price?esc(c.price):'ติดต่อขอใบเสนอราคา'))+'</b></td>'}).join('')+'</tr>';
      var body=r.rows.map(function(x){return'<tr><td class="upl">'+esc(x.label)+'</td>'+x.has.map(function(h,i){return'<td class="upc'+rc(r.cols[i])+'">'+(h?'<b style="color:var(--uc)">✓</b>':'<span class="mut">–</span>')+'</td>'}).join('')+'</tr>'}).join('');
      var pick='<tr><td class="upl"><b>เลือกแพ็กเกจ</b></td>'+r.cols.map(function(c){return SEL.indexOf(c.id)<0?'<td class="upc"></td>':'<td class="upc'+rc(c)+'"><label style="cursor:pointer"><input type="radio" name="upk" value="'+c.id+'"'+(c.id==='premium'?' checked':'')+' style="width:auto"> เลือก</label></td>'}).join('')+'</tr>';
      var fld=function(id,label,val,type){var has=!!val;return'<div class="upf"><span class="mut" style="font-size:13px">'+label+'</span><div class="row" style="gap:8px"><b class="upv"'+(has?'':' style="display:none"')+'>'+esc(val)+'</b><input id="'+id+'" type="'+(type||'text')+'" value="'+esc(val)+'" maxlength="120"'+(has?' style="display:none"':'')+'><button type="button" class="btn sm sec upe"'+(has?'':' style="display:none"')+'>✏️ แก้ไข</button></div></div>'};
      var hist=r.requests.length?'<div class="card"><h3 style="margin:0 0 6px">คำขอล่าสุด</h3>'+r.requests.map(function(q){return'<p style="margin:4px 0">'+esc(fmt(q.createdAt))+' · '+esc(q.packageName)+' · '+(ST[q.status]||esc(q.status))+(q.newExpiresAt?' · ถึง '+esc(q.newExpiresAt):'')+(q.note?' · '+esc(q.note):'')+'</p>'}).join('')+'</div>':'';
      main.innerHTML='<style>.upw{overflow-x:auto}.upt{width:100%;border-collapse:collapse;min-width:560px;background:#fff}.upt td,.upt th{padding:9px 10px;border-bottom:1px solid #e5e7eb;text-align:center;font-size:14px}.upt .upl{text-align:left}.upt .rec{border-left:3px solid var(--uc);border-right:3px solid var(--uc)}.upt th.rec{border-top:3px solid var(--uc)}.upt tr:last-child td.rec{border-bottom:3px solid var(--uc)}.upb{display:block;font-size:11px;font-weight:600;color:#fff;background:var(--uc);border-radius:99px;padding:1px 8px;margin:3px auto 0;width:fit-content}.upb.cur{background:#6b7280}.upf{margin:8px 0}</style>'
        +'<h2>📦 แพ็กเกจ</h2><div class="card"><h3 style="margin:0 0 6px">แพ็กเกจปัจจุบัน: '+esc(r.packageName)+'</h3><p class="mut" style="margin:0">'+cur+'</p></div>'
        +(r.pending?'<div class="card" style="border-left:4px solid #e08a00">มีคำขอที่รอตรวจสอบอยู่ ระบบจะแจ้งผลทางอีเมลเมื่อผู้ดูแลแพลตฟอร์มอนุมัติ</div>':'')
        +'<form id="upF"><div class="card" style="--uc:'+uc+'"><h3 style="margin:0 0 8px">เปรียบเทียบแพ็กเกจ — สมัคร / ต่ออายุ (ใช้งานได้ 1 ปี)</h3><div class="upw"><table class="upt"><thead><tr><th class="upl">ฟีเจอร์</th>'+th+'</tr></thead><tbody>'+pr+body+pick+'</tbody></table></div></div>'
        +'<div class="card" style="background:#F4F8FF"><b>ชำระเงินผ่านพร้อมเพย์</b><div style="font-size:22px;margin:6px 0">081-418-4455 <button type="button" class="btn sm sec" id="upCp">คัดลอกเลข</button></div><span class="mut" style="font-size:13px">โอนตามราคาแพ็กเกจที่เลือก แล้วแนบสลิปด้านล่าง</span></div>'
        +'<div class="card"><h3 style="margin:0 0 6px">ข้อมูลผู้ขอ</h3>'+'<div class="upf"><span class="mut" style="font-size:13px">ชื่อองค์กร</span><div><b>'+esc(r.orgName)+'</b></div><input id="upOrg" type="hidden" value="'+esc(r.orgName)+'"></div>'+fld('upMail','อีเมลติดต่อ',r.email,'email')+fld('upTel','เบอร์โทรติดต่อ',r.phone,'tel')
        +'<label>หลักฐานการชำระเงิน (รูปสลิป)<input id="upSlip" type="file" accept="image/*"></label><img id="upPrev" style="display:none;max-width:220px;border-radius:8px;margin:6px 0" alt="สลิป">'
        +'<div class="row" style="margin-top:10px"><button class="btn" type="submit" id="upGo"'+(r.pending?' disabled':'')+'>ส่งคำขอ</button></div></div></form>'+hist
        +'<p class="mut" style="font-size:13px">เมื่อผู้ดูแลแพลตฟอร์มอนุมัติ จะมีอีเมลแจ้งวันเริ่มและวันสิ้นสุด แล้วรีเฟรชหน้าเว็บเพื่อใช้เมนูใหม่ • ระบบเตือนต่ออายุทางอีเมลก่อนหมด 1 เดือน, 15, 7 และ 3 วัน • หากหมดอายุ ระบบกลับเป็น Basic ข้อมูลเดิมไม่หาย</p>';
      var $=function(id){return document.getElementById(id)};
      main.querySelectorAll('.upe').forEach(function(b){b.onclick=function(){var f=b.closest('.upf'),i=f.querySelector('input');f.querySelector('.upv').style.display='none';b.style.display='none';i.style.display='';i.focus()}});
      $('upCp').onclick=function(){try{navigator.clipboard.writeText('0814184455').then(function(){toast('คัดลอกแล้ว')})}catch(e){toast('0814184455')}};
      $('upSlip').onchange=function(){var f=this.files[0];if(!f)return;$('upPrev').src=URL.createObjectURL(f);$('upPrev').style.display='block'};
      $('upF').onsubmit=function(e){e.preventDefault();var f=$('upSlip').files[0],pkg=(document.querySelector('input[name=upk]:checked')||{}).value;
        if(!pkg){toast('กรุณาเลือกแพ็กเกจ');return}if(!f){toast('กรุณาแนบสลิปการชำระเงิน');return}
        var b=$('upGo');b.disabled=true;b.textContent='กำลังส่ง…';
        shrink(f,1200).then(function(d){return window.call('boUpgradeRequest',{packageId:pkg,orgName:$('upOrg').value,email:$('upMail').value,phone:$('upTel').value,slip:d})})
        .then(function(){toast('ส่งคำขอแล้ว รอผู้ดูแลแพลตฟอร์มตรวจสอบ');window.vUpgrade()})
        .catch(function(x){b.disabled=false;b.textContent='ส่งคำขอ';toast(x.message)})};
    })};
  window.pUpg=function(){
    window.call('paUpgrades',{}).then(function(r){
      var main=document.getElementById('main');if(!main)return;var o=document.getElementById('upgBox');if(o)o.remove();
      var pend=r.list.filter(function(x){return x.status==='PENDING'}),done=r.list.filter(function(x){return x.status!=='PENDING'}).slice(0,10);
      var box=document.createElement('div');box.id='upgBox';
      box.innerHTML='<div class="card" style="border-left:4px solid #2563EB"><div class="row"><h3 style="margin:0">📦 คำขอสมัคร/ต่ออายุแพ็กเกจ'+(pend.length?' <span class="pill overdue">รออนุมัติ '+pend.length+'</span>':'')+'</h3><span class="sp"></span><button class="btn sm sec" data-ua="sweep" type="button">🔔 ตรวจวันหมดอายุ/ส่งเตือนตอนนี้</button></div>'
        +(pend.length?pend.map(function(q){return'<div class="card" data-uid="'+esc(q.id)+'" style="margin:8px 0"><b>'+esc(q.orgName||q.tenantId)+'</b> <span class="mut">('+esc(q.tenantId)+')</span><p style="margin:4px 0">ขอ <b>'+esc(q.packageName)+'</b> 1 ปี · '+(q.price?esc(q.price):'ยังไม่กำหนดราคา')+' · ปัจจุบัน '+esc(q.curPackage)+(q.curExpires?' (ถึง '+esc(q.curExpires)+')':'')+'</p><p class="mut" style="margin:4px 0">'+esc(q.email)+' · โทร '+esc(q.phone)+' · '+esc(fmt(q.createdAt))+'</p><div class="row"><button class="btn sm sec" data-ua="slip" type="button">ดูสลิป</button><button class="btn sm" data-ua="ok" type="button">✅ อนุมัติ</button><button class="btn sm danger" data-ua="no" type="button">❌ ไม่อนุมัติ</button></div><div class="slipbox"></div></div>'}).join(''):'<p class="mut">ไม่มีคำขอที่รออนุมัติ</p>')
        +(done.length?'<details style="margin-top:8px"><summary>ประวัติล่าสุด</summary>'+done.map(function(q){return'<p class="mut" style="margin:4px 0;font-size:13px">'+esc(fmt(q.createdAt))+' · '+esc(q.orgName||q.tenantId)+' · '+esc(q.packageName)+' · '+(ST[q.status]||esc(q.status))+(q.newExpiresAt?' ถึง '+esc(q.newExpiresAt):'')+'</p>'}).join('')+'</details>':'')+'</div>';
      var k=main.querySelector('.kpis');if(k)k.insertAdjacentElement('afterend',box);else main.appendChild(box);
      box.onclick=function(e){var b=e.target.closest('[data-ua]');if(!b)return;var a=b.dataset.ua,c=b.closest('[data-uid]'),id=c&&c.dataset.uid;
        if(a==='sweep'){b.disabled=true;window.call('paRenewalNow',{}).then(function(x){toast('ส่งเตือน '+x.reminded+' องค์กร · ถอยเป็น Basic '+x.lapsed+' องค์กร');go('platform')}).catch(function(x){b.disabled=false;toast(x.message)});return}
        if(a==='slip'){b.disabled=true;window.call('paUpgradeSlip',{id:id}).then(function(x){c.querySelector('.slipbox').innerHTML='<img src="'+x.dataUrl+'" style="max-width:100%;max-height:480px;margin-top:8px;border-radius:8px" alt="สลิป">';b.disabled=false}).catch(function(x){b.disabled=false;toast(x.message)});return}
        if(a==='ok'){if(!confirm('อนุมัติคำขอนี้? ระบบจะตั้งแพ็กเกจ 1 ปีและส่งอีเมลแจ้งลูกค้าทันที'))return;b.disabled=true;window.call('paUpgradeDecide',{id:id,approve:true}).then(function(x){toast('อนุมัติแล้ว สิ้นสุด '+x.newExpiresAt+' · ส่งอีเมล '+x.mailed+' ฉบับ');go('platform')}).catch(function(x){b.disabled=false;toast(x.message)});return}
        if(a==='no'){var why=prompt('เหตุผลที่ไม่อนุมัติ (ส่งให้ลูกค้าทางอีเมล)');if(why===null)return;b.disabled=true;window.call('paUpgradeDecide',{id:id,approve:false,note:why}).then(function(){toast('แจ้งไม่อนุมัติแล้ว');go('platform')}).catch(function(x){b.disabled=false;toast(x.message)})}};
    }).catch(function(){})};
  if(location.hash==='#upgrades'){var n=0,iv=setInterval(function(){if(window.__platform){clearInterval(iv);setTimeout(function(){try{go('platform')}catch(e){}},1500)}else if(++n>40)clearInterval(iv)},500)}
})();

/* 3.11-bf: Super Admin — ผู้ลงทะเบียนทั้งหมด */
(function(){
  var RL={ADMIN:['แอดมินองค์กร','จัดการองค์กรนี้ทั้งหมด อนุมัติเจ้าหน้าที่ ตั้งค่า ขอแพ็กเกจ'],STAFF:['เจ้าหน้าที่','รับ/ดำเนินการคำร้อง ตามสิทธิ์ที่ได้รับ'],USER:['ผู้ใช้ทั่วไป / รออนุมัติ','ยังไม่ได้รับสิทธิ์เป็นเจ้าหน้าที่']};
  window.pUsr=function(){
    var main=document.getElementById('main');if(!main)return;var o=document.getElementById('usrBox');if(o)o.remove();
    var box=document.createElement('div');box.id='usrBox';
    box.innerHTML='<details class="card" style="border-left:4px solid #7C3AED"><summary style="cursor:pointer"><b>👥 ผู้ลงทะเบียนทั้งหมด</b> <span class="mut">(กดเพื่อดู — ทุกองค์กร ทุกบทบาท)</span></summary><div id="usrBody" class="mut" style="margin-top:8px">กำลังโหลด…</div></details>';
    var k=main.querySelector('.kpis');if(k)k.insertAdjacentElement('afterend',box);else main.appendChild(box);
    var d=box.querySelector('details'),loaded=false;
    d.addEventListener('toggle',function(){if(!d.open||loaded)return;loaded=true;
      window.call('paUsers',{}).then(function(r){
        var by={};r.users.forEach(function(u){(by[u.org]=by[u.org]||[]).push(u)});
        var h='<div style="margin:4px 0 10px"><b>👑 Super Admin (ผู้ดูแลแพลตฟอร์ม)</b><br>'+r.supers.map(function(s){return esc(s.email)+(s.name?' — '+esc(s.name):'')}).join('<br>')+'<p class="mut" style="font-size:13px;margin:4px 0">สิทธิ์นี้อยู่ที่ชีตกลาง ไม่เกี่ยวกับแถวผู้ใช้ขององค์กร</p></div>'
        +'<div class="mut" style="font-size:13px;margin-bottom:8px">บทบาทในองค์กร: '+Object.keys(RL).map(function(k){return'<b>'+RL[k][0]+'</b> = '+RL[k][1]}).join(' · ')+'</div>';
        r.orgs.forEach(function(g){var L=by[g.id]||[],er=L.filter(function(x){return x.error})[0];L=L.filter(function(x){return!x.error});
          h+='<div style="margin:10px 0"><b>'+esc(g.name)+'</b> <span class="mut">('+esc(g.id)+') · '+L.length+' คน</span>'+(er?' <span class="err">อ่านชีตไม่ได้: '+esc(er.error)+'</span>':'')
          +(L.length?'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px"><tr style="text-align:left"><th>ชื่อ</th><th>อีเมล / ช่องทาง</th><th>บทบาท</th><th>หน่วยงาน · ตำแหน่ง</th><th>สถานะ</th></tr>'
          +L.sort(function(a,b){return(a.role==='ADMIN'?0:a.role==='STAFF'?1:2)-(b.role==='ADMIN'?0:b.role==='STAFF'?1:2)}).map(function(u){
            return'<tr style="border-top:1px solid #e5e7eb"><td>'+esc(u.name||'-')+(u.isSuper?' <span class="pill ok">👑 Super Admin</span>':'')+'</td><td>'+(u.email?esc(u.email)+' · ':'')+'<span class="mut">'+esc(u.login)+'</span></td><td>'+esc((RL[u.role]||[u.role||'-'])[0])+'</td><td>'+esc([u.dept,u.position].filter(Boolean).join(' · ')||'-')+'</td><td>'+(u.active?'<span class="pill ok">ใช้งาน</span>':'<span class="pill overdue">ปิด</span>')+(u.approval&&u.approval!=='APPROVED'?' <span class="pill near">'+esc(u.approval)+'</span>':'')+'</td></tr>'}).join('')+'</table></div>':'<p class="mut" style="margin:4px 0">ยังไม่มีผู้ลงทะเบียน</p>')+'</div>'});
        document.getElementById('usrBody').innerHTML=h;
      }).catch(function(x){loaded=false;document.getElementById('usrBody').textContent=x.message})});
  };
})();

/* 3.11-bf: Super Admin — คำขอสมัครองค์กรใหม่ */
(function(){
  var ST={APPROVED:'✅ อนุมัติแล้ว',REJECTED:'⛔ ไม่อนุมัติ'};
  function fd(s){try{return new Date(s).toLocaleString('th-TH',{dateStyle:'short',timeStyle:'short'})}catch(e){return s||''}}
  window.pSgn=function(){
    window.call('paSignups',{}).then(function(r){
      var main=document.getElementById('main');if(!main)return;var o=document.getElementById('sgnBox');if(o)o.remove();
      var pend=r.list.filter(function(x){return x.status==='PENDING'}),done=r.list.filter(function(x){return x.status!=='PENDING'}).slice(0,10);
      if(!pend.length&&!done.length)return;
      var box=document.createElement('div');box.id='sgnBox';
      box.innerHTML='<div class="card" style="border-left:4px solid #059669"><h3 style="margin:0 0 6px">🏢 คำขอสมัครองค์กรใหม่'+(pend.length?' <span class="pill overdue">รออนุมัติ '+pend.length+'</span>':'')+'</h3>'
        +(pend.length?pend.map(function(q){return'<div class="card" data-sid="'+esc(q.id)+'" style="margin:8px 0"><b>'+esc(q.orgName)+'</b><p style="margin:4px 0">ผู้สมัคร '+esc(q.name)+' · '+esc(q.email)+' · โทร '+esc(q.phone)+'</p><p class="mut" style="margin:4px 0;font-size:13px">ส่งเมื่อ '+esc(fd(q.createdAt))+' · อนุมัติแล้วสร้างองค์กร Basic ทดลอง 30 วัน และตั้งผู้สมัครเป็นแอดมิน</p><div class="row"><button class="btn sm" data-sa="ok" type="button">✅ อนุมัติ</button><button class="btn sm sec" data-sa="no" type="button">⛔ ไม่อนุมัติ</button></div></div>'}).join(''):'<p class="mut" style="margin:4px 0">ไม่มีคำขอที่รออนุมัติ</p>')
        +(done.length?'<details style="margin-top:8px"><summary>ประวัติล่าสุด</summary>'+done.map(function(q){return'<p class="mut" style="margin:4px 0;font-size:13px">'+esc(fd(q.createdAt))+' · '+esc(q.orgName)+' · '+esc(q.email)+' · '+(ST[q.status]||esc(q.status))+(q.tenantId?' ('+esc(q.tenantId)+')':'')+'</p>'}).join('')+'</details>':'')+'</div>';
      var k=main.querySelector('.kpis');if(k)k.insertAdjacentElement('afterend',box);else main.appendChild(box);
      box.onclick=function(e){var b=e.target.closest('[data-sa]');if(!b)return;var c=b.closest('[data-sid]'),id=c.dataset.sid,a=b.dataset.sa;
        if(a==='ok'){if(!confirm('อนุมัติและสร้างองค์กรใหม่? ระบบจะตั้งผู้สมัครเป็นแอดมินและส่งอีเมลแจ้ง'))return;b.disabled=true;window.call('paSignupDecide',{id:id,approve:true}).then(function(x){toast('สร้างองค์กร '+x.tenantId+' แล้ว · ทดลองถึง '+x.expiresAt);go('platform')}).catch(function(x){b.disabled=false;toast(x.message)})}
        if(a==='no'){var why=prompt('เหตุผลที่ไม่อนุมัติ (ส่งให้ผู้สมัครทางอีเมล)');if(why===null)return;b.disabled=true;window.call('paSignupDecide',{id:id,approve:false,note:why}).then(function(){toast('แจ้งไม่อนุมัติแล้ว');go('platform')}).catch(function(x){b.disabled=false;toast(x.message)})}};
    }).catch(function(){})};
})();

/* 3.11-bf: เชื่อมต่อ LINE OA (ทีมงานสร้างให้) */
(function(){
  var SN={NONE:['','ยังไม่ได้ขอ'],REQUESTED:['near','รอทีมงาน'],IN_PROGRESS:['near','กำลังดำเนินการ'],DONE:['ok','พร้อมใช้งาน']};
  window.vLine=function(){
    var main=document.getElementById('main');
    return window.call('boLineInfo',{}).then(function(r){
      var st=SN[r.status]||SN.NONE;
      var steps=r.steps.map(function(s){return'<li style="margin:6px 0">'+(s.done?'✅':'⬜')+' '+esc(s.label)+'</li>'}).join('');
      main.innerHTML='<h2>🔗 เชื่อมต่อ LINE</h2><div class="card"><div class="row"><b>'+esc(r.org)+'</b><span class="pill '+st[0]+'">'+st[1]+'</span></div>'
        +'<p class="mut" style="margin:8px 0">LINE OA ใช้ให้ประชาชนแจ้งเรื่องและรับแจ้งเตือนผ่าน LINE ทีมงานจะสร้างและตั้งค่าให้ครบ (ข้อความตอบกลับ ริชเมนู การเชื่อมต่อระบบ) ท่านไม่ต้องตั้งค่าเอง ระหว่างนี้เจ้าหน้าที่ยังใช้งานผ่านเว็บได้ตามปกติ</p>'
        +'<ul style="list-style:none;padding:0;margin:8px 0">'+steps+'</ul>'
        +(r.status==='NONE'?'<button class="btn" id="lnReq" type="button">ขอให้ทีมงานสร้าง LINE OA</button>':'')
        +(r.status==='REQUESTED'||r.status==='IN_PROGRESS'?'<p class="mut">ส่งคำขอแล้ว ทีมงานจะแจ้งทางอีเมลเมื่อเสร็จ</p>':'')
        +(r.oaId?'<p style="margin:10px 0">LINE OA: <b>'+esc(r.oaId)+'</b> <a class="btn sm sec" href="'+esc(r.addUrl)+'" target="_blank" rel="noopener">➕ เพิ่มเพื่อน</a></p>':'')
        +(r.note?'<p class="mut" style="font-size:13px">หมายเหตุจากทีมงาน: '+esc(r.note)+'</p>':'')+'</div>';
      var b=document.getElementById('lnReq');
      if(b)b.onclick=function(){if(!confirm('ส่งคำขอให้ทีมงานสร้าง LINE OA ขององค์กรนี้?'))return;b.disabled=true;window.call('boLineRequest',{}).then(function(){toast('ส่งคำขอแล้ว');window.vLine()}).catch(function(x){b.disabled=false;toast(x.message)})};
    });
  };
  window.pLn=function(){
    window.call('paLineQueue',{}).then(function(r){
      var main=document.getElementById('main');if(!main)return;var o=document.getElementById('lnBox');if(o)o.remove();
      var act=r.list.filter(function(x){return x.status==='REQUESTED'||x.status==='IN_PROGRESS'}),rest=r.list.filter(function(x){return x.status==='NONE'||x.status==='DONE'});
      var ck=function(c){return(c.token?'✅':'⬜')+' token '+(c.login?'✅':'⬜')+' Login '+(c.liff?'✅':'⬜')+' LIFF'};
      var row=function(q){return'<div class="card" data-lt="'+esc(q.tenantId)+'" style="margin:8px 0"><b>'+esc(q.name)+'</b> <span class="mut">('+esc(q.tenantId)+')</span> <span class="pill '+(SN[q.status]||SN.NONE)[0]+'">'+(SN[q.status]||SN.NONE)[1]+'</span><p class="mut" style="margin:4px 0;font-size:13px">'+ck(q.checks)+' · Webhook: <code>'+esc(q.webhookUrl)+'</code></p>'
        +'<div class="row"><select data-f="st"><option value="REQUESTED"'+(q.status==='REQUESTED'?' selected':'')+'>รอทีมงาน</option><option value="IN_PROGRESS"'+(q.status==='IN_PROGRESS'?' selected':'')+'>กำลังดำเนินการ</option><option value="DONE"'+(q.status==='DONE'?' selected':'')+'>พร้อมใช้งาน (แจ้งอีเมลลูกค้า)</option><option value="NONE"'+(q.status==='NONE'?' selected':'')+'>ยังไม่ขอ</option></select><input data-f="oa" placeholder="@OA ID" value="'+esc(q.oaId)+'" style="max-width:150px"><input data-f="note" placeholder="หมายเหตุถึงลูกค้า" value="'+esc(q.note)+'"><button class="btn sm" data-ls="1" type="button">บันทึก</button></div></div>'};
      var box=document.createElement('div');box.id='lnBox';
      box.innerHTML='<div class="card" style="border-left:4px solid #0EA5E9"><h3 style="margin:0 0 6px">🔗 คิวสร้าง LINE OA'+(r.pending?' <span class="pill overdue">รอทีมงาน '+r.pending+'</span>':'')+'</h3>'
        +(act.length?act.map(row).join(''):'<p class="mut" style="margin:4px 0">ไม่มีองค์กรที่รอสร้าง OA</p>')
        +(rest.length?'<details style="margin-top:8px"><summary>องค์กรอื่น ('+rest.length+')</summary>'+rest.map(row).join('')+'</details>':'')+'</div>';
      var k=main.querySelector('.kpis');if(k)k.insertAdjacentElement('afterend',box);else main.appendChild(box);
      box.onclick=function(e){var b=e.target.closest('[data-ls]');if(!b)return;var c=b.closest('[data-lt]'),q=function(f){return c.querySelector('[data-f='+f+']').value};
        b.disabled=true;window.call('paLineSet',{tenantId:c.dataset.lt,status:q('st'),oaId:q('oa'),note:q('note')}).then(function(x){toast('บันทึกแล้ว'+(x.mailed?' · แจ้งอีเมลลูกค้า '+x.mailed+' ฉบับ':''));go('platform')}).catch(function(x){b.disabled=false;toast(x.message)})};
    }).catch(function(){})};
})();
