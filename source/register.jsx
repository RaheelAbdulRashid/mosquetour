import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Icon } from './icons.jsx';
import { MAP_URL } from './content.js';
import { Brand, LangPicker } from './shared.jsx';

/* ============================================================
   Options — value stays English (stored in DB), label localised
   ============================================================ */
const AGE_GROUPS = [
  ['Under 18','أقل من 18'],['18 – 25','18 – 25'],['26 – 40','26 – 40'],
  ['41 – 60','41 – 60'],['60+','أكثر من 60'],
];
const SLOTS = ['9:00 AM','10:30 AM','12:00 PM','1:30 PM','3:00 PM','4:30 PM','6:00 PM','7:30 PM'];

/* ============================================================
   Bilingual copy — English + Kuwaiti-dialect Arabic
   ============================================================ */
const TR = {
  en: {
    dir: 'ltr',
    back: '← Back to site',
    title1: 'Register for Your', title2: 'Mosque Tour',
    introP: 'We look forward to welcoming you. Please fill in the details below and we will contact you to confirm your booking.',
    f1h: 'Easy Booking', f1p: 'Select your preferred date and time.',
    f2h: "We'll Confirm", f2p: 'Our team will call you to confirm your tour.',
    f3h: 'Warm Welcome', f3p: 'Enjoy an informative and memorable visit.',
    s1: 'Your Details',
    fullName: 'Full Name', fullNamePh: 'Enter your full name',
    email: 'Email Address', emailPh: 'Enter your email address',
    phone: 'Phone Number', phonePh: 'Your number',
    nationality: 'Nationality', nationalityPh: 'Select your nationality',
    s2: 'Tour Information',
    bookingFor: 'Booking For',
    myself: 'Myself', someoneElse: 'Someone Else', onBehalf: 'On Behalf of an Organization',
    orgName: 'Organisation Name', orgNamePh: 'School, company, or organisation',
    visitorType: 'Visitor Type', individual: 'Individual', group: 'Group',
    ageGroup: 'Age Group', ageGroupPh: 'Select age range',
    gender: 'Gender', genderPh: 'Select gender', male: 'Male', female: 'Female',
    maleCount: 'Number of Male Visitors', femaleCount: 'Number of Female Visitors',
    language: 'Language Preference', languagePh: 'Select your preferred language',
    s3: 'Preferred Date & Time',
    selectDate: 'Select Date', slotsLabel: 'Available Time Slots',
    pickDateFirst: 'Select a date above to see available times.',
    loadingSlots: 'Checking availability…',
    seatsLeft: n => `${n} seat${n === 1 ? '' : 's'} left`,
    full: 'Full', notEnough: 'Not enough seats',
    s4: 'Additional Information',
    lookingFor: 'What are you looking forward to on this tour?',
    lookingForPh: "Share what you're most interested in experiencing.",
    notes: 'Additional Requests or Comments',
    notesPh: 'Let us know if you have any special requests or anything else we should know.',
    secure: 'Your information is secure and will only be used to confirm your tour booking.',
    submit: 'Submit Registration', submitting: 'Submitting…',
    summaryHead: 'Your Tour Summary',
    kTour: 'Tour', vTour: 'Masjid Badriya Tour',
    kDate: 'Date', kTime: 'Time', kType: 'Visitor type', kPeople: 'People', kLang: 'Language',
    notSelected: 'Not selected',
    peopleFmt: (m, f) => `${m} Male · ${f} Female`,
    onePerson: g => (g ? `1 · ${g}` : '1 visitor'),
    contactHead: "We'll Contact You",
    contactP: 'After you submit your request, our team will call you to confirm your booking and share any additional details.',
    successH: 'Request received.',
    successP: (name, phone) => <>Thank you, {name || 'friend'}. Our team will call you on <strong dir="ltr">{phone || 'your provided number'}</strong> to confirm your tour booking and share any additional details.</>,
    backHome: 'Back to home',
    optional: '(optional)', code: 'Country code', decrease: 'Remove one', increase: 'Add one',
    noSlots: 'No tours on this date. Please choose another day.',
    directions: 'Get directions',
    errNoSlot: 'Please choose a date and time.',
    errNeedVisitors: 'Please add at least one visitor.',
    errSlotFull: 'Sorry — that time slot just filled up. Please pick another time.',
    errGeneric: 'Something went wrong. Please try again in a moment.',
  },
  ar: {
    dir: 'rtl',
    back: 'رجوع للموقع →',
    title1: 'سجّل لجولتك', title2: 'في المسجد',
    introP: 'نتشرّف فيك ونرحّب فيك. عبّي التفاصيل تحت وبنتواصل وياك عشان نأكّد حجزك.',
    f1h: 'حجز سهل', f1p: 'اختر اليوم والوقت اللي يناسبك.',
    f2h: 'بنأكّد لك', f2p: 'فريقنا بيتصل فيك عشان يأكّد جولتك.',
    f3h: 'ترحيب حار', f3p: 'استمتع بزيارة ممتعة ومفيدة.',
    s1: 'بياناتك',
    fullName: 'الاسم الكامل', fullNamePh: 'اكتب اسمك الكامل',
    email: 'البريد الإلكتروني', emailPh: 'اكتب بريدك الإلكتروني',
    phone: 'رقم التلفون', phonePh: 'رقم تلفونك',
    nationality: 'الجنسية', nationalityPh: 'اختر جنسيتك',
    s2: 'معلومات الجولة',
    bookingFor: 'الحجز لِـ',
    myself: 'لنفسي', someoneElse: 'لشخص ثاني', onBehalf: 'نيابة عن جهة',
    orgName: 'اسم الجهة', orgNamePh: 'اسم المدرسة أو الشركة أو الجهة',
    visitorType: 'نوع الزيارة', individual: 'فردي', group: 'مجموعة',
    ageGroup: 'الفئة العمرية', ageGroupPh: 'اختر الفئة العمرية',
    gender: 'الجنس', genderPh: 'اختر الجنس', male: 'ذكر', female: 'أنثى',
    maleCount: 'عدد الزوار الذكور', femaleCount: 'عدد الزوار الإناث',
    language: 'اللغة المفضلة', languagePh: 'اختر لغتك المفضلة',
    s3: 'التاريخ والوقت المفضّل',
    selectDate: 'اختر التاريخ', slotsLabel: 'الأوقات المتاحة',
    pickDateFirst: 'اختر التاريخ فوق عشان تشوف الأوقات المتاحة.',
    loadingSlots: 'نتحقق من التوفّر…',
    seatsLeft: n => `باقي ${n} مقعد`,
    full: 'مكتمل', notEnough: 'المقاعد ما تكفي',
    s4: 'معلومات إضافية',
    lookingFor: 'شنو اللي تتطلّع له في هالجولة؟',
    lookingForPh: 'قول لنا شنو أكثر شي يهمك تشوفه.',
    notes: 'طلبات أو ملاحظات إضافية',
    notesPh: 'خبّرنا إذا عندك أي طلب خاص أو أي شي لازم نعرفه.',
    secure: 'معلوماتك محفوظة وبتُستخدم بس عشان نأكّد حجز جولتك.',
    submit: 'أرسل التسجيل', submitting: 'جاري الإرسال…',
    summaryHead: 'ملخص جولتك',
    kTour: 'الجولة', vTour: 'جولة مسجد بدرية',
    kDate: 'التاريخ', kTime: 'الوقت', kType: 'نوع الزيارة', kPeople: 'عدد الأشخاص', kLang: 'اللغة',
    notSelected: 'ما تم الاختيار',
    peopleFmt: (m, f) => `${m} ذكر · ${f} أنثى`,
    onePerson: g => (g ? `1 · ${g}` : 'زائر واحد'),
    contactHead: 'بنتواصل وياك',
    contactP: 'بعد ما ترسل طلبك، فريقنا بيتصل فيك عشان يأكّد حجزك ويعطيك أي تفاصيل إضافية.',
    successH: 'استلمنا طلبك.',
    successP: (name, phone) => <>شكراً {name || 'عزيزي'}. فريقنا بيتصل فيك على <strong dir="ltr">{phone || 'رقمك'}</strong> عشان يأكّد حجز جولتك ويعطيك أي تفاصيل إضافية.</>,
    backHome: 'رجوع للرئيسية',
    optional: '(اختياري)', code: 'رمز الدولة', decrease: 'إنقاص واحد', increase: 'إضافة واحد',
    noSlots: 'ما في جولات بهاليوم. اختر يوم ثاني.',
    directions: 'موقع المسجد على الخريطة',
    errNoSlot: 'اختر التاريخ والوقت من فضلك.',
    errNeedVisitors: 'أضف زائر واحد على الأقل.',
    errSlotFull: 'عذراً — هالوقت انحجز بالكامل. اختر وقت ثاني.',
    errGeneric: 'صار خطأ بسيط. حاول مرة ثانية بعد لحظات.',
  },
  hi: {
    dir: 'ltr',
    back: '← वेबसाइट पर वापस',
    title1: 'मस्जिद का टूर',
    title2: 'बुक करें',
    introP: 'हमें आपका स्वागत करने का इंतज़ार है। नीचे जानकारी भरें। हम पुष्टि के लिए आपसे संपर्क करेंगे।',
    f1h: 'आसान बुकिंग',
    f1p: 'अपनी पसंद की तारीख़ और समय चुनें।',
    f2h: 'हम पुष्टि करेंगे',
    f2p: 'हमारी टीम आपको कॉल करेगी।',
    f3h: 'गर्मजोशी से स्वागत',
    f3p: 'एक यादगार यात्रा का आनंद लें।',
    fullNamePh: 'अपना पूरा नाम लिखें',
    emailPh: 'अपना ईमेल लिखें',
    phonePh: 'आपका नंबर',
    orgNamePh: 'स्कूल, कंपनी या संस्था',
    lookingForPh: 'बताएँ कि आपको सबसे ज़्यादा किसमें रुचि है।',
    notesPh: 'कोई ख़ास अनुरोध हो तो बताएँ।',
    vTour: 'मस्जिद बदरिया टूर',
    kTour: 'टूर',
    contactHead: 'हम आपसे संपर्क करेंगे',
    contactP: 'अनुरोध भेजने के बाद हमारी टीम बुकिंग की पुष्टि के लिए आपको कॉल करेगी।',
    s1: 'आपकी जानकारी',
    fullName: 'पूरा नाम',
    email: 'ईमेल',
    phone: 'फ़ोन नंबर',
    nationality: 'राष्ट्रीयता',
    nationalityPh: 'चुनें',
    s2: 'आपकी यात्रा',
    bookingFor: 'यह बुकिंग किसके लिए है?',
    myself: 'मेरे लिए',
    someoneElse: 'किसी और के लिए',
    onBehalf: 'किसी संस्था के लिए',
    orgName: 'संस्था का नाम',
    visitorType: 'यात्रा का प्रकार',
    individual: 'व्यक्तिगत',
    group: 'समूह',
    ageGroup: 'आयु वर्ग',
    ageGroupPh: 'चुनें',
    gender: 'लिंग',
    genderPh: 'चुनें',
    male: 'पुरुष',
    female: 'महिला',
    maleCount: 'पुरुषों और लड़कों की संख्या',
    femaleCount: 'महिलाओं और लड़कियों की संख्या',
    language: 'टूर की भाषा',
    languagePh: 'चुनें',
    s3: 'तारीख़ और समय',
    selectDate: 'तारीख़',
    slotsLabel: 'उपलब्ध समय',
    pickDateFirst: 'समय देखने के लिए तारीख़ चुनें।',
    loadingSlots: 'समय देखा जा रहा है…',
    full: 'भर गया',
    notEnough: 'पर्याप्त जगह नहीं',
    s4: 'और कुछ?',
    lookingFor: 'आप सबसे ज़्यादा क्या देखना चाहेंगे?',
    notes: 'अनुरोध या टिप्पणी',
    secure: 'हम आपकी जानकारी केवल बुकिंग की पुष्टि के लिए इस्तेमाल करते हैं।',
    submit: 'बुकिंग का अनुरोध भेजें',
    submitting: 'भेजा जा रहा है…',
    summaryHead: 'आपका टूर',
    kDate: 'तारीख़',
    kTime: 'समय',
    kType: 'यात्रा का प्रकार',
    kPeople: 'आगंतुक',
    kLang: 'टूर की भाषा',
    notSelected: 'चुना नहीं गया',
    successH: 'अनुरोध मिल गया',
    backHome: 'होम पेज पर वापस',
    optional: '(वैकल्पिक)',
    code: 'देश का कोड',
    decrease: 'एक घटाएँ',
    increase: 'एक जोड़ें',
    noSlots: 'इस तारीख़ को कोई टूर नहीं है। कृपया दूसरा दिन चुनें।',
    directions: 'रास्ता देखें',
    errNoSlot: 'कृपया तारीख़ और समय चुनें।',
    errNeedVisitors: 'कृपया कम से कम एक व्यक्ति जोड़ें।',
    errSlotFull: 'यह समय अब भर गया है। कृपया दूसरा समय चुनें।',
    errGeneric: 'कुछ गड़बड़ हो गई। कृपया थोड़ी देर बाद फिर कोशिश करें।',
    seatsLeft: n => 'बची जगहें: {n}'.replace('{n}', n),
    peopleFmt: (m, f) => `${m} पुरुष · ${f} महिला`,
    onePerson: g => (g ? `1 · ${g}` : '1'),
    successP: (name, phone) => <>धन्यवाद, {name}। हमारी टीम टूर की पुष्टि के लिए <strong dir="ltr">{phone}</strong> पर कॉल करेगी।</>,
  },
  ur: {
    dir: 'rtl',
    back: 'ویب سائٹ پر واپس →',
    title1: 'مسجد کا دورہ',
    title2: 'بک کریں',
    introP: 'ہمیں آپ کے استقبال کا انتظار ہے۔ نیچے معلومات لکھیں۔ ہم تصدیق کے لیے آپ سے رابطہ کریں گے۔',
    f1h: 'آسان بکنگ',
    f1p: 'اپنی پسند کی تاریخ اور وقت چنیں۔',
    f2h: 'ہم تصدیق کریں گے',
    f2p: 'ہماری ٹیم آپ کو کال کرے گی۔',
    f3h: 'پُرخلوص استقبال',
    f3p: 'ایک یادگار دورے کا لطف اٹھائیں۔',
    fullNamePh: 'اپنا پورا نام لکھیں',
    emailPh: 'اپنا ای میل لکھیں',
    phonePh: 'آپ کا نمبر',
    orgNamePh: 'اسکول، کمپنی یا ادارہ',
    lookingForPh: 'بتائیں کہ آپ کو سب سے زیادہ کس چیز میں دلچسپی ہے۔',
    notesPh: 'کوئی خاص درخواست ہو تو بتائیں۔',
    vTour: 'مسجد بدریہ کا دورہ',
    kTour: 'دورہ',
    contactHead: 'ہم آپ سے رابطہ کریں گے',
    contactP: 'درخواست بھیجنے کے بعد ہماری ٹیم بکنگ کی تصدیق کے لیے آپ کو کال کرے گی۔',
    s1: 'آپ کی معلومات',
    fullName: 'پورا نام',
    email: 'ای میل',
    phone: 'فون نمبر',
    nationality: 'قومیت',
    nationalityPh: 'چنیں',
    s2: 'آپ کا دورہ',
    bookingFor: 'یہ بکنگ کس کے لیے ہے؟',
    myself: 'اپنے لیے',
    someoneElse: 'کسی اور کے لیے',
    onBehalf: 'کسی ادارے کے لیے',
    orgName: 'ادارے کا نام',
    visitorType: 'دورے کی قسم',
    individual: 'انفرادی',
    group: 'گروپ',
    ageGroup: 'عمر کا گروپ',
    ageGroupPh: 'چنیں',
    gender: 'جنس',
    genderPh: 'چنیں',
    male: 'مرد',
    female: 'خاتون',
    maleCount: 'مردوں اور لڑکوں کی تعداد',
    femaleCount: 'خواتین اور لڑکیوں کی تعداد',
    language: 'دورے کی زبان',
    languagePh: 'چنیں',
    s3: 'تاریخ اور وقت',
    selectDate: 'تاریخ',
    slotsLabel: 'دستیاب اوقات',
    pickDateFirst: 'اوقات دیکھنے کے لیے تاریخ چنیں۔',
    loadingSlots: 'اوقات دیکھے جا رہے ہیں…',
    full: 'بھر گیا',
    notEnough: 'کافی جگہیں نہیں',
    s4: 'کچھ اور؟',
    lookingFor: 'آپ سب سے زیادہ کیا دیکھنا چاہیں گے؟',
    notes: 'درخواست یا تبصرہ',
    secure: 'ہم آپ کی معلومات صرف بکنگ کی تصدیق کے لیے استعمال کرتے ہیں۔',
    submit: 'بکنگ کی درخواست بھیجیں',
    submitting: 'بھیجا جا رہا ہے…',
    summaryHead: 'آپ کا دورہ',
    kDate: 'تاریخ',
    kTime: 'وقت',
    kType: 'دورے کی قسم',
    kPeople: 'مہمان',
    kLang: 'دورے کی زبان',
    notSelected: 'منتخب نہیں',
    successH: 'درخواست موصول ہو گئی',
    backHome: 'ہوم پیج پر واپس',
    optional: '(اختیاری)',
    code: 'ملک کا کوڈ',
    decrease: 'ایک کم کریں',
    increase: 'ایک شامل کریں',
    noSlots: 'اس تاریخ کو کوئی دورہ نہیں۔ براہِ کرم کوئی اور دن چنیں۔',
    directions: 'راستہ دیکھیں',
    errNoSlot: 'براہِ کرم تاریخ اور وقت چنیں۔',
    errNeedVisitors: 'براہِ کرم کم از کم ایک فرد شامل کریں۔',
    errSlotFull: 'یہ وقت اب بھر چکا ہے۔ براہِ کرم کوئی اور وقت چنیں۔',
    errGeneric: 'کچھ غلط ہو گیا۔ براہِ کرم تھوڑی دیر بعد دوبارہ کوشش کریں۔',
    seatsLeft: n => 'باقی جگہیں: {n}'.replace('{n}', n),
    peopleFmt: (m, f) => `${m} مرد · ${f} خاتون`,
    onePerson: g => (g ? `1 · ${g}` : '1'),
    successP: (name, phone) => <>شکریہ، {name}۔ ہماری ٹیم دورے کی تصدیق کے لیے <strong dir="ltr">{phone}</strong> پر کال کرے گی۔</>,
  },
  tl: {
    dir: 'ltr',
    back: '← Bumalik sa site',
    title1: 'Magparehistro para sa',
    title2: 'Mosque Tour',
    introP: 'Inaabangan namin ang iyong pagbisita. Sagutan ang mga detalye sa ibaba at tatawagan ka namin para kumpirmahin.',
    f1h: 'Madaling Pag-book',
    f1p: 'Pumili ng petsa at oras.',
    f2h: 'Kukumpirmahin Namin',
    f2p: 'Tatawagan ka ng aming team.',
    f3h: 'Mainit na Pagtanggap',
    f3p: 'Mag-enjoy sa isang di malilimutang pagbisita.',
    fullNamePh: 'Ilagay ang buong pangalan',
    emailPh: 'Ilagay ang iyong email',
    phonePh: 'Iyong numero',
    orgNamePh: 'Paaralan, kumpanya o organisasyon',
    lookingForPh: 'Sabihin kung ano ang pinakainteresado kang makita.',
    notesPh: 'Sabihin kung may espesyal kang hiling.',
    vTour: 'Masjid Badriya Tour',
    kTour: 'Tour',
    contactHead: 'Tatawagan Ka Namin',
    contactP: 'Pagkatapos mong ipadala ang request, tatawagan ka ng aming team para kumpirmahin ang booking.',
    s1: 'Iyong detalye',
    fullName: 'Buong pangalan',
    email: 'Email',
    phone: 'Numero ng telepono',
    nationality: 'Nasyonalidad',
    nationalityPh: 'Pumili',
    s2: 'Iyong pagbisita',
    bookingFor: 'Para kanino ang booking?',
    myself: 'Para sa akin',
    someoneElse: 'Para sa iba',
    onBehalf: 'Para sa isang organisasyon',
    orgName: 'Pangalan ng organisasyon',
    visitorType: 'Uri ng pagbisita',
    individual: 'Indibidwal',
    group: 'Grupo',
    ageGroup: 'Edad',
    ageGroupPh: 'Pumili',
    gender: 'Kasarian',
    genderPh: 'Pumili',
    male: 'Lalaki',
    female: 'Babae',
    maleCount: 'Bilang ng mga lalaki',
    femaleCount: 'Bilang ng mga babae',
    language: 'Wika ng tour',
    languagePh: 'Pumili',
    s3: 'Petsa at oras',
    selectDate: 'Petsa',
    slotsLabel: 'Mga available na oras',
    pickDateFirst: 'Pumili ng petsa para makita ang mga oras.',
    loadingSlots: 'Tinitingnan ang mga oras…',
    full: 'Puno na',
    notEnough: 'Kulang ang puwesto',
    s4: 'May iba pa ba?',
    lookingFor: 'Ano ang pinakagusto mong makita?',
    notes: 'Mga hiling o komento',
    secure: 'Ginagamit lang namin ang iyong detalye para kumpirmahin ang booking.',
    submit: 'Ipadala ang booking request',
    submitting: 'Ipinapadala…',
    summaryHead: 'Iyong tour',
    kDate: 'Petsa',
    kTime: 'Oras',
    kType: 'Uri ng pagbisita',
    kPeople: 'Mga bisita',
    kLang: 'Wika ng tour',
    notSelected: 'Wala pang napili',
    successH: 'Natanggap ang request',
    backHome: 'Bumalik sa home',
    optional: '(opsyonal)',
    code: 'Country code',
    decrease: 'Bawasan ng isa',
    increase: 'Magdagdag ng isa',
    noSlots: 'Walang tour sa petsang ito. Pumili ng ibang araw.',
    directions: 'Tingnan ang direksyon',
    errNoSlot: 'Pumili ng petsa at oras.',
    errNeedVisitors: 'Magdagdag ng kahit isang bisita.',
    errSlotFull: 'Puno na ang oras na iyon. Pumili ng ibang oras.',
    errGeneric: 'May naging problema. Subukan ulit maya-maya.',
    seatsLeft: n => 'Natitirang puwesto: {n}'.replace('{n}', n),
    peopleFmt: (m, f) => `${m} Lalaki · ${f} Babae`,
    onePerson: g => (g ? `1 · ${g}` : '1'),
    successP: (name, phone) => <>Salamat, {name}. Tatawagan ka ng aming team sa <strong dir="ltr">{phone}</strong> para kumpirmahin ang tour.</>,
  },
};

