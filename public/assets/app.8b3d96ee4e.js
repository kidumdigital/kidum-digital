
{
const $=id=>document.getElementById(id),Hd=document.documentElement;
const sysReduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let still=sysReduce,kick=()=>{};
const IC=window.ICONS||{},IL=window.IL||{};
const brand=(k,c)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${c}" d="${IC[k]||''}"/></svg>`;
['waPath','waIcon2','waIcon3'].forEach(i=>$(i).setAttribute('d',IC.siWhatsapp||''));$('phIcon').setAttribute('d',IC.phone||'');
const go=sysReduce?'auto':'smooth',BOLT='<svg aria-hidden="true"><use href="#b"/></svg>';
const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};

const SI={
web:'<rect x="3" y="5" width="26" height="20" rx="4" stroke="#0B0F1A" stroke-width="2.4" fill="none"/><path d="M3 11h26" stroke="#0B0F1A" stroke-width="2.4"/>',
crm:'<path d="M9 10h14M9 10l7 13M23 10l-7 13" stroke="#0B0F1A" stroke-width="2.2" fill="none"/><circle cx="9" cy="10" r="3.4" stroke="#0B0F1A" stroke-width="2.2" fill="#fff"/><circle cx="23" cy="10" r="3.4" stroke="#0B0F1A" stroke-width="2.2" fill="#fff"/><circle cx="16" cy="23" r="3.4" stroke="#00B5A8" stroke-width="2.2" fill="#fff"/>',
ai:'<rect x="5" y="8" width="22" height="16" rx="6" stroke="#0B0F1A" stroke-width="2.4" fill="none"/><path d="M12.5 16h.01M19.5 16h.01" stroke="#00B5A8" stroke-width="4" stroke-linecap="round"/><path d="M16 3.5V8" stroke="#0B0F1A" stroke-width="2.4" stroke-linecap="round"/>',
ads:'<path d="M6 27V17M13 27V10M20 27V19M27 27V6" stroke="#0B0F1A" stroke-width="2.6" stroke-linecap="round"/>',
seo:'<circle cx="14" cy="14" r="8" stroke="#0B0F1A" stroke-width="2.4" fill="none"/><path d="M20 20l7 7" stroke="#00B5A8" stroke-width="2.6" stroke-linecap="round"/>',
soc:'<path d="M16 26s-10-6-10-12.5a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3C26 20 16 26 16 26z" stroke="#0B0F1A" stroke-width="2.4" fill="none"/>'};
const SVC=[
{k:"web",t:"בניית אתרים",s:"אתרים שמוכרים גם בשתיים בלילה",d:"האתר הוא איש המכירות היחיד שלא הולך הביתה. כל עמוד נבנה סביב פעולה אחת: שהגולש ישאיר פרטים או יקנה. מהיר, נגיש ומחובר מראש לקמפיינים ולמערכת הלידים.",
 gets:[["בנוי להמרות","מבנה, טקסטים וכפתורים שמובילים את הגולש לפעולה."],["מהיר ונגיש","טעינה מהירה בנייד, תקן נגישות ו-SEO טכני מהיום הראשון."],["מחובר לכל השאר","כפתור וואטסאפ, טופס לידים, פיקסלים ואנליטיקס מוגדרים מראש."]],
 subs:[["אתר תדמית","אתר שבונה אמון מהשנייה הראשונה, עם דרך ברורה ליצור קשר."],["פיתוח אתרים בקוד מותאם","אתר בקוד פתוח, שנבנה מאפס בדיוק לפי הצורך. כל רעיון, כל פיצ׳ר וכל חוויה שאתם יכולים לדמיין, אנחנו יכולים לפתח."],["חנות אינטרנט","חנות שנוח לקנות בה מהנייד, עם סליקה, משלוחים וניהול מוצרים פשוט."],["אתרים לעסקים","אתר שנבנה סביב המטרה העסקית שלכם, בקצב ובתקציב של העסק."],["דפי נחיתה","עמוד אחד, מסר אחד, פעולה אחת. נבנה לקמפיין ונבדק בגרסאות."],["נגישות אתרים","התאמה לתקן הנגישות הישראלי, כולל הצהרת נגישות ובדיקה מסודרת."]],
 faq:[["כמה זמן לוקח לבנות אתר?","אתר תדמית או קטלוג מוכן בדרך כלל תוך 7 עד 10 ימי עסקים. חנות או אתר גדול לוקחים יותר, לפי היקף התוכן."],["האתר יהיה שלי?","כן. האתר, הדומיין והתוכן רשומים על שמכם."]],
 wa:"היי, אני צריך אתר חדש לעסק. אשמח לקבל הצעת מחיר ולשמוע איך זה עובד."},
{k:"crm",t:"פיתוח מערכות, CRM ואוטומציות",s:"אפס לידים שנשכחים",d:"כשהפניות מפוזרות בין וואטסאפ, אקסל ופתקים, כסף הולך לאיבוד. אנחנו מרכזים הכול במערכת אחת שמותאמת לעסק, ומוסיפים אוטומציות שעושות את המעקב במקומכם.",
 gets:[["הכול במקום אחד","כל ליד מכל ערוץ נכנס לאותה מערכת, עם אפליקציה בעברית."],["מעקב שקורה לבד","תזכורות, הודעות המשך ושינויי סטטוס אוטומטיים."],["רואים מה עובד","מספרים חכמים ודוחות שמראים מאיזה קמפיין הגיעה כל עסקה."]],
 subs:[["בניית CRM בהתאמה אישית","מערכת שנבנית סביב תהליך המכירה שלכם, ולא להפך."],["אוטומציה עסקית","חיבור בין הכלים שכבר יש לכם, כך שמשימות חוזרות קורות לבד."],["מערכת דיוור","ניוזלטרים והודעות לקהל הנכון ברגע הנכון."],["פיתוח אפליקציות","אפליקציה לעסק או ללקוחות שלכם, מאפיון ועד פרסום בחנויות."]],
 faq:[["אפשר לחבר את המערכת לאתר ולקמפיינים?","כן. החיבור לאתר, לטפסים ולקמפיינים הוא חלק מההקמה."],["צריך ידע טכני?","לא. אנחנו מקימים, מדריכים ומלווים, והאפליקציה פשוטה לשימוש בטלפון."]],
 wa:"היי, אני רוצה לעשות סדר בלידים ובתהליכים של העסק. אשמח לשמוע על מערכת CRM בהתאמה אישית."},
{k:"ai",t:"סוכני AI ועוזרים דיגיטליים",s:"תשובה לכל פנייה תוך שניות",d:"לקוח שלא קיבל תשובה תוך דקות כבר פונה למתחרה. העוזרים הדיגיטליים שלנו עונים בעברית טבעית, אוספים פרטים ומעבירים לכם רק את מי שמוכן להתקדם.",
 gets:[["זמין 24/7","תשובה תוך שניות, גם בלילה ובסופי שבוע."],["מדבר בשפה שלכם","מאומן על המידע של העסק, בטון של המותג."],["עובד עם הצוות","מסנן, מתעד במערכת ומעביר לנציג כשצריך."]],
 subs:[["בוט וואטסאפ לעסקים","עונה בוואטסאפ, קובע תורים ושולח מידע, מהמספר של העסק."],["צ׳אט בוט לאתר","נציג שמחכה לכל גולש, עונה על שאלות והופך ביקור לפנייה."],["מענה במסנג׳ר ובאינסטגרם","תגובה מיידית להודעות ולתגובות ברשתות."],["מענה ראשוני טלפוני AI","עונה כשאין מי שירים, אוסף פרטים ומעביר סיכום לצוות."],["בוט עזר למכירות","מלווה את הלקוח עד הסגירה ומעדכן את המוכר."],["בוט טיקטוק","הופך תגובות והודעות בטיקטוק לפניות מסודרות."],["הטמעת AI וייעוץ","ממפים איפה AI יחסוך זמן וכסף, ומטמיעים את הכלים בצוות."]],
 faq:[["הבוט יענה בצורה רובוטית?","לא. הוא מנוסח בעברית טבעית, בטון של העסק, ואנחנו משפרים אותו לאורך הזמן."],["מה קורה כשהבוט לא יודע לענות?","הוא מעביר את השיחה לאדם מהצוות, עם סיכום של מה שכבר נאמר."]],
 wa:"היי, ראיתי שאתם בונים סוכני AI ובוטים לוואטסאפ. אשמח לשמוע איך זה יכול לעבוד אצלי."},
{k:"ads",t:"קידום ממומן",s:"כל שקל צריך להחזיר את עצמו",d:"אנחנו לא מחפשים קליקים. אנחנו מחפשים לקוחות. כל קמפיין עובר את שיטת A·B·C: בודקים קריאייטיב, בודקים קהלים, ומגדילים רק את מה שמכניס.",
 gets:[["אופטימיזציה כל יום","קמפיינר שעובר על הקמפיינים כל יום."],["קריאייטיב שעוצר גלילה","מודעות וסרטונים שנבדקים בכמה גרסאות במקביל."],["דוח בשפה של כסף","כמה יצא, כמה נכנס, ומה ההחזר על כל שקל."]],
 subs:[["שיווק בגוגל","מופיעים מול מי שמחפש בדיוק את מה שאתם מוכרים."],["שיווק במטא","פייסבוק ואינסטגרם עם קהלים מדויקים וקריאייטיב שמתחלף."],["שיווק בטיקטוק","מגיעים לקהל צעיר עם תוכן שמרגיש טבעי לפלטפורמה."],["שיווק בלינקדאין","פונים למקבלי החלטות לפי תפקיד, תעשייה וגודל חברה."],["פרסום ביוטיוב","סרטונים שמגיעים לקהל הנכון, לפני ובאמצע מה שהוא צופה."]],
 faq:[["גוגל או רשתות חברתיות?","בגוגל פוגשים מי שכבר מחפש. ברשתות יוצרים ביקוש. רוב העסקים מרוויחים מהשילוב."],["מה התקציב המינימלי?","תלוי בתחום ובתחרות. בשיחת האבחון נמליץ על תקציב שמאפשר לבדוק ולהגיע לתוצאות."]],
 wa:"היי, אשמח לבדוק איך אפשר להביא לי יותר לידים מהקמפיינים ולהוזיל את עלות הליד."},
{k:"seo",t:"קידום אתרים אורגני",s:"ראשונים בגוגל ובתשובות של ה-AI",d:"כשמחפשים את מה שאתם מוכרים, אתם צריכים להיות שם, בלי לשלם על כל קליק. אנחנו משלבים קידום אורגני עם התחום החדש: לגרום ל-ChatGPT ולמנועי AI להמליץ עליכם.",
 gets:[["מחקר שמכוון לכסף","מילות מפתח שמביאות קונים, לא רק תנועה."],["תוכן שעונה על שאלות","עמודים שגוגל ומנועי ה-AI אוהבים לצטט."],["דוח שקוף","מיקומים, תנועה ופניות, חודש אחרי חודש."]],
 subs:[["קידום אורגני בגוגל","קידום טכני, תוכן וקישורים שמעלים את האתר לעמוד הראשון."],["קידום במנועי AI (GEO)","מכינים את העסק להופיע בתשובות של ChatGPT, Gemini ו-Perplexity."]],
 faq:[["תוך כמה זמן רואים תוצאות?","קידום אורגני הוא תהליך. שיפורים ראשונים נראים בדרך כלל אחרי כמה חודשים, והתוצאות מצטברות."],["מה זה GEO?","קידום שמטרתו שמנועי AI יכירו את העסק שלכם וימליצו עליו."]],
 wa:"היי, אני מתעניין בקידום אורגני. אשמח לדעת איך להעלות את העסק בגוגל ובמנועי AI."},
{k:"soc",t:"סושיאל ותוכן",s:"תוכן שאנשים עוצרים בשבילו",d:"הרשתות הן חלון הראווה של העסק. אנחנו מנהלים, כותבים, מעצבים ומפיקים תוכן בקצב קבוע, כדי שהמותג יישאר בראש של הלקוחות עד שהם מוכנים לקנות.",
 gets:[["תוכנית תוכן חודשית","פוסטים, סטוריז וסרטונים מתוכננים ומאושרים מראש."],["סטודיו בבית","קופירייטינג, עיצוב ועריכת וידאו תחת צוות אחד."],["תוכן שעובד גם בקמפיינים","כל מה שמצולם ונכתב משמש גם למודעות ולאתר."]],
 subs:[["ניהול סושיאל","ניהול שוטף של הנוכחות ברשתות, כולל תגובות והודעות."],["יצירת תוכן","רעיונות, קופי ועיצוב לפוסטים, סטוריז ורילס."],["ימי צילום","יום צילום מתוכנן, שממנו יוצאים סרטונים לרשתות ולקמפיינים."],["גרפיקה ומיתוג","לוגו, שפה עיצובית וחומרים שיווקיים שנראים כמו מותג אחד."],["ניהול עמודי מטא","פייסבוק ואינסטגרם בקצב קבוע ובשפה אחידה."],["ניהול עמודי טיקטוק","תוכן שמדבר בשפה של טיקטוק."],["ניהול עמודי לינקדאין","מיצוב מקצועי שמביא פניות מעסקים."]],
 faq:[["מה כולל יום צילום?","פגישת היכרות, תסריטים מותאמים, יום צילום ועריכה. בסוף מקבלים סדרת סרטונים קצרים."],["אני מאשר את התוכן לפני שהוא עולה?","תמיד. כל פוסט עובר את האישור שלכם."]],
 wa:"היי, אני מחפש מישהו שינהל לי את הסושיאל ויצור תוכן. אשמח לשמוע פרטים."}];

