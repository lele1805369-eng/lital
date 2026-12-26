/*
  LITAL | LIVE MUSIC
  ─────────────────────────────────────────────────────────────
  כל התוכן של האתר נמצא בקובץ הזה. אין צורך לגעת ב HTML או ב CSS
  כדי להוסיף שיר, סרטון, תמונה או המלצה.
  All site content lives here. See README.md for a step by step guide.

  שלושה דפים:
    index.html     דף הבית. בחירה בין שני המסלולים.
    weddings.html  חתונות ורגעים מיוחדים.
    live.html      הופעות חיות ואירועים.
*/
window.SITE = {

  /* true  = מציג תגיות "נדרש תוכן" ומקומות שמורים לתמונות.
     false = לפני עלייה לאוויר. מקומות לתמונות שעוד לא הגיעו פשוט לא יוצגו. */
  showContentHints: true,

  contact: {
    phoneDisplay: '052 823 1900',
    phoneHref: 'tel:+972528231900',
    email: 'Lital.booking@gmail.com',
    whatsappNumber: '972528231900',
    /* ההודעה המוכנה בוואטסאפ, לפי הדף.
       בכפתור: data-wa="wedding" או data-wa="live". בלי ערך = general. */
    whatsappText: {
      general: {
        he: 'היי ליטל, הגעתי דרך האתר שלך ואשמח לקבל פרטים על הופעה ❤️',
        en: 'Hi Lital, I found you through your website and would love to get details about a performance ❤️'
      },
      wedding: {
        he: 'היי ליטל, הגעתי דרך האתר שלך ואני מתעניין/ת בשירה לחתונה. אשמח לקבל פרטים ❤️',
        en: "Hi Lital, I found you through your website and I'm interested in singing for a wedding. I'd love to get details ❤️"
      },
      live: {
        he: 'היי ליטל, הגעתי דרך האתר שלך ואני מתעניין/ת בהזמנת הופעה. אשמח לקבל פרטים ❤️',
        en: "Hi Lital, I found you through your website and I'm interested in booking a show. I'd love to get details ❤️"
      }
    }
  },

  social: [
    { name: 'Instagram',   url: 'https://www.instagram.com/litaloh__/' },
    { name: 'TikTok',      url: 'https://www.tiktok.com/@litalohayon2' },
    { name: 'Spotify',     url: 'https://open.spotify.com/artist/1hhYJFzwMOF0ZFgJgFsfKr' },
    { name: 'Apple Music', url: 'https://music.apple.com/il/artist/%D7%9C%D7%99%D7%98%D7%9C/1749784948?l=he' },
    { name: 'YouTube',     url: 'https://youtube.com/@litalohayon6773' }
  ],

  /* תמונות הפתיחה נמצאות בקבצי ה HTML:
       index.html     assets/img/live/hero-*.webp
       weddings.html  assets/img/wedding/hero.svg (איור; אפשר להחליף בתמונה)
       live.html      assets/img/live/hero-*.webp (אותה תמונה כמו בדף הבית)
     להחלפה: שמרי קובץ חדש באותו שם. */

  /* תמונה לאזור "מי אני". null עד שתהיה תמונה.
     focus קובע איזה חלק בתמונה יישאר במרכז החיתוך, לדוגמה '50% 30%'. */
  aboutMedia: { src: 'assets/img/about/studio-mic.webp', focus: '50% 28%', alt: { he: 'ליטל שרה במיקרופון באולפן', en: 'Lital singing into a microphone in the studio' } },

  /* תמונות מהופעות. מוצגות בדף ההופעות החיות, בשורה "תמונות".
     ratio = יחס הרוחב לגובה של התמונה. */
  livePhotos: [
    { src: 'assets/img/live/stage-1.webp', ratio: '16 / 9', focus: '40% 40%', alt: { he: 'ליטל שרה על הבמה, לצד גיטריסט', en: 'Lital singing on stage next to a guitarist' } },
    { src: 'assets/img/live/stage-3.webp', ratio: '4 / 5', focus: '50% 40%', alt: { he: 'ליטל שרה על הבמה באור כחול', en: 'Lital singing on stage in blue light' } },
    { src: 'assets/img/live/stage-4.webp', ratio: '923 / 1500', focus: '50% 40%', alt: { he: 'ליטל בהופעה בחוץ, לצד גיטריסט', en: 'Lital performing outdoors next to a guitarist' } }
  ],

  /* ספריית השירים. כל שיר נפתח ב Spotify בלחיצה. אין נגן באתר.
     spotify: מזהה השיר מהקישור open.spotify.com/track/<מזהה>
     cover:   תמונת העטיפה. להחלפה: שמרי קובץ ריבועי בתיקייה assets/img/covers ועדכני כאן את השם.
              כשאין עטיפה (null) מוצג מקום שמור מעוצב עם שם השיר. */
  tracks: [
    { spotify: '4tVlnhIFaRlHIZZKfpoQmG', title: { he: 'בא לי אהבה', en: 'Ba Li Ahava' }, cover: 'assets/img/covers/ba-li-ahava' },
    { spotify: '1LtN3n9WQUJy39OLcxrhiF', title: { he: 'למה זה ככה', en: 'Lama Ze Kacha' }, cover: 'assets/img/covers/lama-ze-kacha' },
    { spotify: '1zduFXEbcWyXgxV40z82BC', title: { he: 'אבא', en: 'Aba' }, cover: 'assets/img/covers/aba' },
    { spotify: '3ioGQBwzxWn7XRjrcXSY7Y', title: { he: 'קר', en: 'Kar' }, cover: 'assets/img/covers/kar' }
  ],

  /* סדר הקטגוריות. כפתור סינון יופיע רק לקטגוריה שיש בה לפחות סרטון אחד. */
  videoCategories: ['live', 'original', 'events', 'wedding'],

  /* סרטונים. pages קובע באיזה דף הסרטון מופיע: 'weddings', 'live' או שניהם.
     קובץ מקומי: { pages: ['live'], category: 'live', portrait: true, src: 'assets/video/x.mp4', poster: 'assets/img/video/x.webp', title: { he: '...', en: '...' } }
     יוטיוב:     { pages: ['live'], category: 'live', youtube: 'VIDEO_ID', title: {...} } */
  videos: [
    { pages: ['live'], category: 'live', portrait: true, src: 'assets/video/garden-show.mp4', poster: 'assets/img/video/garden-show.webp', title: { he: 'מתוך הופעה חיה', en: 'From a live show' } },
    { pages: ['live'], category: 'live', portrait: true, src: 'assets/video/umbrellas-show.mp4', poster: 'assets/img/video/umbrellas-show.webp', title: { he: 'הופעה מתחת למטריות', en: 'Live under the umbrellas' } },
    { pages: ['live'], category: 'original', portrait: true, src: 'assets/video/lama-ze-kacha-live.mp4', poster: 'assets/img/video/lama-ze-kacha-live.webp', title: { he: 'למה זה ככה · לייב', en: 'Lama Ze Kacha · live' } },
    { pages: ['live'], category: 'live', portrait: true, src: 'assets/video/street-show.mp4', poster: 'assets/img/video/street-show.webp', title: { he: 'רגע מהופעה', en: 'A moment from a show' } }
  ],

  /* המלצות. האזור יופיע רק כשיש כאן לפחות המלצה אחת אמיתית.
     { quote: { he: '...', en: '...' }, name: 'שם', context: { he: 'הופעה בבר, 2026', en: 'Bar show, 2026' } } */
  testimonials: []
};