/* ---------- Reusable inputs ---------- */
function Field({ id, label, note, children }) {
  return (
    <div className="reg-field">
      <label htmlFor={id}>{label}{note && <small> {note}</small>}</label>
      {children}
    </div>
  );
}
function Radio({ name, value, current, onChange, children }) {
  return (
    <label className="reg-radio">
      <input type="radio" name={name} value={value} checked={current === value} onChange={() => onChange(value)} />
      <span className="reg-radio-dot"></span>
      <span>{children}</span>
    </label>
  );
}
function Counter({ id, value, onChange, t, min = 0, max = 99 }) {
  const put = v => onChange(Math.max(min, Math.min(max, v)));
  return (
    <div className="reg-counter">
      <input id={id} type="number" inputMode="numeric" min={min} max={max} value={value}
             onChange={e => { const v = parseInt(e.target.value || '0', 10); if (!isNaN(v)) put(v); }}/>
      <button type="button" className="reg-counter-btn" onClick={() => put(value - 1)} aria-label={t.decrease} aria-controls={id}><Icon.Minus/></button>
      <button type="button" className="reg-counter-btn" onClick={() => put(value + 1)} aria-label={t.increase} aria-controls={id}><Icon.Plus/></button>
    </div>
  );
}

/* ---------- Page ---------- */
export default function RegisterPage({ t: page }) {
  const lang = page.code;
  const [today, setToday] = useState('');
  const [reload, setReload] = useState(0);
  const errRef = useRef(null);
  const doneRef = useRef(null);
  const t = TR[lang];

  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [slots, setSlots] = useState(null);      // null = not loaded, [] = loaded
  const [slotsLoading, setSlotsLoading] = useState(false);

  const [data, setData] = useState({
    fullName: '', email: '', phone: '', countryCode: '+965',
    nationality: '',
    bookingFor: 'Myself',
    visitorType: 'Individual',
    orgName: '',
    ageGroup: '',
    gender: '',
    male: 0, female: 0,
    language: '',
    date: '',
    time: '',
    lookingFor: '',
    notes: '',
  });
  const set = (k, v) => setData(d => ({ ...d, [k]: v }));

  /* Visitor Type (Individual/Group) only applies to an organization.
     For "Myself" / "Someone Else" it is always an individual. */
  const setBookingFor = (v) => setData(d => ({
    ...d,
    bookingFor: v,
    visitorType: v === 'On Behalf of an Organization' ? d.visitorType : 'Individual',
  }));

  /* Male/Female counters only for organisation + group. Otherwise a single gender. */
  const isOrgGroup = data.bookingFor === 'On Behalf of an Organization' && data.visitorType === 'Group';
  const isOrg = data.bookingFor === 'On Behalf of an Organization';
  const neededSeats = isOrgGroup ? (data.male + data.female) || 1 : 1;

  /* First visit: read the saved language, the ?lang= and ?for=group links, and today's local date. */
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    /* Old links such as Register.html?lang=ar move to that language's own page. */
    const l = page.langs.find(x => x.code === q.get('lang'));
    if (l && l.code !== lang) { location.replace(l.register + (q.get('for') === 'group' ? '?for=group' : '')); return; }
    if (q.get('for') === 'group') setData(d => ({ ...d, bookingFor: 'On Behalf of an Organization', visitorType: 'Group' }));
    const d = new Date();
    setToday(new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);
  useEffect(() => { if (formError && errRef.current) errRef.current.focus(); }, [formError]);
  useEffect(() => { if (done && doneRef.current) doneRef.current.focus({ preventScroll: true }); }, [done]);

  /* Fetch seat availability whenever the date changes */
  useEffect(() => {
    if (!data.date) { setSlots(null); return; }
    let cancelled = false;
    setSlotsLoading(true);
    fetch(`${page.base}api/availability.php?date=${encodeURIComponent(data.date)}`)
      .then(r => r.ok ? r.json() : Promise.reject(r))
      .then(json => { if (!cancelled) setSlots(json.slots || []); })
      .catch(() => { if (!cancelled) setSlots(SLOTS.map(s => ({ time: s, remaining: null }))); })
      .finally(() => { if (!cancelled) setSlotsLoading(false); });
    return () => { cancelled = true; };
  }, [data.date, reload]);

  /* If the chosen slot no longer fits the party size, drop it */
  useEffect(() => {
    if (!data.time || !slots) return;
    const s = slots.find(x => x.time === data.time);
    if (!s || (s.remaining != null && s.remaining < neededSeats)) set('time', '');
  }, [slots, neededSeats]); // eslint-disable-line

  const summary = useMemo(() => ({
    date: data.date || t.notSelected,
    time: data.time || t.notSelected,
    visitorType: data.visitorType === 'Group' ? t.group : t.individual,
    people: isOrgGroup ? t.peopleFmt(data.male, data.female)
                       : t.onePerson(data.gender === 'Male' ? t.male : data.gender === 'Female' ? t.female : ''),
    language: (page.tourLangs.find(l => l[0] === data.language) || [])[1] || t.notSelected,
  }), [data, t, isOrgGroup, lang]);

  const submit = useCallback(async (e) => {
    e.preventDefault();
    setFormError('');
    if (!data.time) { setFormError(t.errNoSlot); return; }
    if (isOrgGroup && (data.male + data.female) < 1) { setFormError(t.errNeedVisitors); return; }

    setSubmitting(true);
    try {
      const res = await fetch(`${page.base}api/register.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setDone(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (json.error === 'slot_full') {
        setFormError(t.errSlotFull);
        set('time', '');
        setReload(n => n + 1);
      } else if (json.error === 'need_visitors') {
        setFormError(t.errNeedVisitors);
      } else {
        setFormError(t.errGeneric);
      }
    } catch {
      setFormError(t.errGeneric);
    } finally {
      setSubmitting(false);
    }
  }, [data, isOrgGroup, t]);

  if (done) {
    return (
      <main className="reg-page" dir={t.dir}>
        <div className="reg-success">
          <div className="success-check"><Icon.Check/></div>
          <h1 ref={doneRef} tabIndex={-1}>{t.successH}</h1>
          <p>{t.successP(data.fullName, data.phone)}</p>
          <p className="reg-success-when"><strong>{data.date} · <span dir="ltr">{data.time}</span></strong><br/>
            <a className="text-link" href={MAP_URL} target="_blank" rel="noopener">{t.directions}</a></p>
          <a href="./" className="btn-submit">{t.backHome} <Icon.Arrow/></a>
        </div>
      </main>
    );
  }

  return (
    <div className="reg-page" dir={t.dir}>
      <a className="skip-link" href="#form">{page.skip}</a>
      <header className="reg-header">
        <div className="nav-bar">
          <a href="./" className="brand">
            <Brand t={page}/>
          </a>
          <div className="header-actions">
            <a href="./" className="reg-back">{t.back}</a>
            <LangPicker t={page} page="register"/>
          </div>
        </div>
      </header>
      <main>

      {/* Top intro */}
      <section className="reg-intro">
        <div className="reg-intro-grid">
          <div className="reg-intro-left">
            <h1>{t.title1}<span>{t.title2}</span></h1>
            <p className="intro-p">{t.introP}</p>

            <div className="reg-features">
              <div className="reg-feature">
                <div className="reg-feature-icon"><Icon.Calendar/></div>
                <h2>{t.f1h}</h2><p>{t.f1p}</p>
              </div>
              <div className="reg-feature">
                <div className="reg-feature-icon"><Icon.Headset/></div>
                <h2>{t.f2h}</h2><p>{t.f2p}</p>
              </div>
              <div className="reg-feature">
                <div className="reg-feature-icon"><Icon.GroupSmall/></div>
                <h2>{t.f3h}</h2><p>{t.f3p}</p>
              </div>
            </div>
          </div>

          <div className="reg-intro-right">
            <img src={`${page.base}assets/register-page-1400.webp`} sizes="(max-width: 1100px) 100vw, 48vw" fetchpriority="high"
              srcSet={`${page.base}assets/register-page-700.webp 700w, ${page.base}assets/register-page-1400.webp 1400w`} alt=""/>
          </div>
        </div>
      </section>

      {/* Form body */}
      <form id="form" className="reg-body" onSubmit={submit}>
        <div>
          {/* Section 1 — Your Details */}
          <div className="reg-card">
            <div className="reg-section-head">
              <div className="reg-section-num">1</div>
              <h2>{t.s1}</h2>
            </div>
            <div className="reg-grid-2">
              <Field id="f-name" label={t.fullName}>
                <input id="f-name" name="name" autoComplete="name" className="reg-input" placeholder={t.fullNamePh}
                       value={data.fullName} onChange={e => set('fullName', e.target.value)} required/>
              </Field>
              <Field id="f-email" label={t.email}>
                <input id="f-email" name="email" autoComplete="email" dir={data.email ? "ltr" : undefined} className="reg-input" type="email" placeholder={t.emailPh}
                       value={data.email} onChange={e => set('email', e.target.value)} required/>
              </Field>
            </div>
            <div className="reg-grid-2">
              <Field id="f-phone" label={t.phone}>
                <div className="reg-phone" dir="ltr">
                  <select className="reg-select reg-cc" aria-label={t.code} autoComplete="tel-country-code" value={data.countryCode}
                          onChange={e => set('countryCode', e.target.value)}>
                    {page.codes.map(([c, n]) => <option key={c} value={c}>{c} {n}</option>)}
                  </select>
                  <input id="f-phone" name="tel" type="tel" inputMode="tel" autoComplete="tel-national" pattern="[0-9 \-]{6,16}" className="reg-input" placeholder={t.phonePh}
                         value={data.phone} onChange={e => set('phone', e.target.value)} required/>
                </div>
              </Field>
              <Field id="f-nat" label={t.nationality} note={t.optional}>
                <select id="f-nat" className="reg-select"
                        value={data.nationality} onChange={e => set('nationality', e.target.value)}>
                  <option value="">{t.nationalityPh}</option>
                  {page.nationalities.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
                </select>
              </Field>
            </div>
          </div>

          {/* Section 2 — Tour Information */}
          <div className="reg-card">
            <div className="reg-section-head">
              <div className="reg-section-num">2</div>
              <h2>{t.s2}</h2>
            </div>

            <fieldset className="reg-fieldset">
              <legend>{t.bookingFor}</legend>
              <div className="reg-radios">
                <Radio name="bookingFor" value="Myself"       current={data.bookingFor} onChange={setBookingFor}>{t.myself}</Radio>
                <Radio name="bookingFor" value="Someone Else" current={data.bookingFor} onChange={setBookingFor}>{t.someoneElse}</Radio>
                <Radio name="bookingFor" value="On Behalf of an Organization" current={data.bookingFor} onChange={setBookingFor}>{t.onBehalf}</Radio>
              </div>
            </fieldset>

            {isOrg && (
              <div style={{marginBottom: 18}}>
                <Field id="f-org" label={t.orgName} note={t.optional}>
                  <input id="f-org" autoComplete="organization" className="reg-input" placeholder={t.orgNamePh}
                         value={data.orgName} onChange={e => set('orgName', e.target.value)}/>
                </Field>
              </div>
            )}

            {/* Visitor Type only shown for an organization (Myself/Someone Else = individual) */}
            {isOrg && (
              <fieldset className="reg-fieldset">
                <legend>{t.visitorType}</legend>
                <div className="reg-radios">
                  <Radio name="visitorType" value="Individual" current={data.visitorType} onChange={v => set('visitorType', v)}>{t.individual}</Radio>
                  <Radio name="visitorType" value="Group"      current={data.visitorType} onChange={v => set('visitorType', v)}>{t.group}</Radio>
                </div>
              </fieldset>
            )}

            <Field id="f-age" label={t.ageGroup} note={t.optional}>
              <select id="f-age" className="reg-select" value={data.ageGroup} onChange={e => set('ageGroup', e.target.value)}>
                <option value="">{t.ageGroupPh}</option>
                {AGE_GROUPS.map(([v, ar]) => <option key={v} value={v}>{lang === 'ar' ? ar : v === 'Under 18' ? page.under18 : v}</option>)}
              </select>
            </Field>

            {/* Conditional: male/female counters (org + group) OR single gender */}
            {isOrgGroup ? (
              <div className="reg-grid-2" style={{marginTop: 20}}>
                <Field id="f-male" label={t.maleCount}>
                  <Counter id="f-male" t={t} value={data.male} onChange={v => set('male', v)}/>
                </Field>
                <Field id="f-female" label={t.femaleCount}>
                  <Counter id="f-female" t={t} value={data.female} onChange={v => set('female', v)}/>
                </Field>
              </div>
            ) : (
              <div style={{marginTop: 20}}>
                <Field id="f-gender" label={t.gender} note={t.optional}>
                  <select id="f-gender" className="reg-select" value={data.gender} onChange={e => set('gender', e.target.value)}>
                    <option value="">{t.genderPh}</option>
                    <option value="Male">{t.male}</option>
                    <option value="Female">{t.female}</option>
                  </select>
                </Field>
              </div>
            )}

            <div style={{marginTop: 20}}>
              <Field id="f-lang" label={t.language} note={t.optional}>
                <select id="f-lang" className="reg-select" value={data.language} onChange={e => set('language', e.target.value)}>
                  <option value="">{t.languagePh}</option>
                  {page.tourLangs.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
                </select>
              </Field>
            </div>
          </div>

          {/* Section 3 — Date & Time */}
          <div className="reg-card">
            <div className="reg-section-head">
              <div className="reg-section-num">3</div>
              <h2>{t.s3}</h2>
            </div>
            <Field id="f-date" label={t.selectDate}>
              <div className="reg-date-wrap">
                <span className="cal-icon"><Icon.Calendar/></span>
                <input id="f-date" className="reg-input reg-date" type="date" required min={today || undefined}
                       value={data.date} onChange={e => set('date', e.target.value)}/>
              </div>
            </Field>
            <span className="reg-slots-label" id="slots-l">{t.slotsLabel}</span>

            {!data.date && <div className="reg-slots-hint">{t.pickDateFirst}</div>}
            {data.date && !slotsLoading && slots && !slots.length && <div className="reg-slots-hint" role="status">{t.noSlots}</div>}
            {data.date && slotsLoading && <div className="reg-slots-hint" role="status">{t.loadingSlots}</div>}
            {data.date && !slotsLoading && slots && slots.length > 0 && (
              <div className="reg-slots" role="group" aria-labelledby="slots-l">
                {slots.map(s => {
                  const rem = s.remaining;
                  const disabled = rem != null && rem < neededSeats;
                  const low = rem != null && rem > 0 && rem <= 5;
                  return (
                    <button type="button" key={s.time} aria-pressed={data.time === s.time}
                            disabled={disabled}
                            className={`reg-slot ${data.time === s.time ? 'active' : ''} ${disabled ? 'full' : ''}`}
                            onClick={() => set('time', s.time)}>
                      <span className="reg-slot-time" dir="ltr">{s.time}</span>
                      {rem != null && (
                        <span className={`reg-slot-seats ${low ? 'low' : ''} ${rem <= 0 ? 'none' : ''}`}>
                          {rem <= 0 ? t.full : rem < neededSeats ? t.notEnough : t.seatsLeft(rem)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section 4 — Additional Info */}
          <div className="reg-card">
            <div className="reg-section-head">
              <div className="reg-section-num">4</div>
              <h2>{t.s4}</h2>
            </div>
            <Field id="f-look" label={t.lookingFor} note={t.optional}>
              <textarea id="f-look" className="reg-textarea" rows="3" placeholder={t.lookingForPh}
                        value={data.lookingFor} onChange={e => set('lookingFor', e.target.value)}/>
            </Field>
            <div style={{marginTop: 18}}>
              <Field id="f-notes" label={t.notes} note={t.optional}>
                <textarea id="f-notes" className="reg-textarea" rows="3" placeholder={t.notesPh}
                          value={data.notes} onChange={e => set('notes', e.target.value)}/>
              </Field>
            </div>
          </div>

          {/* Submit bar */}
          <div className="reg-submit-bar">
            <div className="reg-secure">
              <div className="reg-secure-icon"><Icon.Shield/></div>
              <div className="reg-secure-text">{t.secure}</div>
            </div>
            <div className="reg-submit-actions">
              {formError && <div className="reg-form-error" role="alert" ref={errRef} tabIndex={-1}>{formError}</div>}
              <button className="btn-submit" type="submit" disabled={submitting}>
                {submitting ? t.submitting : <>{t.submit} <Icon.Arrow/></>}
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="reg-sidebar" aria-label={t.summaryHead}>
          <div className="reg-summary">
            <div className="reg-summary-head">
              <Icon.MosqueSmall/>
              <h2>{t.summaryHead}</h2>
            </div>
            <div className="reg-summary-row"><div className="k">{t.kTour}</div><div className="v">{t.vTour}</div></div>
            <div className="reg-summary-row"><div className="k">{t.kDate}</div><div className="v">{summary.date}</div></div>
            <div className="reg-summary-row"><div className="k">{t.kTime}</div><div className="v"><bdi>{summary.time}</bdi></div></div>
            <div className="reg-summary-row"><div className="k">{t.kType}</div><div className="v">{summary.visitorType}</div></div>
            <div className="reg-summary-row"><div className="k">{t.kPeople}</div><div className="v">{summary.people}</div></div>
            <div className="reg-summary-row"><div className="k">{t.kLang}</div><div className="v">{summary.language}</div></div>
          </div>

          <div className="reg-contact">
            <div className="reg-contact-icon"><Icon.Phone/></div>
            <h2>{t.contactHead}</h2>
            <p>{t.contactP}</p>
          </div>
        </aside>
      </form>
      </main>
    </div>
  );
}