const BY=Object.fromEntries(SVC.map(s=>[s.k,s]));
function GV(k,m,f,p){return k=='web'?f:k=='ai'?p:m}
const LOGOS=[["לה גופרה"],["By Sheila"],["שעת סיפור"],["Wheely"],["Educa"],["Aviana"],["גלידל'ה"],["Seacret"],["הספק"],["מחברים בין אחים"],["Boarder Line"],["שוק יוספטל"],["Imagine"],["Benjamin Elkaim"],["חדרה"],["Global Ski"],["Nature Boys"],["Chiro"],["LetMeBe"],["קלימרו"],["Barbari"],["Sky Canvas"],["G&M Jewelry"],["Moon & Starz"],["באבו"],["El Yam"],["Lily & Nina",1],["Chiquita Table Tennis",1],["Global Ski",1]];
const CLR={0:65,1:41,2:42,3:43,5:44,7:62,10:45,11:46,14:60,16:47,17:48,19:49,21:57,22:50,24:61,25:51};
const NEWC={52:"Goons",53:"Jacob",54:"Neto Fun",55:"אופיר הנדסה",56:"Crystal Clear",58:"שיגעון של נקיון",59:"מונטסורי סטייל",63:"צל תמר",64:"Perfectoline",66:"בריזה פרגולות"};
const RANK=[0,6,28,10,14,63,54,3,66,7,19,2,27,4,26,5,1,22,64,17,25,53,52,21,24,12,11,59,16,13,8,18,55,20,58,56,23,9];
const lg=i=>`/logos/${String(i).padStart(2,'0')}.webp`;
const RS=[["r02","shop","₪24,343","מ-₪405 תקציב פרסום","ROAS 60.1","יומיים, חנות אונליין"],["r18","lead","156 לידים","₪20.66 לליד","לידים","חודש מאי"],["r06","shop","₪74,517","מ-₪5,687 תקציב פרסום","ROAS 13.1","חודש נובמבר"],["r07","shop","₪11,557","מ-₪1,079 תקציב פרסום","ROAS 10.7","חודש ספטמבר"],["r15","lead","154 לידים","₪20.10 לליד","לידים","חודש נובמבר"],["r14","shop","₪31,662","מ-₪7,146 תקציב פרסום","ROAS 4.4","חודש ינואר"],["r20","lead","140 לידים","₪23.02 לליד","לידים","חודש אוקטובר"],["r19","lead","139 לידים","₪22.94 לליד","לידים","חודש אוגוסט"],["r23","lead","123 לידים","₪25.28 לליד","לידים","חודש יוני"]];
const PROJ=[[18,"LetMeBe","מותג ריהוט מונטסורי לילדים. אתר מעוצב וקמפיינים ברשתות ובגוגל שמדברים בדיוק בשפה של המותג.",["אתר","גוגל","רשתות"],"ריהוט לילדים"],[0,"לה גופרה","גלידריה ובית וופל. אתר מכירות ומשלוחים, מיתוג וקמפיינים ברשתות. התחלנו בשלושה חודשי ניסיון, ומאז עברו שלוש שנים.",["אתר מכירות","מיתוג","קמפיינים"],"מסעדנות"],[5,"Aviana","אתר כלבו לרכישת ריהוט ומוצרי חשמל. בנינו להם אתר, מיתוג, קמפיינים ברשתות ובגוגל, וגרפיקות לכל ערוץ.",["אתר","מיתוג","קמפיינים","גרפיקה"],"ריהוט וחשמל"],[1,"נעלי שילה","מותג נעליים. אתר מכירות ומיתוג דיגיטלי שמשדרים איכות, נוחות וסטייל.",["אתר מכירות","מיתוג"],"אופנה"],[28,"Global Ski","חופשות סקי. מערכת CRM שמרכזת את כל הפניות במקום אחד, וקמפיינים ברשתות שמביאים לידים לעונה.",["CRM","קמפיינים","לידים"],"תיירות"],[3,"Wheely","רשת שרצתה למכור גם אונליין. עיצבנו ופיתחנו אתר מכירות, והפעלנו קמפיינים ברשתות ובגוגל שמביאים אליו קונים.",["אתר מכירות","גוגל","רשתות"],"קמעונאות"],[2,"שעת סיפור","מיתוג דיגיטלי, אתר מכירות וקידום ברשתות ובגוגל, שמחברים בין חנויות הרשת לקונים אונליין.",["אתר","מיתוג","קמפיינים"],"רשת חנויות"],[7,"Seacret","מותג בינלאומי שצריך חנות שעובדת. פיתחנו אתר סחר, ומנהלים קמפיינים ברשתות ובגוגל.",["חנות אונליין","קמפיינים"],"מסחר אונליין"],[6,"גלידל׳ה","רשת חנויות גלידה. חיזקנו את הנוכחות בסושיאל, והקמפיינים הגדילו את מחזור המכירות.",["סושיאל","קמפיינים"],"מזון"],[8,"הספק","סופרמרקט למוסדות ועסקים. אתר שמציג את המגוון, וקמפיינים שמביאים לקוחות עסקיים.",["אתר","קמפיינים"],"קמעונאות"],[4,"מכללת Educa","קורסי תכנות אונליין. מלווים אותם מיום השקת האתר, עם קמפיינים מדויקים שמביאים נרשמים.",["קמפיינים","לידים"],"חינוך"],[10,"Boarderline","רשת סניפים של סקייטבורד וגלישה. בנינו כרטיס ביקור דיגיטלי אחד שמחבר את כל הסניפים: ניווט, וואטסאפ ושעות פעילות, בלחיצה.",["כרטיס דיגיטלי","רשת סניפים"],"ספורט"],[64,"Perfecto Line","מערכות פרגולות והצללה פרימיום. בנינו להם מערכת CRM משלהם, מיתוג מחדש, וקמפיינים ברשתות החברתיות ובגוגל.",["CRM","מיתוג מחדש","קמפיינים"],"פרגולות והצללה"],[null,"בריזה פרגולות","פרגולות יוקרה לבית. שיפרנו את מערך המכירות וניהול הלידים, בנינו מיתוג, ומנהלים קמפיינים ברשתות החברתיות.",["מערך מכירות","ניהול לידים","מיתוג","קמפיינים"],"פרגולות"],[9,"מחברים בין אחים","ארגון מתנדבים. אתר עם מערך גיוס מתנדבים, ניהול סושיאל ויצירת פניות.",["אתר","סושיאל","לידים"],"עמותה"],[null,"Unique Jewelry","חנות תכשיטים שמוכרת לעולם. אתר סחר בינלאומי וקמפיינים ברשתות.",["חנות בינלאומית","קמפיינים"],"תכשיטים"],[24,"באבו","ציוד ומזון לבעלי חיים. ליווי שיווקי דיגיטלי, מבניית הנוכחות ברשת ועד הקמפיינים.",["שיווק דיגיטלי","קמפיינים"],"חיות מחמד"],[21,"Sky Canvas","מרקטפלייס שמחבר בין אמנים לקונים. ליווי שיווקי דיגיטלי, מבניית הנוכחות ברשת ועד הקמפיינים.",["שיווק דיגיטלי","קמפיינים"],"מסחר אונליין"]];
const INDS=[["מסעדנות ומזון","M7 3v8M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3M7 11v10M17.5 21V3c-2.2 1-3.5 3.6-3.5 7v3h3.5"],["קוסמטיקה וטיפוח","M9 11h6v10H9zM10 11V7l4-3.5V11M8 21h8"],["ריהוט ועיצוב הבית","M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v6H3zM5 18v2M19 18v2"],["פרגולות ובנייה","M2 8h20M4 8v13M20 8v13M6 5v3M10 5v3M14 5v3M18 5v3M4 13h16"],["אופנה ותכשיטים","M6 4h12l4 5-10 12L2 9zM2 9h20M9 4l3 5 3-5M12 21L9 9M12 21l3-12"],["חינוך והדרכה","M2 9l10-5 10 5-10 5zM6 11v5c3.5 2.5 8.5 2.5 12 0v-5M22 9v6"],["תיירות ואירועים","M3 14l18-8-3 11-5-3-3 4v-5l8-6"],["קמעונאות ורשתות","M5 8h14l-1.2 13H6.2zM9 8V6.5a3 3 0 0 1 6 0V8"],["ארגונים, עמותות ועיריות","M3 10l9-6 9 6M5 10v9M9.5 10v9M14.5 10v9M19 10v9M3 21h18"],["נותני שירות","M3 8h18v12H3zM9 8V5h6v3M3 13h18"],["חברות תוכנה והייטק","M4 5h16v11H4zM2 19h20M9.5 8.5l-2.5 2.5 2.5 2.5M14.5 8.5l2.5 2.5-2.5 2.5"],["ספורט ופנאי","M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3.5 9.5h17M3.5 14.5h17M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"]];
const VALS=[["ב","בהירות","מספרים, לא סיפורים. כל לקוח יודע בכל רגע כמה הוציא ומה קיבל."],["ר","רעב","לא מסתפקים בממוצע של השוק. כל קמפיין צריך לנצח את הקודם."],["ק","קצב","מהירות היא יתרון תחרותי. מרעיון לאוויר תוך 48 שעות."]];
const VO=[["שילת גאון","בעלים, Venis Group","p0","מהר מאוד הבנתם את צרכי העסק והגדרתם יעדים. כבר שנתיים של ליווי צמוד ומקצועי, שלב אחרי שלב, ואכפתיות כלפי הלקוח שלא פוגשים בכל מקום."],["שירן בלומנפלד","בעלים, LetMeBe","p1","ההשקעה, הזמינות, הסבלנות והקמפיינים המטורפים. מהרגע הראשון קראתם אותנו נכון וזיהיתם את ה-DNA של המותג."],["גלעד","בעלים, La Goffre","p2","התחלנו בשלושה חודשי ניסיון, ומאז עברו שלוש שנים. תוצאות מדהימות ואין סוף ליצירתיות ולזמינות."],["עידו ברנא","בעלים, מכללת Educa","p3","מלווים אותנו מיום השקת האתר. עם אסטרטגיה נכונה וקמפיינים מדויקים הגענו לכמות נרשמים גדולה מאוד."],["עדי כהן","בעלים, שעת סיפור","p4","רצינו לפרסם חכם ומדויק יותר. מהרגע הראשון קיבלנו פתרון לכל שאלה, והיום זו כבר חברות."],["עדי לובלסקי","בעלים, Songevent","p5","פיתחו עבורי אתר תדמית ללידים. האתר משגשג והפניות לא מפסיקות להגיע."],["עודד צימרמן","בעלים, 365 TLV","p6","שירות מצוין, זמינות 24/7 וגמישות מחשבתית. פרטנרים שאי אפשר לבקש טובים מהם."],["איתי פלדמן","מנכ״ל, Aviana","p7","הם איתנו מהיום הראשון של חנות הריהוט ומוצרי החשמל שלנו. הם לא עוד ספק, הם חברים: מחויבים, יצירתיים ועם תודעת שירות גבוהה מאוד."]];
const REV=[["Adi Lubelski","סייעו לי רבות בבנייה ובשיווק של האתר. אתר תדמית מקצועי מעל לציפיות."],["Shilat Yosefov","ליווי צמוד והסבר מפורט שלב אחרי שלב. מרוצה מאוד וממליצה לכל אחד."],["Oded Ben Arzi","תחושת אכפתיות מלאה ושיתוף פעולה שקוף לאורך כל התהליך."],["Pnina Ratzon","שירות מסור, אכפתי ומקצועי. בנו עבורי דף נחיתה לעסק."],["Omer Amrani","בנו לי אתר תדמית לשירותי מיזוג אוויר. יוצא מן הכלל."],["Amit Karniel","אדיבות, אכפתיות ומקצועיות. בדיוק מה שחיפשתי."],["Sharon Elimeleh","בנו בשבילי אתר קטלוג למספרה. מרוצה מאוד, ואמשיך להמליץ."],["Oz Levy","ליווי צמוד והדוק. לא מתפשרים, והתוצר הסופי מעל הציפיות."],["Marie Vikovich","קשובים לכל בקשה, אכפתיים ומסורים למטרת הלקוח."]];
const FAQ=[
["למה לבחור דווקא בקידום דיגיטל?",`<p>כי אנחנו מתחייבים לתוצאה, לא רק למשימה. לפני שמתחילים אנחנו בודקים את השוק, את המתחרים ואת סיכויי ההצלחה, ומתחייבים רק למה שאנחנו יודעים לעמוד בו.</p><p>מאז 2017 ליווינו מותגים צעירים, עסקים מבוססים ורשתות מוכרות, ואנחנו בונים קשר לטווח ארוך: מרתון, לא ספרינט.</p>`],
["איך שיווק דיגיטלי יכול לעזור לעסק שלי?",`<ul><li><b>חשיפה לקהל הנכון:</b> מגיעים לאנשים לפי מה שהם מחפשים, מתעניינים בו ואיפה הם גרים.</li><li><b>יותר פניות ומכירות:</b> כל קמפיין בנוי סביב פעולה אחת, השארת פרטים או רכישה.</li><li><b>נוכחות מכל כיוון:</b> הלקוח פוגש אתכם בגוגל, ברשתות ובאתר, ובוחר בכם כשהוא מוכן לקנות.</li></ul>`],
["גוגל או רשתות חברתיות, מה עדיף?",`<p>בגוגל פוגשים מי שכבר מחפש את מה שאתם מוכרים, ולכן הפניות חמות. ברשתות החברתיות יוצרים ביקוש ובונים מותג לפי תחומי עניין וקהלים.</p><p>לרוב העסקים השילוב עובד הכי טוב. עורך דין, למשל, יפרח בגוגל, וחנות אופנה תצמח ברשתות.</p>`],
["תוך כמה זמן רואים תוצאות?",`<p>בקמפיינים ממומנים מקבלים נתונים ופניות כבר בימים הראשונים, ומשפרים בהדרגה בשיטת A·B·C. קידום אורגני הוא תהליך ארוך יותר, שבונה תוצאות שמצטברות לאורך חודשים.</p>`],
["איך אדע שזה באמת עובד?",`<p>בסוף כל חודש תקבלו דוח ושיחה, עם מה שבאמת מעניין: <b>כמה יצא, כמה נכנס, ומה ההחזר על הוצאות הפרסום (ROAS)</b>. ועוד גרף שמראה את המגמה מחודש לחודש.</p>`],
["יש לכם מערכת לניהול לידים?",`<p>כן. כל הפניות מהאתר, מהקמפיינים ומהטפסים מגיעות למערכת אחת עם אפליקציה בעברית: סטטוסים, תזכורות ומעקב אחרי כל פנייה.</p><p>אפשר להוסיף מספרים חכמים שמראים מאיזה קמפיין הגיעה כל שיחה ומקליטים אותה לבקרת איכות.</p>`],
["מה כולל ניהול עמודי פייסבוק ואינסטגרם?",`<ul><li>פוסטים קבועים לאורך כל החודש, לפי תוכנית תוכן.</li><li>עיצוב מקצועי לכל פוסט.</li><li>קופירייטינג בסגנון של המותג.</li><li>כל תוכן עולה רק אחרי האישור שלכם.</li></ul>`],
["מה כולל יום צילום?",`<p><b>לנותני שירות:</b> פגישת היכרות, טקסטים שיווקיים מותאמים, יום צילום ארוך, ובסוף סדרת סרטונים קצרים לרשתות ולקמפיינים.</p><p><b>למוצרים:</b> שיחת היכרות, יום צילום, סרטון תדמית של עד דקה וסרטוני סטורי קצרים.</p>`],
["כמה עולה לבנות אתר?",`<p>תלוי בסוג האתר ובהיקף: דף נחיתה, אתר תדמית, קטלוג או חנות. אחרי שיחת אפיון קצרה תקבלו הערכת מחיר מסודרת.</p>`],
["כמה עולה להתחיל לשווק?",`<p>אין מחיר אחד: יש עסקים שמספיקה להם פלטפורמה אחת, ויש כאלה שצריכים גם תוכן, גרפיקה ודיוור. אחרי שיחת האבחון נבנה הצעה שקופה, בלי הפתעות.</p>`],
["מה זה קידום במנועי AI (GEO)?",`<p>יותר ויותר אנשים שואלים את ChatGPT ודומיו במקום לחפש בגוגל. GEO היא העבודה שגורמת למנועים האלה להכיר את העסק שלכם ולהמליץ עליו.</p>`]];
const LEGAL0={
"privacy":["מדיניות פרטיות",[["איזה מידע אנחנו אוספים","פרטים שאתם משאירים בטפסים (שם, טלפון, אימייל ותחום העניין), ונתוני שימוש אנונימיים באמצעות עוגיות וכלי מדידה (Google Analytics, Meta ו-Microsoft Clarity, שמציג לנו מפות חום והקלטות של אופן השימוש באתר בלי מה שמוקלד בטפסים)."],["למה אנחנו משתמשים במידע","כדי לחזור אליכם, לתת שירות, לשפר את האתר ולמדוד את יעילות הקמפיינים."],["שיתוף מידע","איננו מוכרים מידע. מידע עשוי לעבור לספקי שירות שעובדים עבורנו (אחסון, CRM, כלי מדידה), רק לצורך מתן השירות."],["אבטחה","אנחנו נוקטים אמצעים מקובלים לאבטחת המידע."],["הזכויות שלכם","אפשר לבקש לעיין במידע שנשמר עליכם, לתקן אותו או למחוק אותו."]]],
"a11y-statement":["הצהרת נגישות",[["המחויבות שלנו","אנחנו פועלים כדי שהאתר יהיה נגיש לכל אדם, בהתאם לתקן הישראלי 5568 ולהנחיות WCAG 2.1 ברמה AA."],["מה עשינו באתר","ניווט מלא במקלדת, תיאורים לתמונות, ניגודיות תקינה, כותרות מובנות, תפריט התאמות ואפשרות לעצור אנימציות."],["נתקלתם בבעיה?","ספרו לנו ונטפל בהקדם. פרטי רכז הנגישות יופיעו כאן."]]],
"terms":["תנאי שימוש",[["כללי","השימוש באתר כפוף לתנאים אלה. התכנים נועדו למידע כללי."],["קניין רוחני","התכנים, העיצובים והסימנים באתר שייכים ל-Kidum Digital או לבעלי הזכויות בהם."],["תוצאות","הדוגמאות לתוצאות מתייחסות ללקוחות ולתקופות מסוימים. תוצאות משתנות מעסק לעסק."]]],
"cookies":["מדיניות עוגיות",[["מה הן עוגיות","קבצים קטנים שנשמרים בדפדפן ועוזרים לאתר לעבוד ולמדוד שימוש."],["באילו עוגיות אנחנו משתמשים","עוגיות הכרחיות, ועוגיות מדידה ופרסום (למשל Google ו-Meta). בנוסף אנחנו משתמשים ב-Microsoft Clarity, שמראה לנו מפות חום והקלטות אנונימיות של אופן השימוש באתר, כדי לשפר אותו. מה שמוקלד בטפסים לא מוקלט. עוגיות המדידה, הפרסום ו-Clarity נטענות רק אם אישרתם עוגיות, ולא אם בחרתם \"רק הכרחיות\"."],["איך לשלוט בעוגיות","אפשר לחסום או למחוק עוגיות דרך הגדרות הדפדפן."]]]};


