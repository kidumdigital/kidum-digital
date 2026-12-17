/* v12b: website-building scene. A lead-generation site, visible from the first frame */
(function(){
const IL=window.IL;
const CHK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CUR='<svg viewBox="0 0 24 24"><path d="M5 2l0 18 5-5 3.5 7.5 3-1.4-3.5-7.4H20z" fill="#0B0F1A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const PH='<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" fill="currentColor"/></svg>';
const WA='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" fill="#fff"/></svg>';
const PERG=`<svg class="yperg" viewBox="0 0 200 120" preserveAspectRatio="xMidYMax slice"><rect x="0" y="92" width="200" height="28" fill="#d6c3a5"/><rect x="0" y="88" width="200" height="6" fill="#bfa883"/><g fill="#2f3a45"><rect x="30" y="28" width="5" height="62"/><rect x="165" y="28" width="5" height="62"/><rect x="24" y="24" width="152" height="6" rx="1"/></g><g fill="#3d4a57">${Array.from({length:12},(_,i)=>`<rect x="${30+i*12}" y="16" width="4" height="10" rx="1"/>`).join('')}</g><rect x="58" y="70" width="34" height="18" rx="2" fill="#f4f1ea"/><rect x="104" y="64" width="40" height="24" rx="3" fill="#8b6f4e"/><circle cx="183" cy="66" r="13" fill="#4d7c55"/><rect x="181" y="70" width="3" height="20" fill="#5b4632"/></svg>`;
const BEN=[['10','שנות אחריות'],['7','ימים להתקנה'],['100%','ייצור ישראלי']];
IL.web=`<div class="sx zweb zlead" data-loop="10000">
 <div class="zlap"><div class="zscr">
  <div class="zpg" data-at="5600:zs1 8600:-zs1">
   <div class="zhd"><b class="zlg">Sky<i>Shade</i></b><span>פרגולות</span><span>גלריה</span><span>אודות</span><em class="zcall">${PH}התקשרו עכשיו</em></div>
   <div class="lhero">${PERG}<div class="lsh"></div>
    <div class="ltx"><small>פרגולות אלומיניום בהתאמה אישית</small><h5>הפרגולה שתשדרג<br>לכם את הבית</h5><span class="lrate">★★★★★ 4.9 · ביקורות בגוגל</span></div>
    <div class="lform"><b>הצעת מחיר תוך שעה</b>
     <span class="lin" data-at="1000:lfoc 2150:-lfoc"><em data-type="1200:90" data-txt="אבי כהן"></em><i>שם מלא</i></span>
     <span class="lin" data-at="2150:lfoc 3300:-lfoc"><em data-type="2300:80" data-txt="050-1234567"></em><i>טלפון</i></span>
     <span class="lgo" data-at="3700:xpress 3950:-xpress">קבלו הצעת מחיר</span>
     <div class="lok xfi" data-on="4000"><i>${CHK}</i><b>קיבלנו!</b><small>נחזור אליך תוך שעה</small></div>
    </div>
   </div>
   <div class="lben">${BEN.map(b=>`<div><b>${b[0]}</b><span>${b[1]}</span></div>`).join('')}</div>
   <div class="lsec"><b>מהפרויקטים האחרונים</b><div class="lgal"><i style="--g:linear-gradient(160deg,#9cc5e8,#d6c3a5)"></i><i style="--g:linear-gradient(160deg,#f3d9b5,#8b6f4e)"></i><i style="--g:linear-gradient(160deg,#a7c4a0,#d6c3a5)"></i></div></div>
   <div class="zrev"><b>★★★★★</b><p>"מקצועיים, עמדו בזמנים, והפרגולה פשוט מושלמת."</p><small>יעל, רעננה</small></div>
   <div class="lcta"><b>רוצים פרגולה כזו?</b><span>השאירו פרטים</span></div>
  </div>
  <div class="zcur" data-at="800:lc1 3200:lc2 4600:zc0">${CUR}</div>
 </div><div class="zbase"></div></div>
 <div class="zph"><div class="zps"><div class="zpp">
  <div class="zhd"><b class="zlg">Sky<i>Shade</i></b></div>
  <div class="lhero s">${PERG}<div class="lsh"></div><div class="ltx"><h5>הפרגולה שתשדרג<br>לכם את הבית</h5></div></div>
  <div class="lform s"><b>הצעת מחיר תוך שעה</b><span class="lin"><i>שם מלא</i></span><span class="lin"><i>טלפון</i></span><span class="lgo">קבלו הצעת מחיר</span></div>
  <div class="lben s">${BEN.map(b=>`<div><b>${b[0]}</b><span>${b[1]}</span></div>`).join('')}</div>
 </div><span class="lwa">${WA}</span></div></div>
 <div class="zchip"><i></i>נטען ב-0.8 שנ׳</div>
 <div class="xtoast xgood zt xfi" data-on="4400"><i>${CHK}</i>ליד חדש: אבי כהן · פרגולה</div>
</div>`;
})();
