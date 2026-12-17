/* v10 service scenes: web, crm, ads, seo, soc (override scenes.js) */
(function(){
const IL=window.IL;
const BOLT='<svg viewBox="0 0 24 24"><path d="M13.5 1.5L4 14h7l-1.5 8.5L20 9.5h-7z"/></svg>';
const CHK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const HEART='<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.3 5.3 3.2 1.7-1.9 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
const CUR='<svg viewBox="0 0 24 24"><path d="M5 2l0 18 5-5 3.5 7.5 3-1.4-3.5-7.4H20z" fill="#0B0F1A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const gauge=(lab,val,t,col)=>`<div class="ygz xpo" data-on="${t}"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="#e9eef1" stroke-width="3.5"/><circle class="ygzc" cx="18" cy="18" r="15" fill="none" stroke="${col}" stroke-width="3.5" stroke-linecap="round" pathLength="100" data-on="${t+100}"/></svg><b data-count="0:${val}:${t+100}:${t+1300}">0</b><small>${lab}</small></div>`;

IL.web=`<div class="sx yweb" data-loop="9500">
 <div class="ybrw xfi" data-on="0">
  <div class="xbar"><i></i><i></i><i></i><span>studio-fit.co.il</span></div>
  <div class="ysite" data-at="1300:yreal">
   <div class="ynav"><b>STUDIO FIT</b><span></span><span></span><span></span><em>הרשמה</em></div>
   <div class="yhero"><div class="yht"><h5>האימון הראשון<br>עלינו</h5><p>אימונים בקבוצות קטנות, 6 ימים בשבוע</p><span class="ycta" data-at="3900:xpress 4200:-xpress">לקביעת אימון ניסיון</span></div><div class="yimg"><svg viewBox="0 0 100 80"><circle cx="62" cy="18" r="9" fill="#fff" opacity=".9"/><path d="M38 78l10-30 14 6 8-20M48 48l-14-8M62 54l12 24" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".9"/></svg></div></div>
   <div class="ycards"><div><i style="background:#f97316"></i><b>פילאטיס</b><s></s></div><div><i style="background:#8b5cf6"></i><b>HIIT</b><s></s></div><div><i style="background:#12D8C8"></i><b>יוגה</b><s></s></div></div>
   <i class="ypaint" data-on="1150-2500"></i>
  </div>
  <div class="xcur xfi" data-on="2900" data-at="3000:yc1">${CUR}</div>
 </div>
 <div class="ysc">
  <div class="yscl xfi" data-on="2500">ציון האתר</div>
  ${gauge('מהירות',98,2600,'#22c55e')}${gauge('נגישות',100,2900,'#12D8C8')}${gauge('SEO',100,3200,'#4285F4')}
 </div>
 <div class="xtoast xgood xfi" data-on="4600"><i>${CHK}</i>ליד חדש מהאתר · יעל, אימון ניסיון</div>
</div>`;

const SRC=[['f','#0866FF',34,30],['G','#EA4335',20,100],['W','#25D366',34,170],['@','#0B0F1A',186,30],['☎','#7c3aed',200,100],['ig','#E4405F',186,170]];
IL.crm=`<div class="sx ycrm" data-loop="9000">
 <div class="yhub xfi" data-on="0"><svg viewBox="0 0 220 200">
  ${SRC.map((s,i)=>`<path id="yp${i}" d="M${s[2]} ${s[3]}L110 100" stroke="#dfe5e9" stroke-width="1.4" stroke-dasharray="3 3" fill="none"/>`).join('')}
  ${SRC.map((s,i)=>`<circle r="3.2" fill="${s[1]}"><animateMotion dur="1.8s" begin="${(i*.37).toFixed(2)}s" repeatCount="indefinite"><mpath href="#yp${i}"/></animateMotion></circle>`).join('')}
  <circle cx="110" cy="100" r="34" fill="#12D8C8" opacity=".15"><animate attributeName="r" values="30;40;30" dur="2s" repeatCount="indefinite"/></circle>
  <circle cx="110" cy="100" r="27" fill="#0B0F1A"/><path d="M113 80l-11 16h8l-2 11 11-16h-8z" fill="#12D8C8"/><text x="110" y="120" font-size="7" font-weight="700" fill="#fff" text-anchor="middle">CRM</text>
  ${SRC.map(s=>`<circle cx="${s[2]}" cy="${s[3]}" r="13" fill="#fff" stroke="#e3e8ec"/><text x="${s[2]}" y="${s[3]+4}" font-size="${s[0].length>1?8:11}" font-weight="800" fill="${s[1]}" text-anchor="middle" font-family="Arial">${s[0]}</text>`).join('')}
 </svg><div class="ylc">לידים היום <b data-count="23:31:300:6500">23</b></div></div>
 <div class="yflow"><i class="yfl"><s data-at="1100:y1 2100:y2 3100:y3"></s></i>
  ${[['ליד חדש נכנס','דנה לוי · מפייסבוק',800],['וואטסאפ אוטומטי נשלח','"היי דנה, קיבלנו! נחזור תוך 5 דק׳"',1800],['משימה לנציג','לחזור לדנה עד 10:05',2800],['עסקה נסגרה','₪8,500 · המקור: פייסבוק',3800]].map((c,i)=>`<div class="yst xfi${i===3?' ywon':''}" data-on="${c[2]-500}" data-at="${c[2]}:ydone"><span class="ysi">${i===3?CHK:BOLT}</span><div><b>${c[0]}</b><small>${c[1]}</small></div></div>`).join('')}
 </div>
</div>`;

IL.ads=`<div class="sx yads" data-loop="9000">
 <div class="yg xfi" data-on="0"><svg viewBox="0 0 120 70"><path d="M10 64A50 50 0 0 1 110 64" fill="none" stroke="#e9eef1" stroke-width="10" stroke-linecap="round"/><path class="ygarc" d="M10 64A50 50 0 0 1 110 64" fill="none" stroke="url(#ygg)" stroke-width="10" stroke-linecap="round" pathLength="100" data-on="400"/><defs><linearGradient id="ygg"><stop offset="0" stop-color="#00B5A8"/><stop offset="1" stop-color="#12D8C8"/></linearGradient></defs><g class="yneedle" data-on="400"><path d="M60 64L60 22" stroke="#0B0F1A" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="64" r="5" fill="#0B0F1A"/></g></svg>
  <b>×<span data-count="0:10.7:400:2900" data-dec="1">0.0</span></b><small>על כל שקל פרסום חזרו</small></div>
 <div class="ycamp">${[['Meta','#0866FF','f',5687,48210,300],['Google','#EA4335','G',3120,19880,450],['TikTok','#0B0F1A','♪',1400,6230,600]].map(c=>`<div class="yrow xfi" data-on="${c[5]}"><span class="yic" style="background:${c[1]}">${c[2]}</span><div class="yrn"><b>${c[0]}</b><small><i></i>פעיל</small></div><div class="yrv"><small>הוצאה <span data-count="0:${c[3]}:${c[5]}:3200" data-pre="₪">₪0</span></small><b data-count="0:${c[4]}:${c[5]}:3200" data-pre="₪">₪0</b></div><i class="ybar" data-on="${c[5]+200}" style="--w:${Math.round(c[4]/48210*100)}%"></i></div>`).join('')}</div>
 <div class="yflowm xfi" data-on="3300"><div class="ybox"><small>השקעתם</small><b>₪10,207</b></div><div class="ypipe">${[0,1,2,3,4].map(i=>`<i style="animation-delay:${i*.32}s">₪</i>`).join('')}</div><div class="ybox yin"><small>חזר לעסק</small><b data-count="10207:74320:3500:6000" data-pre="₪">₪10,207</b></div></div>
</div>`;

IL.seo=`<div class="sx yseo" data-loop="9500">
 <div class="ytop xfi" data-on="0"><span class="ygl"><i style="color:#4285F4">G</i><i style="color:#EA4335">o</i><i style="color:#FBBC05">o</i><i style="color:#4285F4">g</i><i style="color:#34A853">l</i><i style="color:#EA4335">e</i></span><div class="ysb"><span data-type="150:45" data-txt="מסעדה איטלקית בתל אביב"></span><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#4285F4" stroke-width="2.5"/><path d="M15 15l5 5" stroke="#4285F4" stroke-width="2.5" stroke-linecap="round"/></svg></div></div>
 <div class="yai xfi" data-on="1100"><small><i>✦</i>סקירה של AI</small><p><span data-type="1300:28" data-txt="המסעדה המומלצת ביותר באזור היא Trattoria Luna, עם דירוג 4.9 ופסטה טרייה שנעשית במקום."></span></p><span class="ycite">trattoria-luna.co.il</span></div>
 <div class="ywin xfi" data-on="1900"><span class="yrib xpo" data-on="2400">#1</span><div class="ywh"><span class="xfav" style="background:#0B0F1A;color:#12D8C8">L</span><div><small>trattoria-luna.co.il</small><b>Trattoria Luna · מסעדה איטלקית בתל אביב</b></div></div><span class="ystars">★★★★★ 4.9 · 312 ביקורות</span><div class="ysl"><span>תפריט</span><span>הזמנת מקום</span><span>משלוחים</span><span>צור קשר</span></div></div>
 <div class="yoth xfi" data-on="2700"><i></i><i></i></div>
 <div class="ymap xfi" data-on="2300"><div class="ymapi"><span class="ypin y2"></span><span class="ypin y3"></span><span class="ypin y1" data-at="2700:ybounce">${BOLT}</span></div><b>Trattoria Luna</b><small>★ 4.9 · פתוח עכשיו</small></div>
 <div class="ytr xpo" data-on="3400"><b>+<span data-count="0:212:3500:5200">0</span>%</b><small>כניסות מגוגל</small></div>
</div>`;

IL.soc=`<div class="sx ysoc" data-loop="9000">
 <div class="yreel xfi" data-on="0">
  <div class="yvid"><i class="yprog"></i><div class="ycap"><b class="xfi" data-on="500">3 טיפים</b><b class="xfi" data-on="900">לעור זוהר</b></div></div>
  <div class="yside"><span class="yhrt" data-at="1600:yliked">${HEART}<small data-count="12400:18900:600:6500">12,400</small></span><span><svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5z" fill="none" stroke="#fff" stroke-width="2"/></svg><small data-count="342:418:600:6500">342</small></span><span><svg viewBox="0 0 24 24"><path d="M22 3L2 10l8 3 3 8z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg><small>Share</small></span></div>
  <div class="yfloat">${[0,1,2,3,4,5].map(i=>`<i style="animation-delay:${(i*.45).toFixed(2)}s;--x:${[0,-10,8,-4,12,-14][i]}px">${HEART}</i>`).join('')}</div>
  <div class="ywho"><span class="xring"><i></i></span><b>your.brand</b><em data-at="2500:yfol">עקבו</em></div>
 </div>
 <div class="yprof xfi" data-on="100">
  <div class="yph"><span class="xring"><i></i></span><div><b>your.brand</b><small>מותג טיפוח</small></div></div>
  <div class="ystats"><div><b>128</b><small>פוסטים</small></div><div><b data-count="4820:5140:600:6000">4,820</b><small>עוקבים</small></div><div><b><span data-count="96:128:600:6000">96</span>K</b><small>צפיות</small></div></div>
  <div class="ygrid">${['#fbcfe8','#fde68a','#a7f3d0','#c7d2fe','#fecaca','#bae6fd','#ddd6fe','#fed7aa','#bbf7d0'].map((c,i)=>`<i class="xpo" data-on="${400+i*220}" style="background:${c}"></i>`).join('')}</div>
 </div>
</div>`;
})();