const SOC=[["Instagram","siInstagram","https://www.instagram.com/kidum.digital/"],["Facebook","siFacebook",""],["TikTok","siTiktok",""],["LinkedIn","siLinkedin",""]];
const WA_NUM='972509092293';const waUrl=m=>`https://wa.me/${WA_NUM}?text=${encodeURIComponent(m)}`;

const LEGAL=Object.assign({},LEGAL0,window.LEGAL2||{});
const SL={ads:'paid-advertising',web:'website-building',soc:'social-media',seo:'seo',ai:'ai-agents',crm:'crm-automation'},SLR=Object.fromEntries(Object.entries(SL).map(([k,v])=>[v,k]));window.KD_BY=BY;
/* ---------- render ---------- */
const svgI=k=>`<svg viewBox="0 0 32 32" aria-hidden="true">${SI[k]}</svg>`;
const lcard=i=>{const f=CLR[i]??i,name=NEWC[i]||LOGOS[i][0],color=f!==i||i>=52||LOGOS[i][1];return `<div class="lc"><img src="${lg(f)}" alt="${name}"${color?'':' class="mono"'}></div>`};
const rowA=RANK.filter((x,i)=>i%2===0).map(lcard).join(''),rowB=RANK.filter((x,i)=>i%2).map(lcard).join('');
const dup=s=>s+s.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"');
$('belt').innerHTML=dup(rowA);$('belt2').innerHTML=dup(rowB);
/* first look: the priority logos sit in view when the reel appears, then the belt starts moving */
(()=>{const A=$('belt'),B=$('belt2');A.classList.add('hold');B.classList.add('hold');A.dataset.k=6;B.dataset.k=5;
 const iv=setInterval(()=>{const u=$('under');if(u&&+getComputedStyle(u).opacity>.02){clearInterval(iv);A.classList.remove('hold');B.classList.remove('hold')}},150)})();
$('mega').innerHTML=SVC.map(s=>`<div><h4><a href="/services/${SL[s.k]}"><span class="mi">${svgI(s.k)}</span>${s.t}</a></h4><ul>${s.subs.map((x,i)=>`<li><a href="/services/${SL[s.k]}/${i}">${x[0]}</a></li>`).join('')}</ul></div>`).join('');
$('mbody').innerHTML=`<div class="macc"><button type="button" aria-expanded="false">שירותים</button><div class="msub">${SVC.map(s=>`<a class="all" href="/services/${SL[s.k]}">${s.t}</a>`).join('')}</div></div>`+[["results","תוצאות"],["work","פרויקטים"],["method","השיטה"],["about","מי אנחנו"],["guides","מדריכים"],["voices","לקוחות מספרים"],["faq","שאלות ותשובות"],["contact","צור קשר"]].map(x=>x[0]==='about'||x[0]==='guides'?`<a class="mlink" href="/${x[0]}">${x[1]}</a>`:`<a class="mlink" href="#" data-to="${x[0]}">${x[1]}</a>`).join('');
document.querySelectorAll('.macc>button').forEach(b=>b.onclick=()=>{const on=b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',String(on))});

$('fSvc').innerHTML=['ads','web','soc','seo','ai','crm'].map(k=>BY[k]).map(s=>`<li><a href="/services/${SL[s.k]}">${s.t}</a></li>`).join('');
$('social').innerHTML=SOC.map(s=>s[2]?`<a href="${s[2]}" target="_blank" rel="noopener" aria-label="${s[0]} של קידום דיגיטל">${brand(s[1],'currentColor').replace('fill="currentColor"','')}</a>`:`<span class="sicon" role="img" aria-label="${s[0]}">${brand(s[1],'currentColor').replace('fill="currentColor"','')}</span>`).join('');
/* v20 results: whole section rises on desktop */
(function(){const s=$('results');if(!s||sysReduce||!matchMedia('(min-width:1024px) and (hover:hover)').matches)return;s.classList.add('rwait');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){s.classList.add('rgo');s.classList.remove('rwait');io.disconnect();setTimeout(()=>s.classList.remove('rgo'),1400)}}),{threshold:0,rootMargin:'0px 0px -12% 0px'});io.observe(s)})();
/* v20 expertise: 12 animated icons */
const BGC='<circle class="xbg" cx="40" cy="40" r="34" fill="#12D8C81a"/>';
const EXI={
ads:BGC+'<g class="x-shake"><path d="M17 34h8l22-12v36L25 46h-8a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z" fill="#fff"/><path d="M25 46l4 14h7l-3-12z" fill="#12D8C8"/><path class="x-flick" d="M36 27l-6 9h4l-1.5 7 6.5-9.5h-4z" fill="#0B0F1A"/></g><path class="x-wave" d="M54 31c3 2.5 4.5 5.5 4.5 9s-1.5 6.5-4.5 9" stroke="#12D8C8" stroke-width="3.2" fill="none" stroke-linecap="round"/><path class="x-wave d2" d="M60 25c5 4 7.5 9 7.5 15s-2.5 11-7.5 15" stroke="#12D8C8" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
content:BGC+'<rect x="18" y="14" width="36" height="50" rx="5" fill="#fff"/><path class="x-draw" pathLength="1" d="M24 26h22M24 34h18M24 42h22M24 50h12" stroke="#0B0F1A" stroke-width="3" stroke-linecap="round" fill="none"/><g class="x-write"><path d="M50 52l14-22 5 3-14 22-6 3z" fill="#12D8C8"/><path d="M49 58l1-5 5 3z" fill="#0B0F1A"/></g><path class="x-spark" d="M64 14l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#fff"/>',
brand:BGC+'<path d="M40 14c-15 0-26 11-26 25 0 13 10 23 21 23 5 0 6-3 5-6-1-4 1-7 5-7h6c9 0 15-6 15-14 0-12-12-21-26-21z" fill="#fff"/><circle class="x-pop" cx="28" cy="34" r="5" fill="#12D8C8"/><circle class="x-pop d2" cx="38" cy="24" r="5" fill="#0B0F1A"/><circle class="x-pop d3" cx="51" cy="26" r="5" fill="#FF7AA8"/><circle class="x-pop d4" cx="57" cy="37" r="5" fill="#FFC94D"/><g class="x-bob"><path d="M58 52l12-14 3 3-12 14z" fill="#12D8C8"/><path d="M56 54c-3 1-4 4-5 8 4-1 7-2 8-5z" fill="#0B0F1A"/></g>',
strategy:BGC+'<circle cx="38" cy="42" r="24" fill="#fff"/><circle cx="38" cy="42" r="16" fill="#12D8C8"/><circle cx="38" cy="42" r="9" fill="#fff"/><circle class="x-hit" cx="38" cy="42" r="4" fill="#0B0F1A"/><g class="x-arrow"><path d="M38 42L64 16" stroke="#0B0F1A" stroke-width="3.5" stroke-linecap="round"/><path d="M60 12l10-2-2 10-4-4z" fill="#0B0F1A"/></g>',
social:BGC+'<rect x="22" y="12" width="30" height="54" rx="7" fill="#fff"/><rect x="26" y="19" width="22" height="22" rx="4" fill="#12D8C8"/><circle cx="32" cy="26" r="3" fill="#fff"/><path d="M26 39l7-7 5 5 3-3 7 7v-1H26z" fill="#0B0F1A55"/><rect x="26" y="46" width="16" height="3" rx="1.5" fill="#0B0F1A"/><rect x="26" y="52" width="22" height="3" rx="1.5" fill="#0B0F1A40"/><path class="x-float" d="M60 44c-2.2-2.7-6.4-1.4-6.4 1.8 0 3.6 6.4 7.2 6.4 7.2s6.4-3.6 6.4-7.2c0-3.2-4.2-4.5-6.4-1.8z" fill="#FF7AA8"/><path class="x-float d2" d="M66 38c-1.7-2-4.8-1-4.8 1.3 0 2.7 4.8 5.4 4.8 5.4s4.8-2.7 4.8-5.4c0-2.3-3.1-3.3-4.8-1.3z" fill="#12D8C8"/><path class="x-float d3" d="M58 40c-1.4-1.7-4-.9-4 1.1 0 2.3 4 4.5 4 4.5s4-2.2 4-4.5c0-2-2.6-2.8-4-1.1z" fill="#fff"/>',
web:BGC+'<rect x="10" y="16" width="56" height="42" rx="6" fill="#fff"/><path d="M10 22a6 6 0 0 1 6-6h44a6 6 0 0 1 6 6v3H10z" fill="#12D8C8"/><circle cx="16" cy="20.5" r="1.6" fill="#0B0F1A"/><circle cx="21" cy="20.5" r="1.6" fill="#0B0F1A"/><rect class="x-build" x="16" y="30" width="26" height="5" rx="2.5" fill="#0B0F1A"/><rect class="x-build d2" x="16" y="39" width="20" height="3" rx="1.5" fill="#0B0F1A55"/><rect class="x-build d3" x="16" y="46" width="14" height="6" rx="3" fill="#12D8C8"/><rect class="x-build d4" x="46" y="30" width="14" height="22" rx="3" fill="#12D8C855"/><g class="x-click"><path d="M50 48l13 5-5.5 2 4 6-3 2-4-6-4.5 3.5z" fill="#0B0F1A" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></g>',
shop:BGC+'<g class="x-roll"><path d="M12 22h8l6 26h30l6-18H23" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="30" cy="57" r="4.5" fill="#12D8C8"/><circle cx="52" cy="57" r="4.5" fill="#12D8C8"/></g><rect class="x-drop" x="30" y="30" width="10" height="10" rx="2" fill="#12D8C8"/><rect class="x-drop d2" x="43" y="30" width="10" height="10" rx="2" fill="#FFC94D"/>',
wa:BGC+'<path class="x-in" d="M12 20a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H26l-8 7v-7a6 6 0 0 1-6-6z" fill="#fff"/><path class="x-in d2" d="M30 44a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6h-2v7l-8-7H36a6 6 0 0 1-6-6z" fill="#12D8C8"/><circle class="x-dot" cx="23" cy="27" r="3" fill="#0B0F1A"/><circle class="x-dot d2" cx="32" cy="27" r="3" fill="#0B0F1A"/><circle class="x-dot d3" cx="41" cy="27" r="3" fill="#0B0F1A"/><rect x="37" y="48" width="22" height="3" rx="1.5" fill="#0B0F1A"/><rect x="37" y="54" width="14" height="3" rx="1.5" fill="#0B0F1A80"/>',
photo:BGC+'<path d="M14 28a5 5 0 0 1 5-5h8l4-6h18l4 6h8a5 5 0 0 1 5 5v26a5 5 0 0 1-5 5H19a5 5 0 0 1-5-5z" fill="#fff"/><circle cx="40" cy="41" r="13" fill="#0B0F1A"/><circle class="x-spin" cx="40" cy="41" r="9" fill="none" stroke="#12D8C8" stroke-width="3" stroke-dasharray="6 4"/><circle cx="40" cy="41" r="4" fill="#12D8C8"/><rect x="56" y="27" width="6" height="4" rx="1.5" fill="#12D8C8"/><path class="x-flash" d="M64 6l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFF6B0"/>',
crm:BGC+'<path d="M12 18h56l-20 22v18l-16 8V40z" fill="#fff"/><path d="M12 18h56l-6 7H18z" fill="#12D8C8"/><circle class="x-fall" cx="28" cy="6" r="3.5" fill="#12D8C8"/><circle class="x-fall d2" cx="40" cy="6" r="3.5" fill="#FFC94D"/><circle class="x-fall d3" cx="52" cy="6" r="3.5" fill="#FF7AA8"/><g class="x-pop d4"><circle cx="58" cy="58" r="11" fill="#12D8C8"/><path d="M52.5 58.5l4 4 7.5-8" stroke="#0B0F1A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>',
seo:BGC+'<rect class="x-grow" x="14" y="38" width="9" height="22" rx="2" fill="#12D8C880"/><rect class="x-grow d2" x="27" y="30" width="9" height="30" rx="2" fill="#12D8C8"/><rect class="x-grow d3" x="40" y="20" width="9" height="40" rx="2" fill="#fff"/><g class="x-scan"><circle cx="54" cy="44" r="10" fill="#0B0F1Acc" stroke="#fff" stroke-width="3.5"/><path d="M61 51l8 8" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M50 45l3 3 5-6" stroke="#12D8C8" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>',
ai:BGC+'<line x1="40" y1="12" x2="40" y2="22" stroke="#fff" stroke-width="3"/><circle class="x-ping" cx="40" cy="10" r="4.5" fill="#12D8C8"/><rect x="16" y="22" width="48" height="38" rx="12" fill="#fff"/><rect x="10" y="36" width="6" height="12" rx="3" fill="#12D8C8"/><rect x="64" y="36" width="6" height="12" rx="3" fill="#12D8C8"/><rect class="x-blink" x="27" y="34" width="8" height="10" rx="4" fill="#0B0F1A"/><rect class="x-blink" x="45" y="34" width="8" height="10" rx="4" fill="#0B0F1A"/><path d="M32 51h16" stroke="#12D8C8" stroke-width="3" stroke-linecap="round"/><path class="x-spark" d="M66 12l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#fff"/>'};
const EXD=[["ads","קמפיינים ממומנים","כל שקל צריך להחזיר את עצמו","ads"],["content","יצירת תוכן וקריאייטיב","תוכן שעוצר את הגלילה","soc"],["brand","גרפיקה ומיתוג","זהות שזוכרים מהמבט הראשון",""],["strategy","אסטרטגיה","תוכנית עבודה עם יעד במספרים",""],["social","סושיאל ומדיה","קהילה שהופכת ללקוחות","soc"],["web","פיתוח אתרים ואפליקציות","אתרים שמוכרים גם בשתיים בלילה","web"],["shop","חנויות אונליין","חנות שהופכת גולשים לקונים","web"],["wa","צ׳טבוטים לוואטסאפ","מענה מיידי בוואטסאפ, 24/7","ai"],["photo","הפקת ימי צילום","צילום ווידאו שמוכרים את המותג",""],["crm","מערכות CRM ואוטומציות","אפס לידים שנשכחים","crm"],["seo","קידום אורגני ו-SEO","ראשונים בגוגל ובתשובות של ה-AI","seo"],["ai","סוכני AI","תשובה לכל פנייה תוך שניות","ai"]];
$('exgrid').innerHTML=EXD.map((x,i)=>`<a class="exc rv" style="--d:${(i%4)*.06}s" href="${x[3]?'#'+SL[x[3]]:'#'}"${x[3]?'':' data-to="contact"'}><span class="exi"><svg viewBox="0 0 80 80" aria-hidden="true">${EXI[x[0]]}</svg></span><h3>${x[1]}</h3><p>${x[2]}</p><span class="exm">${x[3]?'מידע נוסף':'בואו נדבר'}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 6l-6 6 6 6"/></svg></span></a>`).join('');
const numHTML=t=>t.replace(/[\d,.]+/,m=>`<span class="cnt" data-to="${m}">${m}</span>`);
$('rgrid').innerHTML=RS.map((r,i)=>`<button type="button" class="rc2 rv${i===0?' feat':''}" data-i="${i}" data-t="${r[1]}" style="--d:${(i%4)*.11}s" aria-label="הגדלת צילום מסך: ${r[2]}, ${r[3]}"><span class="roas">${BOLT}${r[4]}</span><span class="zoom" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" stroke="#0B0F1A" stroke-width="2.4" fill="none"/><path d="M15 15l6 6" stroke="#0B0F1A" stroke-width="2.4" stroke-linecap="round"/></svg></span><span class="shot"><img src="/res/${r[0]}.webp" alt="" loading="lazy"></span><span class="info"><span class="big">${numHTML(r[2])}</span><span class="sub">${r[3]} · ${r[5]}</span></span></button>`).join('');
const PER=innerWidth>980?99:6;let shown=PER;
const PIMG={"LetMeBe":"letmebe","לה גופרה":"lagoffre","Aviana":"aviana","נעלי שילה":"sheila","גלידל׳ה":"glidale","Wheely":"wheely","שעת סיפור":"storytime","Global Ski":"globalski","Seacret":"seacret","הספק":"hasapak","מחברים בין אחים":"achim","Unique Jewelry":"unique","Boarderline":"boarderline","מכללת Educa":"educa","באבו":"babu","Sky Canvas":"skycanvas","Perfecto Line":"perfecto","בריזה פרגולות":"breeza"};
const PLOGO={};const PBADGE={"Global Ski":[28],"באבו":[61],"מכללת Educa":[4,1],"Perfecto Line":[64],"בריזה פרגולות":[66]};
const PCOL={"LetMeBe":"#B98552","לה גופרה":"#D81F5C","Aviana":"#1F5A7A","נעלי שילה":"#C2185B","גלידל׳ה":"#D9738F","Wheely":"#2F6B3A","שעת סיפור":"#C99A1E","Global Ski":"#2C6FB7","Seacret":"#2F6DB5","הספק":"#2E8B4A","מחברים בין אחים":"#4F6FA8","Unique Jewelry":"#2A3442","Boarderline":"#3A3F47","באבו":"#E07B1F","Sky Canvas":"#5B2A86","מכללת Educa":"#1E78D2","Perfecto Line":"#1C3A5E","בריזה פרגולות":"#2E8B84"};
$('proj').innerHTML=PROJ.map((p,i)=>{const im=PIMG[p[1]],c=PCOL[p[1]]||'#00B5A8';return `<article class="pj rv${i>=PER?' hid':''}" tabindex="0" style="--d:${(i%6)*.05}s;--c:${c}"><div class="ptm${im?'':' fb'}">${im?`<img src="/proj/${im}.webp" alt="${p[1]}, ${p[4]}" loading="lazy" decoding="async">`:`<span class="plate">${PLOGO[p[1]]!==undefined?`<img src="${lg(PLOGO[p[1]])}" alt="${p[1]}">`:`<b>${p[1]}</b>`}</span>`}</div>${PBADGE[p[1]]?`<span class="pbadge"><img src="${lg(PBADGE[p[1]][0])}" alt=""${PBADGE[p[1]][1]?' class="mono"':''}></span>`:''}<span class="pind">${p[4]}</span><div class="ptc"><span class="pn">${String(i+1).padStart(2,'0')}</span><h3>${p[1]}</h3><div class="ptx"><div><p>${p[2]}</p><div class="tags">${p[3].map(t=>`<span>${t}</span>`).join('')}</div></div></div><i class="ptplus" aria-hidden="true"></i></div></article>`}).join('');
document.querySelectorAll('#proj .pj').forEach(a=>a.addEventListener('click',()=>{const o=a.classList.contains('open');document.querySelectorAll('#proj .pj.open').forEach(x=>x.classList.remove('open'));if(!o)a.classList.add('open')}));
function moreUI(){const left=PROJ.length-shown;if(left<=0){$('moreProj').parentElement.remove();$('proj').classList.remove('has-more');return}$('moreProj').innerHTML=`עוד פרויקטים <span class="cnt2">+${left}</span><svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;$('moreTxt').textContent=`יש עוד ${left} סיפורי צמיחה`;$('proj').classList.add('has-more')}
moreUI();
if($('moreProj'))$('moreProj').onclick=()=>{shown+=PER;document.querySelectorAll('#proj article').forEach((a,i)=>a.classList.toggle('hid',i>=shown));moreUI();reveal()};
$('inds').innerHTML=INDS.map(x=>`<span class="ind"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${x[1]}"/></svg>${x[0]}</span>`).join('');
$('vals').innerHTML=VALS.map((x,i)=>`<div class="val rv" style="--d:${i*.08}s"><span class="L">${x[0]}</span><b>${x[1]}</b><p>${x[2]}</p></div>`).join('');
{const s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:FAQ.map(f=>({'@type':'Question',name:f[0],acceptedAnswer:{'@type':'Answer',text:f[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}}))});document.head.appendChild(s)}
$('faqList').innerHTML=FAQ.map(f=>`<details><summary>${f[0]}</summary><div class="ans">${f[1]}</div></details>`).join('');
const rv=REV.map(r=>`<div class="rc"><span class="stars" aria-label="5 כוכבים">★★★★★</span><p>${r[1]}</p><b>${r[0]}</b></div>`).join('');
$('rbelt').innerHTML=rv+rv;