window.I18N = {
  he: {
    /* ---- shared ---- */
    'meta.home.title': 'Lital | Live Music · הופעות חיות לאירועים ולרגעים מיוחדים',
    'meta.home.desc': 'ליטל, זמרת יוצרת. שירה לרגעים המיוחדים בחתונה, והופעות חיות עם גיטריסט לאירועים פרטיים, אירועי חברה, ברים ומסעדות.',
    'meta.weddings.title': 'שירה לחתונה · Lital | Live Music',
    'meta.weddings.desc': 'שירה חיה לרגעים המיוחדים בחתונה: כניסה לחופה, סלואו וקבלת פנים. על גבי פלייבק או בשירה חיה בשילוב פלייבק.',
    'meta.live.title': 'הופעות חיות ואירועים · Lital | Live Music',
    'meta.live.desc': 'הופעה חיה עם גיטריסט לאירועים פרטיים, אירועי חברה, ברים ומסעדות. מופע קאברים, מופע משולב ומופע מקורי.',
    'skip': 'מעבר לתוכן הראשי',
    'nav.label': 'ניווט ראשי',
    'nav.wed': 'חתונות ורגעים מיוחדים',
    'nav.live': 'הופעות חיות ואירועים',
    'nav.contact': 'יצירת קשר',
    'nav.homeLink': 'דף הבית',
    'nav.home': 'ליטל, לדף הבית',
    'cta.book': 'להזמנת הופעה',
    'cta.wed': 'לתיאום הופעה לחתונה',
    'cta.waHint': 'נפתח בוואטסאפ',
    'lang.switch': 'EN',
    'lang.label': 'Switch to English',
    'menu.open': 'פתיחת התפריט',
    'menu.close': 'סגירת התפריט',
    'menu.title': 'תפריט',
    'kicker': 'ליטל · זמרת יוצרת',

    /* ---- home ---- */
    'home.title': 'הופעות חיות לאירועים ולרגעים מיוחדים',
    'home.sub': 'שני סוגי הופעות, לשני סוגים של רגעים. מה אתם מחפשים?',
    'home.photoAlt': 'ליטל בהופעה חיה עם נגנים',
    'paths.label': 'בחירת סוג ההופעה',
    'path.wed.d': 'שירה בכניסה לחופה, בסלואו ובקבלת הפנים.',
    'path.live.d': 'הופעה עם גיטריסט לאירועים פרטיים, אירועי חברה, ברים ומסעדות.',
    'home.contact.lead': 'ספרו לי על האירוע, ואחזור אליכם עם פרטים וזמינות. ההודעה מגיעה ישירות אליי.',

    /* ---- weddings ---- */
    'w.title': 'הרגעים שלכם. המוזיקה שתלווה אותם.',
    'w.sub': 'שירה חיה לרגעים המיוחדים בחתונה: בכניסה לחופה, בסלואו ובקבלת הפנים.',
    'w.howLink': 'איך זה עובד',
    'w.photoAlt': 'איור של חופה עם פרחים, מנורות ושביל',
    'w.t1': 'כניסה לחופה',
    'w.t2': 'סלואו',
    'w.t3': 'קבלת פנים',
    'w.svc.title': 'מה אפשר להזמין לחתונה',
    'w.svc.lead': 'שירה חיה לשלושה רגעים בחתונה.',
    'w.s1.d': 'ביצוע של שיר לבחירתכם, בהתאמה לרגע ולסגנון שתרצו ליצור.',
    'w.s2.d': 'ביצוע חי של השיר שבחרתם, כדי להפוך את הרגע האישי שלכם למיוחד.',
    'w.s3.d': 'שירה חיה שמלווה את קבלת הפנים ויוצרת אווירה נעימה, אינטימית ומוזיקלית לאורחים.',
    'w.how.title': 'איך זה עובד?',
    'w.how.lead': 'ארבעה צעדים פשוטים, מהשיחה הראשונה ועד האירוע.',
    'w.how.1.t': 'בוחרים את השיר',
    'w.how.1.d': 'אתם בוחרים את השיר לכל רגע.',
    'w.how.2.t': 'מתאמים את אופן הביצוע',
    'w.how.2.d': 'מדברים יחד על הרגע ועל הסגנון שתרצו ליצור.',
    'w.how.3.t': 'בוחרים סוג ביצוע',
    'w.how.3.d': 'שתי אפשרויות, לבחירתכם:',
    'w.opt1': 'שירה על גבי פלייבק',
    'w.opt2': 'שירה חיה בשילוב פלייבק',
    'w.how.4.t': 'מתאמים את כל הפרטים',
    'w.how.4.d': 'סוגרים יחד את כל הפרטים לקראת האירוע.',
    'w.about.p1': 'אני ליטל, זמרת יוצרת.',
    'w.about.p2': 'מאז שאני זוכרת את עצמי אהבתי לשיר, והיום המוזיקה היא הדרך שלי להתחבר לאנשים.',
    'w.about.p3': 'ברגעים המרגשים של החתונה אני רוצה ליצור רגע של חיבור, שבו אתם והאורחים שלכם מרגישים את מה שהרגע מביא איתו.',
    'w.q1': 'אפשר לבחור כל שיר?',
    'w.a1': 'את השיר בוחרים בני הזוג. רוצים לבדוק שיר מסוים? כתבו לי ונבדוק יחד.',
    'w.q2': 'אפשר לבצע שיר שלא נמצא ברפרטואר שלך?',
    'w.a2': 'כתבו לי איזה שיר אתם רוצים, ואחזור אליכם עם תשובה.',
    'w.q3': 'האם את שרה עם גיטריסט?',
    'w.a3': 'בחתונות אני שרה על גבי פלייבק, או בשירה חיה בשילוב פלייבק, לפי בחירתכם. הופעות עם גיטריסט מוצגות בעמוד ההופעות החיות והאירועים.',
    'w.q4': 'איך מתאמים את הביצוע?',
    'w.a4': 'אתם בוחרים את השיר, ויחד אנחנו מתאמים את אופן הביצוע ובוחרים בין שירה על גבי פלייבק לשירה חיה בשילוב פלייבק. לקראת האירוע סוגרים יחד את כל הפרטים.',
    'w.q5': 'איך מקבלים הצעת מחיר?',
    'w.a5': 'שלחו לי הודעה עם פרטי החתונה, ואחזור אליכם עם הצעה אישית.',
    'w.end.title': 'בואו נתכנן יחד את הרגע שלכם',
    'w.end.lead': 'ספרו לי על החתונה ועל הרגעים שחשובים לכם, ואחזור אליכם עם פרטים וזמינות.',
    'w.cross': 'מחפשים הופעה חיה לאירוע?',

    /* ---- live ---- */
    'l.title': 'הופעות חיות לאירועים עם אופי',
    'l.sub': 'הופעה חיה עם גיטריסט, עם רפרטואר של קאברים אהובים ושירים מקוריים שלי.',
    'l.watch': 'לצפייה במופעים',
    'l.photoAlt': 'ליטל בהופעה חיה עם נגנים',
    'l.t1': 'אירועים פרטיים',
    'l.t2': 'אירועי חברה',
    'l.t3': 'ברים ומסעדות',
    'fmt.title': 'שלושה מופעים לבחירה',
    'fmt.lead': 'בכל המופעים אני מופיעה עם גיטריסט. ההבדל הוא ברפרטואר.',
    'fmt.rep': 'רפרטואר',
    'fmt.band': 'הרכב',
    'fmt.bandv': 'ליטל וגיטריסט',
    'fmt.len': 'אורך',
    'fmt.1.t': 'מופע קאברים',
    'fmt.1.d': 'הופעה מלאה של שירים מוכרים ואהובים.',
    'fmt.1.rep': 'קאברים',
    'fmt.2.t': 'מופע משולב',
    'fmt.2.d': 'השירים המקוריים שלי לצד קאברים מוכרים.',
    'fmt.2.rep': 'מקוריים וקאברים',
    'fmt.3.t': 'מופע מקורי',
    'fmt.3.d': 'מופע של השירים המקוריים שלי בלבד.',
    'fmt.3.rep': 'מקוריים בלבד',
    'fmt.3.len': 'כ 25 דקות',
    'l.for.title': 'למי זה מתאים?',
    'l.e1': 'אירועים פרטיים',
    'l.e2': 'אירועי חברה',
    'l.e3': 'ברים ומסעדות',
    'l.e4': 'אירועים אינטימיים',
    'l.e5': 'אירועים שבהם רוצים ליצור אווירה מוזיקלית מיוחדת',
    'l.vibe.p1': 'הסגנון שלי עדין, רגשי ומלודי.',
    'l.vibe.p2': 'מוזיקה שיוצרת אווירה, חיבור והתרגשות, לאירועים שבהם מחפשים חוויה מוזיקלית.',
    'l.about.p1': 'אני ליטל, זמרת יוצרת.',
    'l.about.p2': 'המוזיקה שלי עדינה, רגשית ומלודית, ובהופעות אני מביאה את השירים המקוריים שלי לצד קאברים אהובים.',
    'l.about.p3': 'על הבמה אני רוצה ליצור רגע של חיבור, שבו כל אחד יכול להרגיש את מה שהרגע שלו מביא איתו.',
    'l.q1': 'מה כולל המופע?',
    'l.a1': 'הופעה חיה שלי עם גיטריסט, באחד משלושת המופעים: מופע קאברים, מופע משולב או מופע מקורי. לשאר הפרטים, כתבו לי.',
    'l.q2': 'אפשר לבחור את השירים?',
    'l.a2': 'כתבו לי אילו שירים חשובים לכם, ונדבר על זה יחד.',
    'l.q3': 'אפשר לשלב שירים מקוריים וקאברים?',
    'l.a3': 'כן. זה המופע המשולב: השירים המקוריים שלי לצד קאברים מוכרים.',
    'l.q4': 'כמה זמן נמשכת הופעה?',
    'l.a4': 'המופע המקורי נמשך כ 25 דקות. על משך מופע הקאברים והמופע המשולב, כתבו לי.',
    'l.q5': 'לאילו סוגי אירועים אפשר להזמין אותך?',
    'l.a5': 'אירועים פרטיים, אירועי חברה, ברים, מסעדות, אירועים אינטימיים ואירועים נוספים שבהם רוצים ליצור אווירה מוזיקלית.',
    'l.q6': 'איך מקבלים הצעת מחיר?',
    'l.a6': 'שלחו לי הודעה עם פרטי האירוע. כל הצעה נבנית באופן אישי, אחרי שיחה קצרה על האירוע.',
    'l.end.title': 'מחפשים הופעה לאירוע שלכם?',
    'l.end.lead': 'ספרו לי על האירוע, ואחזור אליכם עם פרטים וזמינות.',
    'l.cross': 'מתחתנים? שירה לרגעים המיוחדים בחתונה',

    /* ---- shared sections ---- */
    'faq.title': 'שאלות נפוצות',
    'faq.ask': 'לשאלה בוואטסאפ',
    'watch.title': 'מההופעות',
    'watch.photos': 'תמונות',
    'watch.videos': 'סרטונים',
    'videos.title': 'סרטונים',
    'videos.all': 'הכל',
    'cat.live': 'הופעות חיות',
    'cat.original': 'מוזיקה מקורית',
    'cat.events': 'אירועים',
    'cat.wedding': 'חתונות',
    'videos.filter': 'סינון לפי קטגוריה',
    'videos.soon': 'בקרוב',
    'videos.soonText': 'סרטונים מההופעות בדרך.',
    'videos.channel': 'לסרטונים ביוטיוב',
    'videos.watch': 'צפייה: {title}',
    'videos.close': 'סגירת הסרטון',
    'carousel.prev': 'הקודם',
    'carousel.next': 'הבא',

    'music.title': 'להתרשם מהמוזיקה שלי',
    'music.lead': 'ארבעה שירים מקוריים שלי. לחיצה על שיר תפתח אותו ב Spotify.',
    'music.library': 'הספרייה',
    'music.count': '{n} שירים',
    'music.open': 'להאזנה ב Spotify',
    'music.aria': '{title}, להאזנה ב Spotify',
    'music.listenOn': 'כל השירים גם ב',

    'about.title': 'מי אני',
    'about.title2': 'קצת עליי',
    'about.p1': 'אני ליטל, זמרת יוצרת.',
    'about.p2': 'מאז שאני זוכרת את עצמי אהבתי לשיר. הייתי ילדה שקטה וביישנית, והמוזיקה הייתה המקום שבו הרגשתי מובנת.',
    'about.p3': 'לקח לי זמן להאמין שאפשר להפוך את זה למקצוע. היום המוזיקה היא הדרך שלי להתחבר לאנשים.',
    'about.p4': 'בכל הופעה אני רוצה ליצור רגע של חיבור, שבו כל אחד יכול להרגיש את מה שהרגע שלו מביא איתו.',
    'about.q': 'לפעמים הדבר שהכי אוהבים לעשות הוא גם הדבר שנועדנו לעשות.',

    'reviews.title': 'מילים חמות',

    'contact.title': 'להזמנת הופעה',
    'contact.wa': 'להזמנת הופעה בוואטסאפ',
    'contact.call': 'חיוג',
    'contact.email': 'מייל',
    'contact.follow': 'לעקוב אחריי',

    'footer.top': 'חזרה למעלה',
    'footer.rights': 'כל הזכויות שמורות',
    'opens.new': '(נפתח בחלון חדש)',

    'hint.cover': 'נדרש תוכן: עטיפת השיר',
    'hint.video': 'נדרש תוכן: סרטון מהופעה',
    'hint.about': 'נדרש תוכן: תמונה אישית'
  },

  en: {
    'meta.home.title': 'Lital | Live Music · Live shows for events and special moments',
    'meta.home.desc': 'Lital, singer songwriter. Singing for the special moments of a wedding, and live shows with a guitarist for private events, company events, bars and restaurants.',
    'meta.weddings.title': 'Wedding singing · Lital | Live Music',
    'meta.weddings.desc': 'Live singing for the special moments of your wedding: the aisle, the first dance and the reception. Over a backing track, or live combined with a backing track.',
    'meta.live.title': 'Live shows and events · Lital | Live Music',
    'meta.live.desc': 'A live show with a guitarist for private events, company events, bars and restaurants. A covers show, a mixed show and an originals show.',
    'skip': 'Skip to main content',
    'nav.label': 'Main navigation',
    'nav.wed': 'Weddings and special moments',
    'nav.live': 'Live shows and events',
    'nav.contact': 'Contact',
    'nav.homeLink': 'Home',
    'nav.home': 'Lital, home page',
    'cta.book': 'Book a show',
    'cta.wed': 'Book wedding singing',
    'cta.waHint': 'Opens in WhatsApp',
    'lang.switch': 'עב',
    'lang.label': 'מעבר לעברית',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'menu.title': 'Menu',
    'kicker': 'Lital · Singer songwriter',

    'home.title': 'Live music for events and special moments',
    'home.sub': 'Two kinds of shows, for two kinds of moments. What are you looking for?',
    'home.photoAlt': 'Lital performing live with musicians',
    'paths.label': 'Choose the kind of show',
    'path.wed.d': 'Singing for the aisle, the first dance and the reception.',
    'path.live.d': 'A show with a guitarist for private events, company events, bars and restaurants.',
    'home.contact.lead': "Tell me about your event and I'll get back to you with details and availability. Your message comes straight to me.",

    'w.title': 'Your moments. The music that carries them.',
    'w.sub': 'Live singing for the special moments of your wedding: walking down the aisle, the first dance and the reception.',
    'w.howLink': 'How it works',
    'w.photoAlt': 'Illustration of a chuppah with flowers, lanterns and an aisle',
    'w.t1': 'The aisle',
    'w.t2': 'First dance',
    'w.t3': 'Reception',
    'w.svc.title': 'What you can book for your wedding',
    'w.svc.lead': 'Live singing for three moments of your wedding.',
    'w.s1.d': 'A song of your choice, performed to suit the moment and the mood you want to create.',
    'w.s2.d': 'A live performance of the song you chose, to make your personal moment special.',
    'w.s3.d': 'Live singing that accompanies the reception and creates a warm, intimate, musical atmosphere for your guests.',
    'w.how.title': 'How it works',
    'w.how.lead': 'Four simple steps, from the first conversation to the event.',
    'w.how.1.t': 'You choose the song',
    'w.how.1.d': 'You pick the song for each moment.',
    'w.how.2.t': 'We plan the performance',
    'w.how.2.d': 'We talk about the moment and the mood you want to create.',
    'w.how.3.t': 'You choose the style',
    'w.how.3.d': 'Two options, your choice:',
    'w.opt1': 'Singing over a backing track',
    'w.opt2': 'Live singing combined with a backing track',
    'w.how.4.t': 'We settle the details',
    'w.how.4.d': 'We finalise all the details ahead of the event.',
    'w.about.p1': "I'm Lital, a singer songwriter.",
    'w.about.p2': 'For as long as I can remember I loved to sing, and today music is how I connect with people.',
    'w.about.p3': 'At the most moving moments of a wedding, I want to create a moment of connection, where you and your guests feel whatever the moment brings.',
    'w.q1': 'Can we choose any song?',
    'w.a1': 'The couple chooses the song. Want to check a specific song? Write to me and we will look at it together.',
    'w.q2': "Can you perform a song that isn't in your repertoire?",
    'w.a2': "Tell me which song you have in mind and I'll get back to you with an answer.",
    'w.q3': 'Do you sing with a guitarist?',
    'w.a3': 'At weddings I sing over a backing track, or live combined with a backing track, whichever you prefer. Shows with a guitarist are on the live shows and events page.',
    'w.q4': 'How do we plan the performance?',
    'w.a4': 'You choose the song, and together we plan the performance and choose between singing over a backing track and live singing combined with a backing track. Ahead of the event we settle all the details together.',
    'w.q5': 'How do we get a quote?',
    'w.a5': "Send me a message with your wedding details and I'll get back to you with a personal offer.",
    'w.end.title': "Let's plan your moment together",
    'w.end.lead': "Tell me about your wedding and the moments that matter to you, and I'll get back to you with details and availability.",
    'w.cross': 'Looking for a live show for an event?',

    'l.title': 'Live shows for events with character',
    'l.sub': 'A live show with a guitarist, with a repertoire of well loved covers and my own original songs.',
    'l.watch': 'Watch the shows',
    'l.photoAlt': 'Lital performing live with musicians',
    'l.t1': 'Private events',
    'l.t2': 'Company events',
    'l.t3': 'Bars and restaurants',
    'fmt.title': 'Three shows to choose from',
    'fmt.lead': 'In every show I perform with a guitarist. What changes is the repertoire.',
    'fmt.rep': 'Repertoire',
    'fmt.band': 'Line up',
    'fmt.bandv': 'Lital and a guitarist',
    'fmt.len': 'Length',
    'fmt.1.t': 'Covers show',
    'fmt.1.d': 'A full show of well known, well loved songs.',
    'fmt.1.rep': 'Covers',
    'fmt.2.t': 'Mixed show',
    'fmt.2.d': 'My original songs alongside well known covers.',
    'fmt.2.rep': 'Originals and covers',
    'fmt.3.t': 'Originals show',
    'fmt.3.d': 'A show of my original songs only.',
    'fmt.3.rep': 'Originals only',
    'fmt.3.len': 'About 25 minutes',
    'l.for.title': 'Who it is for',
    'l.e1': 'Private events',
    'l.e2': 'Company events',
    'l.e3': 'Bars and restaurants',
    'l.e4': 'Intimate events',
    'l.e5': 'Events that want a special musical atmosphere',
    'l.vibe.p1': 'My style is gentle, emotional and melodic.',
    'l.vibe.p2': 'Music that creates atmosphere, connection and emotion, for events looking for a musical experience.',
    'l.about.p1': "I'm Lital, a singer songwriter.",
    'l.about.p2': 'My music is gentle, emotional and melodic, and at my shows I bring my original songs alongside well loved covers.',
    'l.about.p3': 'On stage I want to create a moment of connection, where everyone can feel whatever their moment brings.',
    'l.q1': 'What does the show include?',
    'l.a1': 'A live show with me and a guitarist, in one of three shows: a covers show, a mixed show or an originals show. For anything else, write to me.',
    'l.q2': 'Can we choose the songs?',
    'l.a2': 'Tell me which songs matter to you, and we will talk it through together.',
    'l.q3': 'Can you combine original songs and covers?',
    'l.a3': 'Yes. That is the mixed show: my original songs alongside well known covers.',
    'l.q4': 'How long is a show?',
    'l.a4': 'The originals show is about 25 minutes. For the length of the covers show and the mixed show, write to me.',
    'l.q5': 'What kinds of events can I book you for?',
    'l.a5': 'Private events, company events, bars, restaurants, intimate events and other events that want a musical atmosphere.',
    'l.q6': 'How do I get a quote?',
    'l.a6': 'Send me a message with your event details. Every offer is put together personally, after a short chat about the event.',
    'l.end.title': 'Looking for a show for your event?',
    'l.end.lead': "Tell me about your event and I'll get back to you with details and availability.",
    'l.cross': 'Getting married? Singing for your wedding moments',

    'faq.title': 'Frequently asked questions',
    'faq.ask': 'Ask on WhatsApp',
    'watch.title': 'From the shows',
    'watch.photos': 'Photos',
    'watch.videos': 'Videos',
    'videos.title': 'Videos',
    'videos.all': 'All',
    'cat.live': 'Live shows',
    'cat.original': 'Original music',
    'cat.events': 'Events',
    'cat.wedding': 'Weddings',
    'videos.filter': 'Filter by category',
    'videos.soon': 'Coming soon',
    'videos.soonText': 'Videos from the shows are on the way.',
    'videos.channel': 'Videos on YouTube',
    'videos.watch': 'Watch: {title}',
    'videos.close': 'Close video',
    'carousel.prev': 'Previous',
    'carousel.next': 'Next',

    'music.title': 'Get to know my music',
    'music.lead': 'Four original songs of mine. Tap a song to open it on Spotify.',
    'music.library': 'Library',
    'music.count': '{n} songs',
    'music.open': 'Listen on Spotify',
    'music.aria': '{title}, listen on Spotify',
    'music.listenOn': 'All songs are also on',

    'about.title': 'About me',
    'about.title2': 'A little about me',
    'about.p1': "I'm Lital, a singer songwriter.",
    'about.p2': 'For as long as I can remember, I loved to sing. I was a quiet, shy girl, and music was the place where I felt understood.',
    'about.p3': 'It took me time to believe it could become my profession. Today music is how I connect with people.',
    'about.p4': 'At every show I want to create a moment of connection, where everyone can feel whatever their moment brings.',
    'about.q': 'Sometimes the thing you love most is also the thing you were meant to do.',

    'reviews.title': 'Kind words',

    'contact.title': 'Book a show',
    'contact.wa': 'Book a show on WhatsApp',
    'contact.call': 'Call',
    'contact.email': 'Email',
    'contact.follow': 'Follow me',

    'footer.top': 'Back to top',
    'footer.rights': 'All rights reserved',
    'opens.new': '(opens in a new tab)',

    'hint.cover': 'Content needed: song cover',
    'hint.video': 'Content needed: performance video',
    'hint.about': 'Content needed: personal photo'
  }
};
