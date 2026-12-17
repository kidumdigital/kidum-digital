/* Service scenes: small "real product" stories, driven by a timeline runner in index.html.
   data-on="t" or "t-t2" -> class "on"; data-at="t:cls t:-cls" -> classes; data-count="a:b:t0:t1"; data-type="t0:ms" */
(function(){
const BOLT='<svg viewBox="0 0 24 24"><path d="M13.5 1.5L4 14h7l-1.5 8.5L20 9.5h-7z"/></svg>';
const CHK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const HEART='<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.3 5.3 3.2 1.7-1.9 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z"/></svg>';
const CUR='<svg viewBox="0 0 24 24"><path d="M5 2l0 18 5-5 3.5 7.5 3-1.4-3.5-7.4H20z" fill="#0B0F1A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const IL=window.IL=window.IL||{};

IL.web=`<div class="sx xweb" data-loop="8500">
 <div class="xbrw xfi" data-on="0">
  <div class="xbar"><i></i><i></i><i></i><span>lechem-shaor.co.il</span></div>
  <div class="xsite">
   <div class="xnav xfi" data-on="300"><b>מאפיית שאור</b><span></span><span></span><span></span></div>
   <div class="xhero xfi" data-on="650"><div><h5>לחם טרי<br>כל בוקר</h5><p>אפייה במקום, משלוח עד הבית</p><span class="xbtn" data-at="3000:xpress 3350:-xpress">להזמנה בוואטסאפ</span></div>
    <div class="ximg"><svg viewBox="0 0 100 70"><ellipse cx="50" cy="44" rx="40" ry="20" fill="#b8732f"/><ellipse cx="50" cy="39" rx="38" ry="19" fill="#e2a65e"/><path d="M30 30q6 9 0 17M46 26q6 11 0 21M62 26q6 11 0 21" stroke="#b8732f" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg></div></div>
   <div class="xcards"><div class="xfi" data-on="1050"><i style="background:#f3d9b5"></i><b>חלות</b><s>₪18</s></div><div class="xfi" data-on="1200"><i style="background:#e9c7a1"></i><b>מחמצת</b><s>₪26</s></div><div class="xfi" data-on="1350"><i style="background:#f6e3c8"></i><b>עוגות</b><s>₪45</s></div></div>
  </div>
  <div class="xcur xfi" data-on="1500" data-at="1700:xc1 2400:xc2">${CUR}</div>
 </div>
 <div class="xphone xfi" data-on="350"><div class="xscr">
  <div class="xtime">09:41</div>
  <div class="xnote xfi" data-on="3450"><i>${BOLT}</i><div><b>ליד חדש מהאתר</b><span>רונית: "3 חלות לשישי"</span></div></div>
  <div class="xnote xfi" data-on="4700"><i>${BOLT}</i><div><b>ליד חדש מהאתר</b><span>אבי: "יש משלוח לרמת גן?"</span></div></div>
  <div class="xnote xfi" data-on="5900"><i>${BOLT}</i><div><b>ליד חדש מהאתר</b><span>מיכל: "עוגה ליום הולדת?"</span></div></div>
  <div class="xkpi xfi" data-on="600"><span>לידים היום</span><b data-count="11:14:3400:6000">11</b></div>
 </div></div>
</div>`;

IL.crm=`<div class="sx xcrm" data-loop="8000">
 <div class="xtop xfi" data-on="0"><b>לידים · מאי</b><span class="xsum">נסגר החודש <b data-count="48200:56700:4100:4800" data-pre="₪">₪48,200</b></span></div>
 <div class="xcol xfi" data-on="0" style="right:3%"><h6><i style="background:#4285F4"></i>ליד חדש</h6></div>
 <div class="xcol xfi" data-on="0" style="right:34.75%"><h6><i style="background:#f5a524"></i>בטיפול</h6></div>
 <div class="xcol xfi" data-on="0" style="right:66.5%"><h6><i style="background:#22c55e"></i>נסגר</h6></div>
 <div class="xcard xfi" data-on="300" style="right:4%;top:30%"><span class="xav" style="background:#0866FF">נב</span><b>נועה ברק</b><small>Facebook · ₪3,200</small></div>
 <div class="xcard xfi" data-on="700" style="right:4%;top:49%"><span class="xav" style="background:#EA4335">יק</span><b>יוסי כהן</b><small>Google · ₪1,800</small></div>
 <div class="xcard xfi" data-on="450" style="right:35.75%;top:49%"><span class="xav" style="background:#7c3aed">אמ</span><b>אבי מזרחי</b><small>טלפון · ₪5,400</small></div>
 <div class="xcard xfi xwonc" data-on="600" style="right:67.5%;top:49%"><span class="xav" style="background:#22c55e">${CHK}</span><b>מיכל רז</b><small>Instagram · ₪12,000</small></div>
 <div class="xcard xfi xwonc" data-on="850" style="right:67.5%;top:68%"><span class="xav" style="background:#22c55e">${CHK}</span><b>רון שפירא</b><small>אתר · ₪6,300</small></div>
 <div class="xcard xfi xmove" data-on="1100" data-at="2200:xp2 4000:xp3"><span class="xav" style="background:#25D366">דל</span><b>דנה לוי</b><small>WhatsApp · ₪8,500</small></div>
 <div class="xtoast xfi" data-on="2500-3900"><i>${BOLT}</i>נשלחה לדנה הודעת וואטסאפ אוטומטית</div>
 <div class="xtoast xfi xgood" data-on="4300"><i>${CHK}</i>עסקה נסגרה · ₪8,500</div>
</div>`;

IL.ai=`<div class="sx xai" data-loop="9000">
 <div class="xagent xfi" data-on="0">
  <div class="xah"><span class="xbo">${BOLT}</span><div><b>סוכן AI של העסק</b><small><i></i>מחובר 24/7</small></div></div>
  <div class="xst"><span>זמן תגובה</span><b>3 שנ׳</b></div>
  <div class="xst"><span>שיחות היום</span><b data-count="41:47:300:6000">41</b></div>
  <div class="xst"><span>תורים נקבעו</span><b data-count="8:9:5800:6200">8</b></div>
 </div>
 <div class="xwa xfi" data-on="0">
  <div class="xwh"><span class="xwav">GS</span><div><b>Glow Studio</b><small data-at="800:xtt 1600:-xtt 3400:xtt 4100:-xtt">מחובר/ת</small></div></div>
  <div class="xchat">
   <div class="xmsg xin" data-on="300"><span>היי, כמה עולה טיפול פנים?</span></div>
   <div class="xmsg xout xtyp" data-on="800-1600"><span><i></i><i></i><i></i></span></div>
   <div class="xmsg xout" data-on="1600"><span>היי! טיפול פנים מתחיל ב-₪280. לבדוק לך תור פנוי השבוע?</span></div>
   <div class="xmsg xin" data-on="3000"><span>כן, יש ביום חמישי?</span></div>
   <div class="xmsg xout xtyp" data-on="3400-4100"><span><i></i><i></i><i></i></span></div>
   <div class="xmsg xout" data-on="4100"><span>יש חמישי ב-17:30 או ב-19:00. מה מתאים?</span></div>
   <div class="xmsg xin" data-on="5200"><span>17:30 מעולה</span></div>
   <div class="xmsg xout xbook" data-on="5800"><span><i>${CHK}</i>התור נקבע: חמישי 17:30. תזכורת תישלח יום לפני.</span></div>
  </div>
 </div>
</div>`;

IL.ads=`<div class="sx xads" data-loop="8500">
 <div class="xkrow">
  <div class="xk xfi" data-on="100"><span>הוצאה על פרסום</span><b data-count="0:1079:300:3600" data-pre="₪">₪0</b></div>
  <div class="xk xfi" data-on="200"><span>הכנסות</span><b data-count="0:11557:300:3600" data-pre="₪">₪0</b></div>
  <div class="xk xfi" data-on="300"><span>רכישות</span><b data-count="0:86:300:3600">0</b></div>
  <div class="xk xdark xfi" data-on="400"><span>ROAS</span><b data-count="0:10.7:300:3600" data-dec="1">0</b></div>
 </div>
 <div class="xchart xfi" data-on="300">
  <div class="xch"><b>הכנסות מקמפיינים</b><span class="xlive"><i></i>LIVE</span></div>
  <svg viewBox="0 0 300 120" preserveAspectRatio="none"><defs><linearGradient id="xga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12D8C8" stop-opacity=".45"/><stop offset="1" stop-color="#12D8C8" stop-opacity="0"/></linearGradient></defs>
   <path d="M0 30H300M0 60H300M0 90H300" stroke="#eef2f4" stroke-width="1"/>
   <path class="xarea" d="M0 112 L30 104 L60 108 L90 92 L120 96 L150 74 L180 78 L210 52 L240 46 L270 24 L300 12 V120 H0Z" fill="url(#xga)" data-on="2600"/>
   <path class="xline" pathLength="1" d="M0 112 L30 104 L60 108 L90 92 L120 96 L150 74 L180 78 L210 52 L240 46 L270 24 L300 12" fill="none" stroke="#00B5A8" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" data-on="500"/>
  </svg>
  <div class="xbuy xpo" data-on="2500" style="top:24%"><i>₪</i>רכישה חדשה · ₪249</div>
  <div class="xbuy xpo" data-on="3700" style="top:44%"><i>₪</i>רכישה חדשה · ₪189</div>
  <div class="xbuy xpo" data-on="4900" style="top:64%"><i>₪</i>רכישה חדשה · ₪420</div>
 </div>
 <div class="xad xfi" data-on="200">
  <div class="xadh"><span></span><div><b>aviana.jewelry</b><small>ממומן</small></div></div>
  <div class="xadi"><svg viewBox="0 0 100 70"><circle cx="50" cy="40" r="17" fill="none" stroke="#e8c36a" stroke-width="5"/><path d="M42 20l8-10 8 10-8 6z" fill="#bfe9ff" stroke="#fff" stroke-width="1.5"/></svg></div>
  <div class="xcta" data-at="2300:xpress 2600:-xpress 3500:xpress 3800:-xpress 4700:xpress 5000:-xpress"><span>לרכישה</span><b>›</b></div>
  <div class="xplat"><i style="background:#0866FF">f</i><i style="background:linear-gradient(45deg,#f9a03f,#E4405F,#833AB4)">ig</i><i style="background:#fff;color:#4285F4;box-shadow:inset 0 0 0 1px #e3e8ec">G</i><i style="background:#0B0F1A">♪</i></div>
 </div>
</div>`;

IL.seo=`<div class="sx xseo" data-loop="8500">
 <div class="xgl xfi" data-on="0"><span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC05">o</span><span style="color:#4285F4">g</span><span style="color:#34A853">l</span><span style="color:#EA4335">e</span></div>
 <div class="xsb xfi" data-on="0"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#4285F4" stroke-width="2.5"/><path d="M15 15l5 5" stroke="#4285F4" stroke-width="2.5" stroke-linecap="round"/></svg><span data-type="300:65" data-txt="מסעדה איטלקית בתל אביב"></span><i class="xcaret"></i></div>
 <div class="xres xfi" data-on="1900" data-at="0:xr0 3100:-xr0 3100:xr1"><span class="xfav" style="background:#f59e0b">P</span><div><small>pastabar.co.il</small><b>פסטה בר · מסעדה איטלקית</b></div></div>
 <div class="xres xfi" data-on="2000" data-at="0:xr1 3100:-xr1 3100:xr2"><span class="xfav" style="background:#8b5cf6">R</span><div><small>rest.co.il</small><b>10 המסעדות האיטלקיות בעיר</b></div></div>
 <div class="xres xfi" data-on="2100" data-at="0:xr2 3100:-xr2 3100:xr3"><span class="xfav" style="background:#ef4444">N</span><div><small>napoli-tlv.co.il</small><b>נאפולי · פיצה ופסטה</b></div></div>
 <div class="xres xfi" data-on="2200" data-at="0:xr3 3100:-xr3 3100:xr4"><span class="xfav" style="background:#64748b">E</span><div><small>easy.co.il</small><b>מסעדות איטלקיות באזור</b></div></div>
 <div class="xres xyou xfi" data-on="2300" data-at="0:xr4 3100:-xr4 3100:xr0 3100:xup"><span class="xfav" style="background:#0B0F1A;color:#12D8C8">L</span><div><small>trattoria-luna.co.il</small><b>Trattoria Luna · <em>העסק שלך</em></b><span class="xstars">★★★★★ 4.9</span></div></div>
 <div class="xrank xfi" data-on="1900"><small>מיקום בגוגל</small><b>#<span data-count="5:1:3100:4000">5</span></b><span class="xupb xpo" data-on="4000">▲ 4 מקומות</span></div>
 <div class="xaiov xfi" data-on="4600"><small><i>✦</i>מופיעים גם בתשובות AI</small><b>+<span data-count="0:212:4700:6200">0</span>%</b><span>כניסות מגוגל</span></div>
</div>`;

IL.soc=`<div class="sx xsoc" data-loop="8500">
 <div class="xig xfi" data-on="0">
  <div class="xigh"><span class="xring"><i></i></span><b>your.brand</b><small>···</small></div>
  <div class="xigi" data-at="1500:xdbl 2300:-xdbl"><svg viewBox="0 0 100 80"><rect x="34" y="16" width="32" height="50" rx="8" fill="#fff" opacity=".9"/><rect x="40" y="10" width="20" height="10" rx="3" fill="#fde68a"/><circle cx="50" cy="44" r="8" fill="#f472b6"/></svg><span class="xbig">${HEART}</span></div>
  <div class="xiga"><span class="xh" data-at="1500:xliked">${HEART}</span><svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.4A8.5 8.5 0 1 1 21 11.5z" fill="none" stroke="#0B0F1A" stroke-width="2"/></svg><svg viewBox="0 0 24 24"><path d="M22 3L2 10l8 3 3 8z" fill="none" stroke="#0B0F1A" stroke-width="2" stroke-linejoin="round"/></svg></div>
  <b class="xlikes"><span data-count="1204:2318:1500:6500">1,204</span> לייקים</b>
  <div class="xcm xfi" data-on="2600"><b>noa.levi</b> איפה אפשר לקנות?</div>
  <div class="xcm xfi" data-on="3700"><b>dana_k</b> הזמנתי עכשיו!</div>
  <div class="xcm xfi" data-on="4800"><b>shir.m</b> חייבות את זה</div>
 </div>
 <div class="xss">
  <div class="xsc xfi" data-on="200"><small>עוקבים חדשים השבוע</small><b>+<span data-count="0:320:600:6000">0</span></b></div>
  <div class="xsc xfi" data-on="350"><small>חשיפה החודש</small><b><span data-count="12:48:600:6000">12</span>K</b></div>
  <div class="xsc xfi" data-on="500"><small>לוח תוכן</small><div class="xcal">${['א','ב','ג','ד','ה','ו','ש'].map((d,i)=>`<i data-at="${900+i*650}:xdone">${d}</i>`).join('')}</div></div>
 </div>
</div>`;
})();
/* method scenes */
(function(){
const IL=window.IL;
const BOLT='<svg viewBox="0 0 24 24"><path d="M13.5 1.5L4 14h7l-1.5 8.5L20 9.5h-7z"/></svg>';
const CHK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CUR='<svg viewBox="0 0 24 24"><path d="M5 2l0 18 5-5 3.5 7.5 3-1.4-3.5-7.4H20z" fill="#0B0F1A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
IL.call=`<div class="sx xm xcall" data-loop="8000">
 <div class="xbk xfi" data-on="0">
  <div class="xbkh"><span class="xbo">${BOLT}</span><div><b>שיחת ייעוץ חינם</b><small>30 דקות · טלפון או זום</small></div></div>
  <div class="xdays">${[['א׳',17],['ב׳',18],['ג׳',19],['ד׳',20],['ה׳',21]].map((d,i)=>`<span${i===3?' data-at="1000:xsel"':''}><small>${d[0]}</small><b>${d[1]}</b></span>`).join('')}</div>
  <div class="xslots">${['09:00','10:00','11:30','14:00','16:30','18:00'].map((s,i)=>`<span class="xfi" data-on="${1150+i*70}"${i===1?' data-at="2000:xsel"':''}>${s}</span>`).join('')}</div>
  <span class="xok" data-at="2800:xpress 3050:-xpress">אישור הפגישה</span>
  <div class="xcur2 xfi" data-on="300" data-at="700:xa 1650:xb 2500:xc">${CUR}</div>
  <div class="xdone xfi" data-on="3200"><i>${CHK}</i><b>השיחה נקבעה!</b><span>יום ד׳, 20 במאי · 10:00</span><small>הזמנה נשלחה ליומן שלך</small></div>
 </div>
 <div class="xtoast xfi" data-on="4700"><i>${BOLT}</i>תזכורת בוואטסאפ תישלח יום לפני</div>
</div>`;
IL.research=`<div class="sx xm xres2" data-loop="8500">
 <div class="xrh xfi" data-on="0"><b>ניתוח מתחרים</b><span>3 מתחרים · 47 מודעות</span></div>
 <div class="xcomp">${[['מתחרה A','#f59e0b','מחיר נמוך',1200],['מתחרה B','#8b5cf6','הצעה זהה',1600],['מתחרה C','#ef4444','בלי הוכחות',2000]].map((c,i)=>`<div class="xcc xfi" data-on="${150+i*120}"><div class="xcch"><i style="background:${c[1]}"></i><b>${c[0]}</b></div><div class="xcci" style="background:linear-gradient(135deg,${c[1]}33,${c[1]}11)"></div><i class="xln"></i><i class="xln s"></i><span class="xtag xpo" data-on="${c[3]}">${c[2]}</span></div>`).join('')}<i class="xscan" data-on="500-2300"></i></div>
 <div class="xstrat xfi" data-on="2900"><b><span>${BOLT}</span>האסטרטגיה שלכם</b>
  <p class="xfi" data-on="3400"><i>${CHK}</i>מסר: שירות אישי ותשובה תוך שעה</p>
  <p class="xfi" data-on="3900"><i>${CHK}</i>קהל: בעלי בתים, 30–55, אזור המרכז</p>
  <p class="xfi" data-on="4400"><i>${CHK}</i>הצעה: ייעוץ ראשון בלי עלות</p></div>
</div>`;
IL.funnel=`<div class="sx xm xabc" data-loop="9000">
 <div class="xrh xfi" data-on="0"><b>שיטת A·B·C</b><span>שבוע 2 · 3 גרסאות</span></div>
 <div class="xvars">${[['A','#f59e0b','1.2',' xlose'],['B','#12D8C8','3.8',' xwin'],['C','#8b5cf6','2.1',' xlose']].map((v,i)=>`<div class="xv xfi" data-on="${150+i*120}" data-at="2800:${v[3].trim()}"><span class="xvl" style="background:${v[1]}">${v[0]}</span><div class="xvi" style="background:linear-gradient(150deg,${v[1]}55,${v[1]}15)"></div><small>CTR</small><b><span data-count="0:${v[2]}:400:2500" data-dec="1">0.0</span>%</b><em class="xbadge">${v[3]===' xwin'?'מנצח':'נעצר'}</em></div>`).join('')}</div>
 <div class="xbud xfi" data-on="600"><div class="xbudh"><span>תקציב יומי לגרסה B</span><b data-count="150:400:3400:4400" data-pre="₪">₪150</b></div><div class="xbar2"><i data-at="3400:xgrow"></i></div></div>
 <div class="xcrmsig xpo" data-on="3000"><i>CRM</i>7 לידים מגרסה B נסגרו לעסקה</div>
 <div class="xroas xpo" data-on="4300"><small>ROAS</small><b data-count="2.1:6.4:4400:5800" data-dec="1">2.1</b></div>
</div>`;
IL.bank=`<div class="sx xm xbank" data-loop="8500">
 <div class="xrep xfi" data-on="0">
  <div class="xreph"><span class="xbo">${BOLT}</span><div><b>הדוח השבועי שלך</b><small>12–18 במאי</small></div></div>
  <div class="xrr"><span>הוצאה על פרסום</span><b>₪3,200</b></div>
  <div class="xrr"><span>הכנסות מהקמפיינים</span><b class="g">₪27,450</b></div>
  <div class="xrr"><span>לידים חדשים</span><b>64</b></div>
  <div class="xmini" data-on="900"><i style="height:35%;transition-delay:0.0s"></i><i style="height:48%;transition-delay:0.08s"></i><i style="height:42%;transition-delay:0.16s"></i><i style="height:60%;transition-delay:0.24s"></i><i style="height:72%;transition-delay:0.32s"></i><i style="height:66%;transition-delay:0.4s"></i><i style="height:92%;transition-delay:0.48s"></i></div>
  <div class="xrr hl"><span>החזר על כל שקל</span><b>×8.6</b></div>
 </div>
 <div class="xbk2 xfi" data-on="200">
  <small>החשבון העסקי</small><b class="xbal" data-count="48210:75660:1300:5200" data-pre="₪">₪48,210</b>
  <div class="xtx xfi" data-on="1400"><i>+</i><span>העברה מהחנות</span><b>₪4,280</b></div>
  <div class="xtx xfi" data-on="2400"><i>+</i><span>תשלום בביט</span><b>₪890</b></div>
  <div class="xtx xfi" data-on="3400"><i>+</i><span>כרטיס אשראי</span><b>₪2,140</b></div>
  <div class="xtx xfi" data-on="4400"><i>+</i><span>העברה בנקאית</span><b>₪20,140</b></div>
 </div>
</div>`;
})();