/* results: filter, lightbox, count-up */
let lbI=0,lbList=RS.map((r,i)=>i);
function lbShow(i){lbI=(i+lbList.length)%lbList.length;const r=RS[lbList[lbI]];$('lbImg').src=`/res/${r[0]}.webp`;$('lbImg').alt=`צילום מסך: ${r[2]}, ${r[3]}`;$('lbCap').textContent=`${r[2]} · ${r[3]} · ${r[5]}`;$('lbC').textContent=`${lbI+1}/${lbList.length}`}
$('rgrid').addEventListener('click',e=>{const b=e.target.closest('.rc2');if(!b)return;lbList=[...document.querySelectorAll('.rc2:not(.hide)')].map(x=>+x.dataset.i);lbShow(lbList.indexOf(+b.dataset.i));$('lb').showModal();lenisStop(true)});
$('lbX').onclick=()=>$('lb').close();$('lbN').onclick=()=>lbShow(lbI+1);$('lbP').onclick=()=>lbShow(lbI-1);
$('lb').addEventListener('close',()=>lenisStop(false));$('lb').addEventListener('click',e=>{if(e.target===$('lb'))$('lb').close()});
$('lb').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')lbShow(lbI+1);if(e.key==='ArrowRight')lbShow(lbI-1)});
let tsx=0;$('lb').addEventListener('touchstart',e=>{tsx=e.touches[0].clientX},{passive:true});$('lb').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tsx;if(Math.abs(d)>50)lbShow(lbI+(d>0?1:-1))});
document.querySelectorAll('.rfilt button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.rfilt button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const f=b.dataset.f;document.querySelectorAll('.rc2').forEach(c=>c.classList.toggle('hide',f!=='all'&&c.dataset.t!==f))});
const noCount=()=>Hd.classList.contains('still');
function countUp(el){el.dataset.done=1;const raw=el.dataset.to,dec=(raw.split('.')[1]||'').length,to=parseFloat(raw.replace(/,/g,''));if(noCount()||!to)return;const t0=performance.now(),fmt=v=>v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});el.textContent=fmt(0);const st=n=>{const k=Math.min(1,(n-t0)/1300),e2=1-Math.pow(1-k,3);el.textContent=fmt(to*e2);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
function counts(){document.querySelectorAll('.cnt:not([data-done])').forEach(el=>{if(!el.offsetParent)return;const r=el.getBoundingClientRect();if(r.top<innerHeight*.92&&r.bottom>0)countUp(el)})}
setInterval(counts,150);

/* services */
let cur=0,auto=true,autoT=null;
$('tabs').innerHTML=SVC.map((s,i)=>`<li role="presentation"><button class="tab" role="tab" id="tab-${s.k}" aria-selected="${i?'false':'true'}" aria-controls="panel"><span class="ti">${svgI(s.k)}</span><span><b>${s.t}</b><small>${s.s}</small></span><span class="bar"><i></i></span></button></li>`).join('');
function showSvc(i,user){cur=i;const s=SVC[i];
 document.querySelectorAll('.tab').forEach((b,j)=>{b.setAttribute('aria-selected',String(j===i));const bar=b.querySelector('.bar i');bar.classList.remove('run');if(j===i&&auto&&!still){void bar.offsetWidth;bar.classList.add('run')}});
 $('panel').innerHTML=`<div class="in-anim"><div class="stagebox">${IL[s.k]||''}</div><h3>${s.t}</h3><p>${s.d}</p><div class="pills">${s.subs.map((x,j)=>`<a href="/services/${SL[s.k]}/${j}">${x[0]}</a>`).join('')}</div><div><a class="btn line" href="/services/${SL[s.k]}">לעמוד השירות</a></div></div>`;
 clearTimeout(autoT);if(auto&&!still&&!user)autoT=setTimeout(()=>showSvc((cur+1)%SVC.length),7000)}
document.querySelectorAll('.tab').forEach((b,i)=>{b.addEventListener('click',()=>{auto=false;showSvc(i,true)});b.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){auto=false;showSvc(i,true)}})});
$('tabs').addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();auto=false;const n=(cur+(e.key==='ArrowDown'?1:SVC.length-1))%SVC.length;showSvc(n,true);document.querySelectorAll('.tab')[n].focus()}});
showSvc(0);
$('stkd').innerHTML=SVC.map(()=>'<i></i>').join('');$('stack').insertAdjacentHTML('beforeend',SVC.map((s,i)=>`<article class="scard" style="--i:${i}"><div class="stagebox">${IL[s.k]||''}</div><h3>${s.t}</h3><p>${s.d}</p><div class="pills">${s.subs.map((x,j)=>`<a href="/services/${SL[s.k]}/${j}">${x[0]}</a>`).join('')}</div><div><a class="btn line" href="/services/${SL[s.k]}">לעמוד השירות</a></div></article>`).join(''));

function stackInd(){const st=$('stack');if(!st||!st.offsetParent)return;const cs=[...st.querySelectorAll('.scard')];let k=0;cs.forEach((c,i)=>{if(c.getBoundingClientRect().top<=170)k=i});$('stkn').textContent=`${k+1}/${cs.length}`;$('stkt').textContent=SVC[k].t;$('stkd').querySelectorAll('i').forEach((d,i)=>d.classList.toggle('on',i===k))}
/* case phone: turns with the scroll, straight when centred */
function phone(){const w=$('phw');if(!w)return;const r=w.getBoundingClientRect(),c=r.top+r.height/2,v=innerHeight;
 let q=(c-v/2)/(v/2+r.height/2);q=Math.max(-1,Math.min(1,q));if(Hd.classList.contains('still'))q=0;
 const e=Math.sign(q)*Math.pow(Math.abs(q),1.25);
 $('ph3').style.transform=`translateY(${(e*30).toFixed(1)}px) rotateY(${(e*-38).toFixed(2)}deg) rotateX(${(e*12).toFixed(2)}deg) rotateZ(${(e*-6).toFixed(2)}deg) scale(${(1-Math.abs(e)*.06).toFixed(3)})`;
 w.style.setProperty('--gx',(50+e*60)+'%');w.style.setProperty('--go',(.75-Math.abs(e)*.5).toFixed(2));$('phsh').style.setProperty('--sx',(1-Math.abs(e)*.35).toFixed(2))}
/* marquees: move scrollLeft instead of a huge transformed layer (iOS Safari drops those) */
(function(){const M=[...document.querySelectorAll('.track,.rwall')].map((el,i)=>({el,dir:el.querySelector('.rev')||el.classList.contains('rwall')?-1:1,pos:0,init:false,hov:false}));
 M.forEach(m=>{if(matchMedia('(hover:hover)').matches){m.el.addEventListener('mouseenter',()=>m.hov=true);m.el.addEventListener('mouseleave',()=>m.hov=false)}});
 let last=performance.now();const step=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;
  M.forEach(m=>{const el=m.el,half=el.scrollWidth/2;if(!half)return;const bl=el.querySelector('.belt');if(bl&&bl.classList.contains('hold')){m.init=false;return}
   if(!m.init){m.pos=m.dir>0?0:half;m.init=true;const k=bl&&+bl.dataset.k;if(k&&bl.children[k-1]){const W=el.clientWidth,c=bl.children,gw=c[k-1].offsetLeft+c[k-1].offsetWidth-c[0].offsetLeft,cw=c[0].offsetWidth,fit=gw<W*.84,x0=fit?(m.dir>0?W*.92-gw:W*.08):(m.dir>0?W-1.7*cw:W*.08+1.7*cw-gw);m.pos=half-x0+c[0].offsetLeft-(bl.offsetLeft||0)}}
   const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
   if(!m.hov&&!Hd.classList.contains('still'))m.pos+=m.dir*(innerWidth<760?50:68)*dt;
   if(m.pos>=half)m.pos-=half;if(m.pos<0)m.pos+=half;el.scrollLeft=m.pos});
  requestAnimationFrame(step)};requestAnimationFrame(step)})();
/* scene timeline runner */
function scenes(){const now=performance.now();document.querySelectorAll('.sx').forEach(s=>{if(!s.offsetParent)return;if(s.closest('.sc:not(.on)')){delete s.dataset.st;return}const r=s.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 const L=+s.dataset.loop||8000;if(!s.dataset.st)s.dataset.st=now;let t=now-+s.dataset.st;if(t>=L){s.dataset.st=now;t=0}if(still)t=L-700;
 s.querySelectorAll('[data-on]').forEach(e=>{const[a,b]=e.dataset.on.split('-').map(Number);e.classList.toggle('on',t>=a&&t<(isNaN(b)?L-450:b))});
 s.querySelectorAll('[data-at]').forEach(e=>{const st={};e.dataset.at.split(' ').forEach(x=>{const[tt,c]=x.split(':');const neg=c[0]==='-',k=neg?c.slice(1):c;if(!(k in st))st[k]=false;if(t>=+tt)st[k]=!neg});for(const k in st)e.classList.toggle(k,st[k])});
 s.querySelectorAll('[data-count]').forEach(e=>{const[a,b,t0,t1]=e.dataset.count.split(':').map(Number),dec=+(e.dataset.dec||0),k=Math.min(1,Math.max(0,(t-t0)/(t1-t0))),v=a+(b-a)*(1-Math.pow(1-k,2));e.textContent=(e.dataset.pre||'')+v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})});
 s.querySelectorAll('[data-type]').forEach(e=>{const[t0,ms]=e.dataset.type.split(':').map(Number),tx=e.dataset.txt;e.textContent=tx.slice(0,Math.max(0,Math.floor((t-t0)/ms)))})})}
setInterval(scenes,90);
/* method */
const STEPS=[["שיחת ייעוץ ותכנון","מכירים את העסק, את היעדים ואת מה שכבר ניסיתם. בודקים בכנות אם אנחנו הכתובת הנכונה. בחינם ובלי התחייבות.","call"],["מחקר ואסטרטגיה","חוקרים את השוק והמתחרים, ומחזירים אסטרטגיה שמבדלת אתכם מכל מי שפונה לאותו קהל.","research"],["אופטימיזציה יומית בשיטת A·B·C","<span class=\"ln\"><b>A</b> בודקים כמה כיווני קריאייטיב. <b>B</b> בודקים קהלים. <b>C</b> מגדילים תקציב רק למה שמכניס.</span><span class=\"ln\"><b>שיווק חכם, לפי עסקאות סגורות:</b> ה-CRM יודע אילו לידים נסגרו בפועל לעסקה, ואנחנו מנתבים את התקציב למודעות שהביאו אותם.</span><span class=\"ln\">בקמפייני מכירות, התקציב עובר לפי הרווח של כל מודעה. משקיעים במה שמכניס כסף, לא בקליקים.</span>","funnel"],["כסף בחשבון הבנק","דוח שבועי בעברית פשוטה ושיחת סיכום חודשית: כמה יצא, כמה נכנס, ומה היעדים להמשך.","bank"]];
$('rsteps').innerHTML=STEPS.map((s,i)=>`<div class="rstep ${i%2?'b':'a'}${i===2?' key':''}"><span class="rnode"><b>0${i+1}</b></span><article class="rcard"><span class="rnum">שלב 0${i+1}</span><h3>${s[0]}</h3>${i===2?'<em class="keyb">⚡ הסוד שלנו · שווה לקרוא</em>':''}<p>${s[1]}</p><div class="stagebox">${IL[s[2]]||''}</div></article></div>`).join('');
let rNodes=[],rTot=0,rLast=-1,rSpk=0,rY=[];
function mGeo(){const road=$('road');if(!road)return;const R=road.getBoundingClientRect(),W=R.width,H=road.offsetHeight,mob=innerWidth<=860;
 $('rsvg').setAttribute('viewBox',`0 0 ${W} ${H}`);$('rgr').setAttribute('y2',H);
 const cx=mob?W-28:W/2,A=mob?22:Math.min(150,W*.13);
 const steps=[...road.querySelectorAll('.rstep')];rY=steps.map(s=>{const c=s.querySelector('.rcard').getBoundingClientRect();return c.top-R.top+Math.min(90,c.height/2)});
 steps.forEach((s,i)=>{const n=s.querySelector('.rnode'),q=s.getBoundingClientRect();n.style.top=(rY[i]-(q.top-R.top))+'px';n.style.left=(cx-(q.left-R.left))+'px'});
 const pts=[[cx,0],...rY.map(y=>[cx,y]),[cx,H]];let d=`M${cx} 0`;const segs=[];
 for(let i=1;i<pts.length;i++){const y0=pts[i-1][1],y1=pts[i][1],dd=y1-y0,s=i%2?1:-1;
  if(i===1||i===pts.length-1)d+=` C${cx+s*A*.6} ${y0+dd*.35} ${cx-s*A*.6} ${y0+dd*.65} ${cx} ${y1}`;
  else d+=` C${cx+s*A*1.9} ${y0+dd*.95} ${cx-s*A*1.9} ${y0+dd*.05} ${cx} ${y1}`;segs.push(d)}
 $('rbg').setAttribute('d',d);$('rfg').setAttribute('d',d);
 const tmp=document.createElementNS('http://www.w3.org/2000/svg','path');$('rsvg').appendChild(tmp);
 rNodes=segs.map(s=>{tmp.setAttribute('d',s);return tmp.getTotalLength()});tmp.remove();
 rTot=$('rbg').getTotalLength();$('rfg').style.strokeDasharray=rTot;rLast=-1;method()}
function method(){const road=$('road');if(!road||!rTot)return;const R=road.getBoundingClientRect(),ty=innerHeight*.62-R.top;
 const ys=[0,...rY,road.offsetHeight];let L=0;
 if(ty<=0)L=0;else if(ty>=ys[ys.length-1])L=rTot;else{for(let i=1;i<ys.length;i++){if(ty<=ys[i]){const l0=i>1?rNodes[i-2]:0,l1=rNodes[i-1];L=l0+(l1-l0)*((ty-ys[i-1])/Math.max(1,ys[i]-ys[i-1]));break}}}
 if(sysReduce)L=rTot;
 if(Math.abs(L-rLast)<.5)return;rLast=L;
 $('rfg').style.strokeDashoffset=rTot-L;const pt=$('rbg').getPointAtLength(L);$('rhead').setAttribute('transform',`translate(${pt.x} ${pt.y})`);$('rhead').classList.toggle('on',L>2&&L<rTot-2);
 road.querySelectorAll('.rstep').forEach((s,i)=>s.classList.toggle('on',L>=rNodes[i]-4));
 if(!sysReduce&&Math.abs(L-rSpk)>26){rSpk=L;for(let k=0;k<2;k++){const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',pt.x+(Math.random()-.5)*14);c.setAttribute('cy',pt.y+(Math.random()-.5)*14);c.setAttribute('r',1.5+Math.random()*2.5);c.style.setProperty('--dx',((Math.random()-.5)*40)+'px');c.style.setProperty('--dy',((Math.random()-.2)*-34)+'px');$('rspk').appendChild(c);setTimeout(()=>c.remove(),900)}}}
mGeo();addEventListener('resize',mGeo);
/* success kicker: grows as it passes the middle of the screen */
(()=>{const k=$('succK');if(!k)return;let q=0;const f=()=>{q=0;const r=k.getBoundingClientRect(),c=(r.top+r.height/2)/innerHeight,d=Math.min(1,Math.abs(c-.5)/.45),t=1-d*d;k.style.setProperty('--sk',sysReduce?0:t.toFixed(3))};addEventListener('scroll',()=>{if(!q){q=1;requestAnimationFrame(f)}},{passive:true});f()})();addEventListener('load',mGeo);setTimeout(mGeo,1200);

/* voices */
let vi=0,vT=null,vAuto=true;
$('vsel').innerHTML=VO.map((v,i)=>`<button type="button" aria-pressed="${i?'false':'true'}" aria-label="${v[0]}"><img src="/ppl/${v[2]}.webp" alt=""></button>`).join('');
function voice(i,user){vi=(i+VO.length)%VO.length;const v=VO[vi];
 const words=v[3].split(' ').map((w,j)=>`<span style="animation-delay:${still?0:j*.025}s">${w}</span>`).join(' ');
 $('vq').innerHTML=`<blockquote><div>${words}</div></blockquote><div class="who"><img src="/ppl/${v[2]}.webp" alt="${v[0]}"><b>${v[0]}</b><span>${v[1]}</span></div>`;
 document.querySelectorAll('#vsel button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===vi)));
 const bar=$('vprog');bar.classList.remove('run');if(vAuto&&!still){void bar.offsetWidth;bar.classList.add('run')}
 clearTimeout(vT);if(vAuto&&!still&&!user)vT=setTimeout(()=>voice(vi+1),8000)}
document.querySelectorAll('#vsel button').forEach((b,i)=>b.onclick=()=>{vAuto=false;voice(i,true)});
$('vP').onclick=()=>{vAuto=false;voice(vi-1,true)};$('vN').onclick=()=>{vAuto=false;voice(vi+1,true)};
voice(0);

/* form */
const BUD=["עד ₪3,000","⁦₪3,000–10,000⁩","⁦₪10,000–30,000⁩","מעל ₪30,000","עוד לא יודע"];
const FOPT=[['ads','קידום ממומן ברשתות חברתיות'],['ads','קידום ממומן בגוגל'],['web','בניית אתרים'],['crm'],['ai'],['seo'],['soc']].map(([k,t])=>[k,t||BY[k].t]);
$('optSvc').innerHTML=FOPT.map(([k,t])=>`<label><input type="checkbox" name="svc" value="${t}" data-k="${k}"><span>${t}</span></label>`).join('');
$('optBud').innerHTML=BUD.map(b=>`<label><input type="radio" name="bud" value="${b}"><span>${b}</span></label>`).join('');
let fsI=0;
const FST=['שלב 1 מתוך 3 · כל השדות חובה','שלב 2 מתוך 3 · לא חובה','שלב 3 מתוך 3 · לא חובה'];
function fstep(i){fsI=i;document.querySelectorAll('.fs').forEach(f=>f.classList.toggle('on',+f.dataset.s===i));document.querySelectorAll('.steps3 span').forEach((s,j)=>s.classList.toggle('on',j<=i));$('back').hidden=i===0;$('skipSend').hidden=i===0||i===2;$('next').innerHTML=i===2?`${BOLT}שלחו`:'המשך';$('fstepTxt').textContent=FST[i];$('err').textContent=''}
/* lead delivery: set LEAD_URL to the server endpoint (e.g. '/api/lead') when the site goes live. Empty = demo (no send). */
const LEAD_URL=window.KD_LEAD_URL||(/(^|\.)kidum\.digital$|\.vercel\.app$/.test(location.hostname)?'/api/lead':'');let fBusy=false,fTok=null,fT0=0;
function leadTok(){if(!LEAD_URL||fTok)return;fTok='…';fT0=Date.now();fetch(LEAD_URL+'?t=1').then(r=>r.json()).then(j=>{fTok=j.tok||null}).catch(()=>{fTok=null})}
if($('form')){$('form').addEventListener('focusin',leadTok);$('form').addEventListener('pointerdown',leadTok)}
function leadData(){const v=id=>($(id)&&$(id).value||'').trim(),clean=t=>t.replace(/[\u2066-\u2069]/g,''),q=new URLSearchParams(location.search),utm={};
 ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','ttclid'].forEach(k=>{const x=q.get(k)||(()=>{try{return sessionStorage.getItem('kd_'+k)}catch(e){}})();if(x)utm[k]=x});
 return{name:v('f-name'),phone:v('f-phone').replace(/[^\d+]/g,''),business:v('f-biz'),email:v('f-mail'),
  services:[...document.querySelectorAll('input[name=svc]:checked')].map(i=>i.value),
  budget:clean((document.querySelector('input[name=bud]:checked')||{}).value||''),
  page:curPath()==='/'?'home':curPath().slice(1),tok:fTok,el:fT0?Date.now()-fT0:0,referrer:document.referrer||'',utm,hp:v('f-hp'),ts:new Date().toISOString()}}
function leadWa(d){return waUrl(`היי, השארתי פרטים באתר:\nשם: ${d.name}\nטלפון: ${d.phone}\nעסק: ${d.business}`+(d.services.length?`\nשירותים: ${d.services.join(', ')}`:'')+(d.budget?`\nתקציב: ${d.budget}`:''))}
async function fsend(){if(fBusy)return;const d=leadData();try{sessionStorage.setItem('kd_name',d.name);sessionStorage.setItem('kd_svc',[...document.querySelectorAll('input[name=svc]:checked')].map(i=>i.dataset.k).join(',')||(BY[lastKindKey()]?lastKindKey():''))}catch(e){}
 if(d.hp){nav('/thank-you');return}
 if(!LEAD_URL){nav('/thank-you');return}
 fBusy=true;if(!fTok||fTok==='…'){leadTok();await new Promise(r=>setTimeout(r,1500))}d.tok=fTok;d.el=fT0?Date.now()-fT0:0;
 fBusy=true;const bt=$('next'),t0=bt.textContent;bt.disabled=true;bt.textContent='שולחים...';$('err').textContent='';
 try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),10000);
  const r=await fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),signal:ac.signal,keepalive:true});clearTimeout(tm);
  if(!r.ok)throw new Error(r.status);
  nav('/thank-you')}
 catch(e){$('err').innerHTML=`משהו השתבש בשליחה. <a href="${leadWa(d)}" target="_blank" rel="noopener">שלחו לנו את הפרטים בוואטסאפ</a> או התקשרו 050-9092293.`}
 finally{fBusy=false;bt.disabled=false;bt.textContent=t0}}
(()=>{try{const q=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','ttclid'].forEach(k=>{const x=q.get(k);if(x)sessionStorage.setItem('kd_'+k,x)})}catch(e){}})();
$('back').onclick=()=>fstep(Math.max(0,fsI-1));
$('skipSend').onclick=fsend;
$('form').addEventListener('submit',e=>{e.preventDefault();
 if(fsI===0){const n=$('f-name').value.trim(),ph=$('f-phone').value.replace(/\D/g,''),bz=$('f-biz').value.trim();
  if(!n){$('err').textContent='נא למלא שם מלא.';$('f-name').focus();return}
  if(ph.length<9){$('err').textContent='נא למלא מספר טלפון תקין.';$('f-phone').focus();return}
  if(!bz){$('err').textContent='נא למלא את שם העסק.';$('f-biz').focus();return}}
 if(fsI<2){fstep(fsI+1);return}
 fsend()});

/* pages */
const YT='M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.6V8.4l6.3 3.6z';
const NETS=[[/גוגל|google/i,[['siGoogle','#4285F4']]],[/מטא|פייסבוק/,[['siFacebook','#0866FF'],['siInstagram','#E4405F']]],[/אינסטגרם/,[['siInstagram','#E4405F']]],[/טיקטוק/,[['siTiktok','#000']]],[/לינקדאין/,[['siLinkedin','#0A66C2']]],[/יוטיוב/,[['yt','#FF0000']]],[/וואטסאפ/,[['siWhatsapp','#25D366']]]];
function subIc(t){const n=NETS.find(x=>x[0].test(t));if(!n)return '';return `<span class="nic">${n[1].map(([k,c])=>`<i><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${c}" d="${k==='yt'?YT:(IC[k]||'')}"/></svg></i>`).join('')}</span>`}
function platIc(k,i){const C={siGoogle:'#4285F4',siFacebook:'#0866FF',siInstagram:'#E4405F',siTiktok:'#000',siLinkedin:'#0A66C2',siWhatsapp:'#25D366',siGmail:'#EA4335',yt:'#FF0000'};
 const nm={siGoogle:'Google',siFacebook:'Facebook',siInstagram:'Instagram',siTiktok:'TikTok',siLinkedin:'LinkedIn',siWhatsapp:'WhatsApp',siGmail:'Gmail',yt:'YouTube'};
 return C[k]?`<i style="--i:${i}" title="${nm[k]}"><svg viewBox="0 0 24 24" aria-label="${nm[k]}"><path fill="${C[k]}" d="${k==='yt'?YT:(IC[k]||'')}"/></svg></i>`:`<i class="tx" style="--i:${i}">${k}</i>`}
function page(k,sub){const s=BY[k],X=(window.SVCX||{})[k]||{h:'',p:[],fit:[],how:[],faq:[]};
 $('sp').innerHTML=`<section class="sphero"><div class="wrap"><div><div class="crumb"><a href="/" data-go="home">ראשי</a> / שירותים / ${s.t}</div><h1 class="dot">${s.t}</h1><p class="lead">${s.d}</p><div class="ctas"><a class="btn cta" href="#" data-to="contact">${BOLT}בואו נדבר</a><a class="btn line" href="#" data-to="subs">מה כולל השירות</a></div>${sub>=0?`<a class="subpick" href="#" data-to="sub-${sub}">בחרתם: <b>${s.subs[sub][0]}</b> · לפרטים ↓</a>`:''}${X.plat?`<div class="plats"><span>${s.k==='crm'||s.k==='ai'?'מתחבר ל:':'עובדים ב:'}</span>${X.plat.map((k,i)=>platIc(k,i)).join('')}</div>`:''}</div><div class="stagebox">${IL[s.k]||''}</div></div></section>
 <section class="band" style="padding-top:80px"><div class="wrap"><div class="longs"><div class="rv"><span class="kick">${BOLT}על השירות</span><h2 class="dot" style="text-align:start">${X.h}</h2>${X.p.map(x=>`<p>${x}</p>`).join('')}</div><aside class="fit rv"><h3>למי זה מתאים?</h3><ul>${X.fit.map(x=>`<li>${BOLT}<span>${x}</span></li>`).join('')}</ul><a class="btn cta" href="#" data-to="contact">${BOLT}בואו נדבר</a></aside></div></div></section>
 ${X.kpis?`<section class="kband"><div class="wrap kgrid">${X.kpis.map((q,i)=>`<div class="rv" style="--d:${i*.08}s"><b>${q[0]}</b><span>${q[1]}</span></div>`).join('')}</div></section>`:''}
 <section class="band alt"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}איך זה עובד</span><h2 class="dot">ארבעה שלבים, בלי הפתעות</h2></div><ol class="how">${X.how.map((h,i)=>`<li class="rv" style="--d:${i*.07}s"><span>0${i+1}</span><b>${h[0]}</b><p>${h[1]}</p></li>`).join('')}</ol></div></section>
 ${X.tl?`<section class="band tlb"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}לוח זמנים</span><h2 class="dot">מתי רואים תוצאות?</h2><p class="lead">בלי הבטחות באוויר. ככה זה נראה בדרך כלל.</p></div><ol class="tline">${X.tl.map((q,i)=>`<li class="rv" style="--d:${i*.1}s"><i>${i+1}</i><b>${q[0]}</b><p>${q[1]}</p></li>`).join('')}</ol></div></section>`:''}
 ${X.need?`<section class="band alt"><div class="wrap np2"><div class="npc rv"><span class="kick">${BOLT}מה אנחנו צריכים מכם</span><h3>כדי להתחיל ברגל ימין</h3><ul>${X.need.map(q=>`<li>${BOLT}<span>${q}</span></li>`).join('')}</ul><p class="note">כל השאר עלינו.</p></div><div class="npc dk rv" style="--d:.08s"><span class="kick">${BOLT}כמה זה עולה?</span><h3>המחיר נקבע לפי</h3><ul>${X.price.map(q=>`<li>${BOLT}<span>${q}</span></li>`).join('')}</ul><a class="btn cta" href="#" data-to="contact">${BOLT}לקבלת הצעה מותאמת</a></div></div></section>`:''}
 ${X.deliv?`<section class="band"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}מה כלול בפועל</span><h2 class="dot">כל מה שאנחנו עושים בשבילכם</h2></div><ul class="deliv">${X.deliv.map((d,i)=>`<li class="rv" style="--d:${(i%4)*.05}s"><i>${BOLT}</i>${d}</li>`).join('')}</ul></div></section>`:''}
 ${X.mist?`<section class="band mistb"><div class="pattern" aria-hidden="true"></div><div class="wrap" style="position:relative"><div class="head rv"><span class="kick">${BOLT}מה אנחנו עושים אחרת</span><h2 class="dot">3 טעויות נפוצות שאנחנו מתקנים</h2></div><div class="mist">${X.mist.map((m2,i)=>`<article class="rv" style="--d:${i*.08}s"><span class="mx2">✕</span><h3>${m2[0]}</h3><p><b>אצלנו:</b> ${m2[1]}</p></article>`).join('')}</div></div></section>`:''}
 <section class="svcta"><div class="wrap"><div class="cstrip big rv"><div><b>רוצים ${s.t} ש${GV(s.k,'עובד','עובדת','עובדים')} בשבילכם?</b><span>השאירו שם וטלפון, ונחזור אליכם עוד היום עם המלצה מותאמת. בלי עלות ובלי התחייבות.</span></div><a class="btn cta" href="#" data-to="contact">${BOLT}להשארת פרטים</a></div></div></section>
 ${X.res?`<section class="band" style="padding-bottom:40px"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}לא מבטיחים. מראים</span><h2 class="dot">תוצאות מהשטח</h2></div><div class="sres">${X.res.map(j=>{const r=RS[j];return `<div class="rv"><img src="/res/${r[0]}.webp" alt="צילום מסך: ${r[2]}" loading="lazy"><b>${r[2]}</b><span>${r[3]} · ${r[5]}</span></div>`}).join('')}</div></div></section>`:''}
 <section class="band" style="padding-top:90px"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}מה תקבלו</span><h2 class="dot">${s.s}</h2></div><div class="gets">${s.gets.map((g,i)=>`<div class="rv" style="--d:${i*.06}s"><b>${g[0]}</b><p>${g[1]}</p></div>`).join('')}</div></div></section>
 <section class="band alt" id="subs" style="background:#fff"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}השירותים בתחום</span><h2 class="dot">בוחרים מה שמתאים לעסק</h2></div><div class="subs">${s.subs.map((x,i)=>`<article class="rv${i===sub?' hl':''}" id="sub-${i}" style="--d:${(i%2)*.06}s"><h3>${subIc(x[0])}${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div></div></section>
 <section class="band"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}שאלות נפוצות</span><h2 class="dot">לפני שמתחילים</h2></div><div class="faqs rv">${s.faq.concat(X.faq).map(f=>`<details><summary>${f[0]}</summary><div class="ans"><p>${f[1]}</p></div></details>`).join('')}</div></div></section>
 ${(G=>G.length?`<section class="band alt"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}מדריכים בנושא</span><h2 class="dot">רוצים להבין לעומק?</h2></div><div class="gds">${G.map(g=>`<a href="/guides/${g.u}"><b>${g.t}</b><span>${g.d}</span><i>לקריאת המדריך ←</i></a>`).join('')}</div><p style="text-align:center;margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${k==='ads'?'<a class="btn cta" href="/guides/ad-budget-calculator">מחשבון תקציב פרסום</a>':''}<a class="btn line" href="/guides#${SL[k]}">לכל המדריכים בנושא</a></p></div></section>`:'')((window.KD_GUIDES||[]).filter(g=>g.s===SL[k]).slice(0,6))}`;splitHeads()}
function legal(k){const L=LEGAL[k];$('sp').innerHTML=`<section class="legal"><div class="wrap"><div class="crumb"><a href="/" data-go="home">ראשי</a> / ${L[0]}</div><h1 class="dot">${L[0]}</h1>${L[1].map(x=>`<h2>${x[0]}</h2><div class="lp">${/^</.test(x[1])?x[1]:`<p>${x[1]}</p>`}</div>`).join('')}</div></section>`}
function notFound(){document.body.classList.add('nf');
 $('sp').innerHTML=`<section class="nfp"><div class="pattern" aria-hidden="true"></div><div class="nfstorm" aria-hidden="true">${Array.from({length:9},(_,i)=>`<i style="--x:${8+i*10.5}%;--d:${(i*.37)%2.4}s;--s:${.6+(i%3)*.25}"><svg viewBox="0 0 24 24"><use href="#b"/></svg></i>`).join('')}</div>
 <div class="wrap"><div class="nfnum" aria-hidden="true"><span>4</span><b><svg viewBox="0 0 24 24"><use href="#b"/></svg></b><span>4</span></div>
 <h1 class="dot">הברק פספס את היעד</h1><p class="lead">העמוד שחיפשתם לא קיים, זז, או שהקישור נשבר בדרך. קורה גם לטובים ביותר.</p>
 <div class="ctas" style="justify-content:center"><a class="btn cta" href="/" data-go="home">${BOLT}חזרה לדף הבית</a><a class="btn ghost" id="waGo" href="${waUrl(WA_HOME)}" target="_blank" rel="noopener">כתבו לנו בוואטסאפ</a></div>
 <p class="nfl">אולי חיפשתם את אחד מאלה:</p><div class="nfchips">${['ads','web','crm','ai','seo','soc'].map(k=>`<a href="/services/${SL[k]}">${svgI(k)}${BY[k].t}</a>`).join('')}<a href="/about">מי אנחנו</a></div></div></section>`}
function lastKindKey(){const m=curPath().match(/^\/services\/([a-z-]+)/);return m&&SLR[m[1]]||''}
function thxGuides(){let ks=[];try{ks=(sessionStorage.getItem('kd_svc')||'').split(',').filter(k=>SL[k])}catch(e){}
 const G=window.KD_GUIDES||[],want=[...new Set(ks)].map(k=>SL[k]);let pick=[];
 (want.length?want:['paid-advertising','crm-automation','website-building']).forEach(sv=>pick.push(...G.filter(g=>g.s===sv).slice(0,want.length>1?2:3)));
 pick=pick.slice(0,3);if(!pick.length)return '';
 return `<div class="thxg"><h2>בינתיים, מדריכים שיכולים לעזור לכם</h2><div class="gds">${pick.map(g=>`<a href="/guides/${g.u}"><b>${g.t}</b><span>${g.d}</span><i>לקריאת המדריך ←</i></a>`).join('')}</div></div>`}
function thanks(){let n='';try{n=(sessionStorage.getItem('kd_name')||'').replace(/[<>&"]/g,'')}catch(e){}
 $('sp').innerHTML=`<section class="thx"><div class="wrap"><div class="thb"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#b"/></svg></div><h1 class="dot">תודה${n?', '+n:''}! קיבלנו את הפרטים</h1><p class="lead">נחזור אליכם עוד היום (בימים א׳–ה׳, ⁦08:00–20:00⁩) לשיחת ייעוץ קצרה, בלי עלות ובלי התחייבות.</p>
 <ol class="thsteps"><li><b>1</b><span>אנחנו עוברים על הפרטים ובודקים את העסק שלכם</span></li><li><b>2</b><span>מתקשרים לשיחת היכרות של כ-15 דקות</span></li><li><b>3</b><span>שולחים המלצה ראשונית מותאמת</span></li></ol>
 <div class="ctas" style="justify-content:center"><a class="btn cta" id="waGo" href="${waUrl(WA_HOME)}" target="_blank" rel="noopener">${BOLT}רוצים מהר יותר? כתבו לנו בוואטסאפ</a><a class="btn line" href="#" data-to="results">לתוצאות של לקוחות</a></div>
 ${thxGuides()}
 <p class="note" style="margin-top:26px"><a href="/" data-go="home">חזרה לדף הבית</a></p></div></section>`;
 /* conversion hook for the live build: gtag/fbq 'Lead' fires here */ window.dispatchEvent(new CustomEvent('kd:lead'))}
function about(){const A=window.ABOUT;$('sp').innerHTML=`<section class="abh"><div class="wrap"><div class="crumb"><a href="/" data-go="home">ראשי</a> / מי אנחנו</div><span class="kick">${BOLT}מי אנחנו</span><h1 class="dot">${A.h}</h1><p class="lead">${A.lead}</p></div></section>
 <section class="band" style="padding-top:80px"><div class="wrap abst"><div class="rv">${A.story.map(x=>`<p>${x}</p>`).join('')}</div><aside class="abq rv"><svg aria-hidden="true"><use href="#b"/></svg><b>שיטה אחת.<br>תוצאות בכל ערוץ.</b><span>כך אנחנו עובדים מאז 2017</span></aside></div>
 <div class="abn">${A.nums.map((n,i)=>`<div class="rv" style="--d:${i*.06}s"><b>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div></div></section>
 <section class="band alt"><div class="wrap"><div class="head rv"><span class="kick">${BOLT}למה לקוחות נשארים איתנו שנים</span><h2 class="dot">מה מקבלים כשעובדים איתנו</h2></div><div class="abadv">${A.adv.map((x,i)=>`<article class="rv" style="--d:${(i%3)*.06}s"><span>0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div></div></section>
 <section class="band why"><div class="pattern" aria-hidden="true"></div><div class="wrap" style="position:relative"><div class="head rv"><span class="kick">${BOLT}הערכים שלנו</span><h2 class="dot">הערכים שלנו מאייתים ברק</h2></div><div class="vals">${VALS.map((x,i)=>`<div class="val rv in" style="--d:${i*.08}s"><span class="L">${x[0]}</span><b>${x[1]}</b><p>${x[2]}</p></div>`).join('')}</div><figure class="prom rv"><svg class="pq" viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V20C0 8 6 1 18 0v7c-6 1-9 5-9 11h9v18zm27 0V20C27 8 33 1 45 0v7c-6 1-9 5-9 11h9v18z"/></svg><span class="pk">${BOLT}${A.promise.k}</span><blockquote><h3>${A.promise.h}</h3><p>${A.promise.p}</p></blockquote><figcaption><i></i>${A.promise.s}</figcaption></figure></div></section>`;splitHeads()}
/* real URLs: /services/<slug>[/<n>], /about, /privacy ... (old #hash links are converted) */
function curPath(){let p='/';try{p=decodeURIComponent(location.pathname)}catch(e){p=location.pathname}return p.replace(/\/+$/,'')||'/'}
function legacyHash(){let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}if(!h)return false;
 const o=h.match(/^s-([a-z]+)(?:-(\d+))?$/);if(o&&SL[o[1]])h=SL[o[1]]+(o[2]!==undefined?'/'+o[2]:'');
 const m=h.match(/^([a-z-]+)(?:\/(\d+))?$/);let to=null;
 if(m&&SLR[m[1]])to='/services/'+h;else if(h==='about'||h==='thank-you'||LEGAL[h])to='/'+h;
 if(to){history.replaceState(null,'',to+location.search);return true}return false}
function nav(to){if(to!==curPath()||location.hash)history.pushState(null,'',to);transition(route)}
function route(){if(/^\/thanks\/?$/.test(location.pathname))history.replaceState(null,'','/thank-you'+location.search);document.body.classList.remove('nf');document.body.classList.remove('svc');const p=curPath(),h=p.slice(1),sm=p.match(/^\/services\/([a-z-]+)(?:\/(\d+))?$/);
 const m=sm,key=m&&SLR[m[1]];
 if(key){document.body.classList.add('page','svc');page(key,m[2]!==undefined?+m[2]:-1);reveal();
  jumpTop();
  setWa(BY[key].wa,BY[key].t);ctFor(BY[key])}
 else if(h==='thank-you'){document.body.classList.add('page');thanks();jumpTop();setWa(WA_HOME,'עמוד תודה');ctFor(null)}
 else if(h==='about'){document.body.classList.add('page');about();reveal();jumpTop();setWa(WA_HOME,'מי אנחנו');ctFor(null)}
 else if(LEGAL[h]){document.body.classList.add('page');legal(h);jumpTop();setWa(WA_HOME,LEGAL[h][0]);ctFor(null)}
 else if(p!=='/'){document.body.classList.add('page');notFound();jumpTop();setWa(WA_HOME,'עמוד 404');ctFor(null)}
 else{document.body.classList.remove('page');$('sp').innerHTML='';setWa(WA_HOME,'דף הבית');ctFor(null)}
 $('contact').style.display=(h==='thank-you'||document.body.classList.contains('nf'))?'none':'';closeMenus();onScroll();if(typeof T0!=='undefined')docTitle();dispatchEvent(new Event('kd:route'))}
function routeOld(){const h=location.hash.slice(1),m=h.match(/^s-([a-z]+)(?:-(\d+))?$/);
 if(m&&BY[m[1]]){document.body.classList.add('page');page(m[1],m[2]!==undefined?+m[2]:-1);reveal();
  if(m[2]!==undefined){const el=$('sub-'+m[2]);setTimeout(()=>el&&smoothTo(el),350)}else jumpTop();
  setWa(BY[m[1]].wa,BY[m[1]].t);ctFor(BY[m[1]])}
 else if(LEGAL[h]){document.body.classList.add('page');legal(h);jumpTop();setWa(WA_HOME,LEGAL[h][0])}
 else{document.body.classList.remove('page');$('sp').innerHTML='';setWa(WA_HOME,'דף הבית');ctFor(null)}
 closeMenus();onScroll()}
const CT0=[$('ctH').textContent,$('ctL').textContent];
function ctFor(s){if(!$('ctH'))return;$('ctH').textContent=s?`רוצים ${s.t} ש${GV(s.k,'מביא','מביאה','מביאים')} תוצאות? בואו נדבר`:CT0[0];$('ctL').textContent=s?'השאירו שם, טלפון ושם העסק, ונחזור אליכם עוד היום עם המלצה מותאמת. בלי עלות ובלי התחייבות.':CT0[1];splitHeads&&0;
 document.querySelectorAll('[name=svc]').forEach(c=>c.checked=!!s&&c.dataset.k===s.k)}
let lastKind='home';
function transition(fn){const kind=curPath();if(sysReduce||still||kind===lastKind){fn();lastKind=kind;return}lastKind=kind;const pt=$('pt');pt.classList.remove('go');void pt.offsetWidth;pt.classList.add('go');setTimeout(fn,320)}
addEventListener('hashchange',()=>{if(legacyHash())transition(route)});
addEventListener('popstate',()=>transition(route));
/* per-page browser title (tabs, history, sharing) */
const T0=document.title;
function docTitle(){const p=curPath(),h=p.slice(1),m=p.match(/^\/services\/([a-z-]+)/),k=m&&SLR[m[1]];let t=T0;const PM=window.PMETA||{},pm=PM[p.replace(/^(\/services\/[a-z-]+)\/\d+$/,'$1')];
 if(pm)t=pm[0];else if(k)t=`${BY[k].t} | Kidum Digital`;else if(h==='about')t='מי אנחנו | Kidum Digital';else if(h==='thank-you')t='תודה! קיבלנו את הפרטים | Kidum Digital';else if(LEGAL[h])t=`${LEGAL[h][0]} | Kidum Digital`;else if(document.body.classList.contains('page'))t='העמוד לא נמצא | Kidum Digital';
 document.title=t;const md=document.querySelector('meta[name=description]');if(pm&&md)md.setAttribute('content',pm[1])}
addEventListener('popstate',()=>setTimeout(docTitle,450));setTimeout(docTitle,0);

/* smooth scroll */
let lenis=null;
try{if(!sysReduce&&window.Lenis){lenis=new Lenis({duration:.9,smoothWheel:true});const lr=t=>{lenis.raf(t);requestAnimationFrame(lr)};requestAnimationFrame(lr)}}catch(e){lenis=null}
function lenisStop(on){if(!lenis)return;on?lenis.stop():lenis.start()}
function smoothTo(target){holdSkip=performance.now()+2500;if(lenis){lenis.scrollTo(target,{offset:typeof target==='number'?0:-90,duration:1.2})}else if(typeof target==='number')scrollTo({top:target,behavior:go});else target.scrollIntoView({behavior:go,block:'start'})}
function jumpTop(){holdSkip=performance.now()+1500;if(lenis)lenis.scrollTo(0,{immediate:true,force:true});scrollTo(0,0);setTimeout(()=>{if(scrollY>5){if(lenis)lenis.scrollTo(0,{immediate:true,force:true});scrollTo(0,0)}},60)}

document.addEventListener('click',e=>{const a=e.target.closest('[data-ev]');if(!a)return;try{if(window.gtag)gtag('event',a.dataset.ev,{page_path:location.pathname});if(window.dataLayer)dataLayer.push({event:a.dataset.ev})}catch(x){}});
/* nav */
function goTo(id){if(id==='home'){smoothTo(0);return}
 const el=$(id);if(!el)return;smoothTo(el);
 if(id==='contact'){const f=$('form');const io2=new IntersectionObserver(es=>{if(es[0].isIntersecting){io2.disconnect();setTimeout(()=>{f.classList.remove('glow');void f.offsetWidth;f.classList.add('glow');const first=f.querySelector('.fs.on input');first&&first.focus({preventScroll:true})},250)}},{threshold:.6});io2.observe(f)}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-to],[data-go]');if(!a)return;e.preventDefault();closeMenus();
 const to=a.dataset.to||a.dataset.go,inPage=document.body.classList.contains('page');
 if(a.dataset.go==='home'||(inPage&&!['contact','subs'].includes(to)&&!/^sub-/.test(to))){if(curPath()!=='/'||location.hash){history.pushState(null,'','/'+location.search);transition(route)}if(to==='home'){smoothTo(0);return}setTimeout(()=>goTo(to),400);return}goTo(to)});
/* internal links: navigate without reload */
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest('a[href^="/"]');if(!a||a.target||a.hasAttribute('download'))return;
 const u=new URL(a.href,location.href);if(u.origin!==location.origin||/\.[a-z0-9]{2,4}$/i.test(u.pathname)||u.pathname.startsWith('/api/')||/^\/guides(\/|$)/.test(u.pathname))return;
 e.preventDefault();closeMenus();const to=(u.pathname.replace(/\/+$/,'')||'/');
 if(to===curPath()&&!u.hash){if(to==='/')smoothTo(0);else jumpTop();return}
 history.pushState(null,'',to+u.search+u.hash);transition(route);setTimeout(docTitle,450);if(u.hash&&to==='/')setTimeout(()=>goTo(u.hash.slice(1)),700)});
function closeMenus(){if($('mnav').classList.contains('on')){$('mnav').classList.remove('on');$('mnav').setAttribute('aria-hidden','true');lenisStop(false)}$('burger').setAttribute('aria-expanded','false');$('megaLi').classList.remove('open');$('megaBtn').setAttribute('aria-expanded','false')}
$('burger').onclick=()=>{$('mnav').classList.add('on');$('mnav').setAttribute('aria-hidden','false');$('burger').setAttribute('aria-expanded','true');lenisStop(true);setTimeout(()=>$('mx').focus(),300)};
$('mx').onclick=()=>{closeMenus();$('burger').focus()};
document.querySelectorAll('#mnav a:not([data-to])').forEach(a=>a.addEventListener('click',closeMenus));
$('megaBtn').onclick=()=>{const on=!$('megaLi').classList.contains('open');$('megaLi').classList.toggle('open',on);$('megaBtn').setAttribute('aria-expanded',String(on))};
$('megaLi').addEventListener('mouseenter',()=>$('megaBtn').setAttribute('aria-expanded','true'));
document.querySelectorAll('#mega a').forEach(a=>a.addEventListener('click',()=>{$('megaLi').classList.add('shut');a.blur()}));
$('megaLi').addEventListener('mouseleave',()=>{$('megaLi').classList.remove('shut');$('megaLi').classList.remove('open');$('megaBtn').setAttribute('aria-expanded','false')});
$('totop').onclick=()=>{smoothTo(0);document.querySelector('.top .logo').focus({preventScroll:true})};

/* whatsapp + cookies + font preview */
const WA_HOME="היי, הגעתי מהאתר של קידום דיגיטל ואשמח לשמוע איך אתם יכולים להביא לעסק שלי יותר לקוחות.";
let WA_CUR='';function setWa(m,where){WA_CUR=m;$('waMsg').textContent=m;$('waNote').textContent='';['waCta','waFoot','waGo','mbW'].forEach(i=>{const a=$(i);if(a){a.href=waUrl(m);a.target='_blank';a.rel='noopener'}})}
function toggle(btn,pop,other,obtn){const on=!pop.classList.contains('on');pop.classList.toggle('on',on);btn.setAttribute('aria-expanded',String(on));other.classList.remove('on');obtn.setAttribute('aria-expanded','false')}
$('waBtn').onclick=()=>{window.open(waUrl(WA_CUR||WA_HOME),'_blank','noopener')};
$('accBtn').onclick=()=>toggle($('accBtn'),$('accPop'),$('waPop'),$('waBtn'));


addEventListener('keydown',e=>{if(e.key==='Escape'){$('waPop').classList.remove('on');$('accPop').classList.remove('on');closeMenus()}});
try{if(localStorage.getItem('kd_ck'))$('cookie').remove()}catch(e){}
/* consent: tags (track.js) load unless the visitor picks 'רק הכרחיות' */
const ck=v=>{try{localStorage.setItem('kd_ck',v)}catch(e){}window.KD_CONSENT=v;$('cookie').remove();window.dispatchEvent(new CustomEvent('kd:consent',{detail:v}))};
if($('cookie'))setTimeout(()=>{if($('cookie'))$('cookie').classList.add('show')},10000);
if($('cookieOk')){$('cookieOk').onclick=()=>ck('all');$('cookieNo').onclick=()=>ck('necessary')}

/* accessibility (expanded) */
const A11Y=[["big","+","הגדלת טקסט"],["small","−","הקטנת טקסט"],["lsp","↕","ריווח שורות"],["ltr2","↔","ריווח אותיות"],["hc","◐","ניגודיות גבוהה"],["inv","◑","ניגודיות הפוכה"],["gray","▦","גווני אפור"],["links","🔗","הדגשת קישורים"],["heads","H","הדגשת כותרות"],["plain","A","גופן קריא"],["bigc","➚","סמן גדול"],["guideon","▬","סרגל קריאה"],["still","Ⅱ","עצירת אנימציות"],["bold","B","טקסט מודגש"],["wsp","⇹","ריווח מילים"],["noimg","⊘","הסתרת תמונות"],["lowsat","◔","רוויה נמוכה"],["hisat","◕","רוויה גבוהה"],["focus","⌖","הדגשת פוקוס"],["rlon","―","קו קריאה"],["alignr","⇥","יישור לימין"],["darkc","☾","ניגודיות כהה"],["bigbtn","⬚","כפתורים גדולים"]];
$('opts').innerHTML=A11Y.map(a=>`<button type="button" data-a="${a[0]}" aria-pressed="false"><span aria-hidden="true">${a[1]}</span>${a[2]}</button>`).join('')+`<button type="button" class="wide" data-a="reset" aria-pressed="false">איפוס הגדרות</button>`;
let fsz=16;
function a11ySave(){try{localStorage.setItem('kd_a11y',JSON.stringify({c:[...Hd.classList].filter(c=>A11Y.some(a=>a[0]===c)),f:fsz}))}catch(e){}}
function a11yApply(c,on){Hd.classList.toggle(c,on);document.querySelector(`.opts [data-a="${c}"]`)?.setAttribute('aria-pressed',String(on));if(c==='still'){still=on||sysReduce;kick()}if(c==='bigc')curOn()}
document.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
 if(a==='reset'){fsz=16;Hd.style.setProperty('--fs','16px');A11Y.forEach(x=>{if(!['big','small'].includes(x[0]))a11yApply(x[0],false)});a11ySave();return}
 if(a==='big'||a==='small'){fsz=Math.min(22,Math.max(14,fsz+(a==='big'?2:-2)));Hd.style.setProperty('--fs',fsz+'px');a11ySave();return}
 a11yApply(a,!Hd.classList.contains(a));a11ySave()});
try{const s=JSON.parse(localStorage.getItem('kd_a11y')||'null');if(s){s.c.forEach(c=>a11yApply(c,true));fsz=s.f||16;Hd.style.setProperty('--fs',fsz+'px')}}catch(e){}
addEventListener('pointermove',e=>{if(Hd.classList.contains('guideon'))$('guide').style.top=e.clientY+'px';if(Hd.classList.contains('rlon'))$('rline').style.top=e.clientY+'px'},{passive:true});

/* custom cursor + spark trail */
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
let cx=-100,cy=-100,rx=-100,ry=-100,lastT=0;
function curOn(){Hd.classList.toggle('cc',fine&&!sysReduce&&!Hd.classList.contains('bigc'))}
curOn();
if(fine){addEventListener('pointermove',e=>{cx=e.clientX;cy=e.clientY;$('cdot').style.transform=`translate(${cx}px,${cy}px)`;
 const t=e.target.closest('.exc')?null:e.target.closest('a,button,summary,label,.rc2,.tab');$('cring').classList.toggle('hov',!!t);$('cdot').classList.toggle('hov',!!t);
 const inp=e.target.closest('input,textarea,select');Hd.classList.toggle('cc',fine&&!sysReduce&&!Hd.classList.contains('bigc')&&!inp);
 const now=performance.now();if(!still&&Hd.classList.contains('cc')&&now-lastT>45){lastT=now;const d=document.createElement('i');d.className='trail';d.style.left=cx+'px';d.style.top=cy+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),520)}},{passive:true});
 const rl=()=>{rx+=(cx-rx)*.35;ry+=(cy-ry)*.35;$('cring').style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(rl)};rl()}

/* button spark burst */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button,.btn');if(!b||still)return;
 const s=document.createElement('span');s.className='spark';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
 s.innerHTML='<b></b>'+Array.from({length:7},(_,i)=>`<i style="--a:${i*51+Math.random()*20}deg"><svg viewBox="0 0 24 24"><use href="#b"/></svg></i>`).join('');document.body.appendChild(s);setTimeout(()=>s.remove(),650);
 if(b.classList.contains('btn')){b.classList.add('zap');setTimeout(()=>b.classList.remove('zap'),400)}});

/* easter egg: 3 clicks on the logo = storm */
let lc3=0,lcT=0;document.querySelectorAll('.top .logo').forEach(l=>l.addEventListener('click',()=>{const n=performance.now();lc3=n-lcT<600?lc3+1:1;lcT=n;if(lc3>=3&&!still){lc3=0;for(let i=0;i<14;i++)setTimeout(()=>{const s=document.createElement('span');s.className='spark';s.style.left=Math.random()*innerWidth+'px';s.style.top=Math.random()*innerHeight*.7+'px';s.innerHTML='<b></b>'+Array.from({length:5},(_,k)=>`<i style="--a:${k*72}deg"><svg viewBox="0 0 24 24"><use href="#b"/></svg></i>`).join('');document.body.appendChild(s);setTimeout(()=>s.remove(),650)},i*90)}}));

/* reveal + split headings */
function splitHeads(){document.querySelectorAll('.rv h2').forEach(h=>{if(h.querySelector('.w'))return;let i=0;const o=[];h.childNodes.forEach(n=>{if(n.nodeType===3)n.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;o.push(/^\s+$/.test(t)?' ':`<span class="w" style="--i:${i++}">${t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`)});else if(n.nodeName==='BR')o.push('<br>');else if(n.nodeType===1)o.push(`<span class="w" style="--i:${i++}">${n.outerHTML}</span>`)});h.innerHTML=o.join('')})}
splitHeads();
let rio=null;
function reveal(){if(sysReduce)return;Hd.classList.add('js');if(!rio)rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.rv:not(.in)').forEach(el=>rio.observe(el))}
reveal();

/* intro (night splits) */
const intro=$('intro');let P=0;
if(sysReduce){intro.classList.add('static');$('mk').classList.add('on')}
function crackGeo(){const w=innerWidth,h=$('stage').clientHeight,m=w<=760,pts=m?[[52,0],[38,34],[60,34],[42,62],[62,62],[46,100]]:[[50,0],[42,34],[55,34],[45,62],[57,62],[47,100]];$('crack').setAttribute('viewBox',`0 0 ${w} ${h}`);$('crackP').setAttribute('d','M'+pts.map(q=>`${q[0]*w/100} ${q[1]*h/100}`).join('L'))}
crackGeo();addEventListener('resize',crackGeo);
function introUpdate(){if(sysReduce||document.body.classList.contains('page'))return;const r=intro.getBoundingClientRect();P=Math.min(1,Math.max(0,-r.top/Math.max(1,intro.offsetHeight-innerHeight)));
 const ht=$('htext');ht.style.opacity=1-sm(.03,.14,P);ht.style.transform=`translateY(${-sm(.03,.14,P)*40}px)`;$('hint').style.opacity=1-sm(0,.05,P);
 const ch=sm(.1,.64,P),drawn=Math.max(ch*.62,sm(.64,.69,P));$('crackP').style.strokeDashoffset=1-drawn;$('crackP').style.strokeWidth=(2+ch*4)+'px';
 $('crackP').style.opacity=P<.7?(.55+.45*ch)*(still?1:(.85+Math.random()*.15)):1-sm(.74,.84,P);
 $('charge').style.opacity=P>.08&&P<.69?1:0;$('chargeN').textContent=Math.round(Math.min(1,drawn/.62)*100)+'%';
 $('flash2').style.opacity=Math.max(0,1-Math.abs(P-.7)/.035)*.95;
 const sp=sm(.71,.93,P);$('shL').style.transform=`translateX(${-sp*70}%) rotate(${-sp*7}deg)`;$('shR').style.transform=`translateX(${sp*70}%) rotate(${sp*7}deg)`;
 const u=sm(.69,.8,P);$('under').style.opacity=u;$('under').style.pointerEvents=u>.5?'auto':'none';$('under').style.zIndex=u>.5?7:0;$('under').firstElementChild.style.transform=`scale(${.92+.08*sm(.7,.95,P)})`;$('mk').classList.toggle('on',P>.82);
 $('globe').style.opacity=1-sm(.66,.72,P);$('chips').style.opacity=1-sm(.6,.68,P);
 if(zapOn){$('flash2').style.opacity=0;$('crackP').style.opacity=0;$('shL').style.transform='translateX(-70%) rotate(-7deg)';$('shR').style.transform='translateX(70%) rotate(7deg)';$('under').style.opacity=1}}
let zLowT=0,zPlayed=false,zapOn=false;
function zapCheck(){if(sysReduce||still||document.body.classList.contains('page'))return;const now=performance.now();
 if(P<.6){zLowT=now;if(P<.3)zPlayed=false}
 else if(P>.9&&!zPlayed){zPlayed=true;if(now-zLowT<450){const z=$('zap');zapOn=true;z.classList.remove('go');void z.offsetWidth;z.classList.add('go');introUpdate();setTimeout(()=>{z.classList.remove('go');zapOn=false},950)}}}
let holdDone=false,prevY=0,holdOn=false,holdSkip=0;
function holdCheck(){if(sysReduce||still||document.body.classList.contains('page')){prevY=scrollY;return}if(performance.now()<holdSkip){prevY=scrollY;holdDone=true;return}const end=intro.offsetTop+intro.offsetHeight-innerHeight,y=scrollY;
 if(y<end-innerHeight*.8)holdDone=false;
 prevY=y}
function onScroll(){const pg=document.body.classList.contains('page');introUpdate();zapCheck();holdCheck();$('top').classList.toggle('light',pg||P>.8||scrollY>intro.offsetHeight);
 const max=document.documentElement.scrollHeight-innerHeight;$('prog').style.transform=`scaleX(${max>0?scrollY/max:0})`;$('totop').classList.toggle('on',scrollY>600);if(!pg){method();phone();stackInd()}}
addEventListener('scroll',onScroll,{passive:true});

/* splash + typing */
let splashDone=false,wantType=false;
function endSplash(){if(splashDone)return;splashDone=true;const s=$('splash');if(!s)return;s.classList.add('out');setTimeout(()=>s.remove(),520);if(wantType)setTimeout(startTyping,250)}
let spSeen=false;try{spSeen=!!sessionStorage.getItem('kd_spl');sessionStorage.setItem('kd_spl','1')}catch(e){}
if(sysReduce||spSeen||!/^\/?$/.test(location.pathname)){$('splash').remove();splashDone=true}else{setTimeout(endSplash,1500);$('splash').addEventListener('click',endSplash)}
const L1='',P2='כל קמפיין מתחיל ב',H2='הברקה',S2='.';
let typedStarted=false;
function t2(n){const a=P2.slice(0,n),b=H2.slice(0,Math.max(0,n-P2.length)),c=S2.slice(0,Math.max(0,n-P2.length-H2.length));$('t2').innerHTML=a+(b?`<span class="hl">${b}</span>`:'')+c}
function startTyping(){if(!splashDone){wantType=true;return}if(typedStarted)return;typedStarted=true;
 const N2=P2.length+H2.length+S2.length,done=()=>{if($('caret'))$('caret').remove()};
 if(still){$('t1').textContent=L1;t2(N2);done();return}
 $('t1').textContent=L1;done();$('t2').innerHTML=['כל','קמפיין','מתחיל','ב<span class="hl">הברקה</span>.'].map((w,i)=>`<span class="w" style="animation-delay:${.05+i*.14}s">${w}</span>`).join(' ')}

/* ---------- globe ---------- */
const LEADS=[["פנייה חדשה","Google Ads","siGoogle","#4285F4"],["טופס לידים","Facebook","siFacebook","#0866FF"],["הודעה חדשה","Instagram","siInstagram","#E4405F"],["הודעת וואטסאפ","סוכן AI ענה תוך 3 שניות","siWhatsapp","#25D366"],["פנייה חדשה","TikTok","siTiktok","#000000"],["שיחה נכנסת","מספר חכם","phone","#00B5A8"],["מייל חדש","טופס באתר","siGmail","#EA4335"],["פנייה חדשה","LinkedIn","siLinkedin","#0A66C2"],["הזמנה חדשה","Google Shopping","siGoogle","#4285F4"],["ליד חדש","Instagram Reels","siInstagram","#E4405F"]];
const chipsEl=$('chips'),POOL=[];
for(let k=0;k<16;k++){const d=document.createElement('div');d.className='chip';chipsEl.appendChild(d);POOL.push({el:d,on:false,t:0,n:0,d:3})}
const cv=$('globe');let R=null;
try{if(window.THREE)R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){R=null}
if(!R){cv.style.display='none';startTyping()}
else{
R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,200);C.position.set(0,0,4.6);
const G=new THREE.Group();S.add(G);const globe=new THREE.Group();G.add(globe);const RAD=1.7;
const LAT=31.5*Math.PI/180,LON=34.9*Math.PI/180;
const isr=new THREE.Vector3(Math.cos(LAT)*Math.cos(LON),Math.sin(LAT),-Math.cos(LAT)*Math.sin(LON)).multiplyScalar(RAD);
const A0=Math.atan2(-isr.x,isr.z);
const bin=atob(window.LAND||''),NF=16000,tgt=[],land=[];
for(let i=0;i<NF;i++){const isL=bin.length?(bin.charCodeAt(i>>3)>>(i&7))&1:(i%3===0);if(!isL&&i%5)continue;const y=1-(i/(NF-1))*2,r=Math.sqrt(1-y*y),th=i*2.399963229728653;tgt.push(Math.cos(th)*r*RAD,y*RAD,-Math.sin(th)*r*RAD);land.push(isL?1:0)}
const NP=land.length,sc=new Float32Array(NP*3),dl=new Float32Array(NP);
for(let i=0;i<NP;i++){const a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1),d=5+Math.random()*12;sc.set([Math.sin(b)*Math.cos(a)*d,Math.sin(b)*Math.sin(a)*d*.6,Math.cos(b)*d],i*3);dl[i]=Math.random()}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(tgt),3));pg.setAttribute('scat',new THREE.BufferAttribute(sc,3));pg.setAttribute('del',new THREE.BufferAttribute(dl,1));pg.setAttribute('land',new THREE.BufferAttribute(new Float32Array(land),1));
const UP={k:{value:still?1:0},pr:{value:Math.min(devicePixelRatio,2)},c1:{value:new THREE.Color('#12D8C8')},c2:{value:new THREE.Color('#00B5A8')}};
const dots=new THREE.Points(pg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:UP,
vertexShader:`attribute vec3 scat;attribute float del;attribute float land;uniform float k;uniform float pr;varying float vA;varying float vL;varying float vY;void main(){float e=clamp((k-del*.4)/.6,0.,1.);e=1.-pow(1.-e,3.);vec3 p=mix(scat,position,e);vec4 mv=modelViewMatrix*vec4(p,1.);vec3 n=normalize(normalMatrix*normalize(position));float f=dot(n,normalize(-mv.xyz));vA=mix(1.,smoothstep(-.15,.45,f),e);vL=land;vY=position.y;gl_PointSize=clamp((land>.5?2.6:1.5)*pr*(11./-mv.z),1.,9.);gl_Position=projectionMatrix*mv;}`,
fragmentShader:`uniform vec3 c1;uniform vec3 c2;varying float vA;varying float vL;varying float vY;void main(){vec2 q=gl_PointCoord-.5;if(dot(q,q)>.25)discard;vec3 col=vL>.5?mix(c2,c1,vY*.3+.5):vec3(.14,.2,.26);gl_FragColor=vec4(col,vA*(vL>.5?1.:.6));}`}));
dots.renderOrder=2;globe.add(dots);
const NS=3200,sst=new Float32Array(NS*3),stg=new Float32Array(NS*3),sph=new Float32Array(NS);
for(let i=0;i<NS;i++){const a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1),d=6+Math.random()*10;sst.set([Math.sin(b)*Math.cos(a)*d,Math.sin(b)*Math.sin(a)*d,Math.cos(b)*d],i*3);const j=(Math.random()*(tgt.length/3))|0;stg.set([tgt[j*3],tgt[j*3+1],tgt[j*3+2]],i*3);sph[i]=Math.random()}
const sgeo=new THREE.BufferGeometry();sgeo.setAttribute('position',new THREE.BufferAttribute(stg,3));sgeo.setAttribute('st',new THREE.BufferAttribute(sst,3));sgeo.setAttribute('ph',new THREE.BufferAttribute(sph,1));
const SU={T:{value:0},A:{value:0},pr:{value:Math.min(devicePixelRatio,2)}};
const stream=new THREE.Points(sgeo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:SU,
vertexShader:`attribute vec3 st;attribute float ph;uniform float T;uniform float A;uniform float pr;varying float vA;varying float vF;void main(){float f=fract(ph+T*1.15);float e=f*f*(3.-2.*f);vec3 p=mix(st,position,e);vec4 mv=modelViewMatrix*vec4(p,1.);vF=f;vA=A*smoothstep(0.,.2,f)*(1.-smoothstep(.85,1.,f));gl_PointSize=clamp((1.4+2.2*(1.-f))*pr*(11./-mv.z),1.,7.);gl_Position=projectionMatrix*mv;}`,
fragmentShader:`varying float vA;varying float vF;void main(){vec2 q=gl_PointCoord-.5;float d=dot(q,q);if(d>.25)discard;vec3 col=mix(vec3(.75,1.,.98),vec3(.07,.85,.78),vF);gl_FragColor=vec4(col,vA*(1.-d*3.));}`}));
stream.renderOrder=3;globe.add(stream);
const core=new THREE.Mesh(new THREE.SphereGeometry(RAD*.97,64,64),new THREE.MeshBasicMaterial({color:'#0a131c',transparent:true,opacity:0}));core.renderOrder=-1;globe.add(core);
const UA={o:{value:0},c:{value:new THREE.Color('#12D8C8')}};
const atm=new THREE.Mesh(new THREE.SphereGeometry(RAD*1.06,64,64),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:UA,
vertexShader:`varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
fragmentShader:`uniform vec3 c;uniform float o;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-max(dot(vN,vV),0.),3.5);gl_FragColor=vec4(c*f*.8*o,f*.8*o);}`}));
G.add(atm);
const beacon=new THREE.Mesh(new THREE.CircleGeometry(.04,24),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false}));beacon.position.copy(isr).multiplyScalar(1.012);beacon.lookAt(isr.clone().multiplyScalar(2));globe.add(beacon);
const bRing=new THREE.Mesh(new THREE.RingGeometry(.05,.066,40),new THREE.MeshBasicMaterial({color:'#12D8C8',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));bRing.position.copy(beacon.position);bRing.quaternion.copy(beacon.quaternion);globe.add(bRing);
const rings=[];[[3,.32,0],[3.7,-.42,.6],[4.4,.14,-.45]].forEach((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r[0],.006,8,200),new THREE.MeshBasicMaterial({color:i?'#1f2b38':'#12D8C8',transparent:true,opacity:0}));m.rotation.set(Math.PI/2+r[1],r[2],0);m.userData.o=i?.9:.35;G.add(m);rings.push(m)});
const arcCol=c=>c==='#000000'?'#ffffff':c;
const nodes=LEADS.slice(0,6).map((s,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.1,24,24),new THREE.MeshBasicMaterial({color:arcCol(s[3]),transparent:true,opacity:0}));G.add(m);return{m,ring:rings[i%3],ph:i*Math.PI/3+(i%3)*.5,sp:.14+(i%3)*.04}});
const starG=new THREE.BufferGeometry(),sp=new Float32Array(1500);for(let i=0;i<1500;i++)sp[i]=(Math.random()-.5)*(i%3==2?40:70);starG.setAttribute('position',new THREE.BufferAttribute(sp,3));
S.add(new THREE.Points(starG,new THREE.PointsMaterial({size:.05,color:'#12D8C8',transparent:true,opacity:.25,depthWrite:false})));
const SEG=48;
POOL.forEach(c=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(SEG*3),3));c.line=new THREE.Line(g,new THREE.LineBasicMaterial({color:'#12D8C8',transparent:true,opacity:0,depthWrite:false}));G.add(c.line);c.a=new THREE.Vector3();c.b=new THREE.Vector3();c.m=new THREE.Vector3();c.local=new THREE.Vector3()});
const pings=[];for(let k=0;k<8;k++){const m=new THREE.Mesh(new THREE.RingGeometry(.04,.06,40),new THREE.MeshBasicMaterial({color:'#12D8C8',transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));globe.add(m);pings.push({m,t:1})}
let pi=0;function ping(local,col){const p=pings[pi++%pings.length];p.t=0;p.m.material.color.set(col);p.m.position.copy(local).multiplyScalar(1.01);p.m.lookAt(local.clone().multiplyScalar(2))}
const tmp=new THREE.Vector3(),v=new THREE.Vector3(),np=nodes.map(()=>new THREE.Vector3()),e1=new THREE.Vector3(),e2=new THREE.Vector3();
e1.crossVectors(new THREE.Vector3(0,1,0),isr).normalize();e2.crossVectors(isr,e1).normalize();
let W=1,Hh=1,wide=true,mx=0,my=0,tx=0,ty=0,t=0,last=performance.now(),spawnT=0,count=0,ci=0,run=true,queued=false,pulse=0,K=still?1:0,Z=still?1:0,ready=false,t0=null,tr=null;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
function size(){W=cv.clientWidth;Hh=cv.clientHeight;R.setSize(W,Hh,false);C.aspect=W/Hh;C.updateProjectionMatrix();wide=W>760}
const ro=new ResizeObserver(size);ro.observe(cv);size();
function place(){nodes.forEach((n,i)=>{const r=n.ring.geometry.parameters.radius,a=n.ph+t*n.sp;tmp.set(Math.cos(a)*r,Math.sin(a)*r,0).applyEuler(n.ring.rotation);n.m.position.copy(tmp);np[i].copy(tmp)})}
function toScreen(vec){v.copy(vec).applyMatrix4(globe.matrixWorld).project(C);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*Hh]}
function spawn(burst){const c=POOL.find((x,i)=>!x.on&&(wide||burst||i<6));if(!c)return;const s=LEADS[ci%LEADS.length];c.n=ci%6;ci++;c.on=true;c.t=0;c.d=2.1+Math.random()*.7;c.col=arcCol(s[3]);
 const u=(Math.random()-.5)*.55,w=(Math.random()-.5)*.45;c.local.copy(isr).normalize().addScaledVector(e1,u).addScaledVector(e2,w).normalize().multiplyScalar(RAD);
 c.line.material.color.set(c.col);c.el.innerHTML=`<i>${brand(s[2],s[3])}</i><span><b>${s[0]}</b><small>${s[1]}</small></span>`}
function arcs(dt){POOL.forEach(c=>{if(!c.on){c.line.material.opacity=0;return}c.t+=dt/c.d;
  c.a.copy(np[c.n]);c.b.copy(c.local).applyQuaternion(globe.quaternion);c.m.copy(c.a).add(c.b).multiplyScalar(.5);c.m.setLength(Math.max(c.m.length(),RAD)+1.3);
  if(c.t>=1){c.on=false;c.el.style.opacity=0;c.line.material.opacity=0;ping(c.local,c.col);pulse=1;count++;$('count').textContent=count;return}
  const arr=c.line.geometry.attributes.position.array,head=Math.min(1,c.t*1.15),tail=Math.max(0,head-.45);
  for(let k=0;k<SEG;k++){const u=tail+(head-tail)*k/(SEG-1),a=(1-u)*(1-u),b=2*(1-u)*u,d=u*u;arr[k*3]=c.a.x*a+c.m.x*b+c.b.x*d;arr[k*3+1]=c.a.y*a+c.m.y*b+c.b.y*d;arr[k*3+2]=c.a.z*a+c.m.z*b+c.b.z*d}
  c.line.geometry.attributes.position.needsUpdate=true;c.line.material.opacity=.9*Math.min(1,(1-c.t)/.15+.2);
  const u=head,a=(1-u)*(1-u),b=2*(1-u)*u,d=u*u;v.set(c.a.x*a+c.m.x*b+c.b.x*d,c.a.y*a+c.m.y*b+c.b.y*d,c.a.z*a+c.m.z*b+c.b.z*d).applyMatrix4(G.matrixWorld).project(C);
  const x=(v.x*.5+.5)*W,y=(-v.y*.5+.5)*Hh,o=Math.min(1,c.t/.1)*Math.min(1,(1-c.t)/.2),s=1-c.t*.35;
  c.el.style.opacity=o;c.el.style.transform=`translate(${x}px,${y}px) translate(-50%,-130%) scale(${s})`});
 pings.forEach(p=>{if(p.t<1){p.t+=dt/1.1;p.m.scale.setScalar(1+p.t*5);p.m.material.opacity=(1-p.t)*.9}else p.m.material.opacity=0})}
const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3),eio=x=>x<0?0:x>1?1:x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function frame(now){queued=false;const dt=Math.min(.05,(now-last)/1000);last=now;if(t0===null&&splashDone)t0=now;
 if(!still&&K<1)K=t0===null?0:Math.min(1,(now-t0)/1250);else K=1;UP.k.value=K;{const TT=t0===null?0:(now-t0)/1000;SU.T.value=TT;SU.A.value=still||t0===null?0:1-sm(1.25,1.8,TT);stream.visible=SU.A.value>0}
 const after=ease((K-.8)/.2);core.material.opacity=after*.96;UA.o.value=after;beacon.material.opacity=after;
 if(K>=1&&!ready){ready=true;tr=now;G.updateMatrixWorld();
  setTimeout(startTyping,still?0:200)}
 if(ready&&!still)Z=Math.min(1,Math.max(0,(now-tr)/1400));else if(still)Z=1;
 const z=eio(Z);rings.forEach(r=>{r.material.opacity=r.userData.o*z;r.scale.setScalar(.6+.4*z)});nodes.forEach(n=>n.m.material.opacity=z);
 t+=still?0:dt;pulse*=.92;mx+=(tx-mx)*.05;my+=(ty-my)*.05;
  const ch=sm(.1,.64,P);
 C.position.z=4.6+((wide?11:12.5)-4.6)*z-ch*3.2;
 G.position.x=(wide?-Math.min(3.2,W/Hh*1.38):0)*z*(1-ch);G.position.y=(wide?0:-1.95)*z*(1-ch);G.scale.setScalar((wide?1:1-.24*z*(1-ch))*(1+pulse*.012));
 G.rotation.x=LAT+my*.15*z;G.rotation.y=mx*.3*z;dragR+=(dragT-dragR)*.14;if(!dragOn)dragT*=.93;globe.rotation.y=A0+Math.sin(t*.22)*.32*z+dragR;
 const bp=(t*.8)%1;bRing.scale.setScalar(1+bp*3);bRing.material.opacity=after*(1-bp)*.9;
  place();G.updateMatrixWorld();
 if(ready&&!still){spawnT+=dt;if(spawnT>(Z<1?.45:(wide?.26:.38))*(1-ch*.6)){spawnT=0;spawn()}arcs(dt)}else POOL.forEach(c=>{c.on=false;c.el.style.opacity=0;c.line.material.opacity=0});
 introUpdate();R.render(S,C);if(run&&(!still||!ready))req()}
function req(){if(!queued){queued=true;requestAnimationFrame(frame)}}
kick=()=>{last=performance.now();req()};
/* interaction: drag nudges the globe, click/tap sends a burst of leads */
let dragR=0,dragT=0,dragOn=false,dX=0,dMoved=0;
cv.style.touchAction='pan-y';cv.style.cursor='grab';
let lastBurst=0;cv.addEventListener('click',()=>{if(!ready||still||performance.now()-lastBurst<400||dMoved>8)return;lastBurst=performance.now();pulse=1;for(let k=0;k<6;k++)setTimeout(()=>{spawn(true);kick()},k*110)});
cv.addEventListener('pointerdown',e=>{if(!ready)return;dragOn=true;dX=e.clientX;dMoved=0;cv.style.cursor='grabbing';kick()});
addEventListener('pointermove',e=>{if(!dragOn)return;const dx=e.clientX-dX;dMoved=Math.max(dMoved,Math.abs(dx));dragT=Math.max(-.7,Math.min(.7,dx/innerWidth*2.4))},{passive:true});
const dragEnd=()=>{if(!dragOn)return;dragOn=false;cv.style.cursor='grab';if(dMoved<8&&!still&&performance.now()-lastBurst>400){lastBurst=performance.now();pulse=1;for(let k=0;k<6;k++)setTimeout(()=>{spawn(true);kick()},k*110)}};
addEventListener('pointerup',dragEnd);addEventListener('pointercancel',()=>{dragOn=false});
place();req();
const io=new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)kick()},{threshold:0});io.observe($('stage'));
}

legacyHash();route();onScroll();if(curPath()==='/'&&location.hash.length>1&&$(location.hash.slice(1)))setTimeout(()=>goTo(location.hash.slice(1)),600);
}
