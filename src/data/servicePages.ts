import {ApplianceKey, Language} from './content';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageDetail {
  key: ApplianceKey;
  slug: string;
  metaTitle: Record<Language, string>;
  metaDescription: Record<Language, string>;
  heroHeadline: Record<Language, string>;
  heroSubheadline: Record<Language, string>;
  overviewParagraphs: Record<Language, string[]>;
  inspectionChecklist: Record<Language, string[]>;
  serviceTypes: Record<Language, string[]>;
  seoKeywordsList: string[];
  faqs: Record<Language, ServiceFaq[]>;
}

export const SERVICE_PAGE_SLUGS: Record<ApplianceKey, string> = {
  ac: 'ac-repair-patna',
  refrigerator: 'fridge-repair-patna',
  'washing-machine': 'washing-machine-repair-patna',
  'led-tv': 'led-tv-repair-patna',
  geyser: 'geyser-repair-patna',
  microwave: 'microwave-repair-patna',
};

export const SLUG_TO_APPLIANCE: Record<string, ApplianceKey> = {
  'ac-repair-patna': 'ac',
  'fridge-repair-patna': 'refrigerator',
  'washing-machine-repair-patna': 'washing-machine',
  'led-tv-repair-patna': 'led-tv',
  'geyser-repair-patna': 'geyser',
  'microwave-repair-patna': 'microwave',
};

export const SERVICE_PAGE_DETAILS: Record<ApplianceKey, ServicePageDetail> = {
  ac: {
    key: 'ac',
    slug: 'ac-repair-patna',
    metaTitle: {
      en: 'AC Repair in Patna | Split & Window AC Service – Aditya Service Centre',
      hi: 'पटना में एसी रिपेयर और सर्विस | आदित्य सर्विस सेंटर',
    },
    metaDescription: {
      en: 'Doorstep AC repair in Patna for LG, Samsung, Voltas, Daikin, Lloyd, Blue Star, Haier, Godrej, Panasonic & Whirlpool. Call 8114543446.',
      hi: 'पटना में LG, Samsung, Voltas, Daikin, Lloyd, Blue Star और अन्य ब्रांड के स्प्लिट व विंडो एसी की होम सर्विस। कॉल: 8114543446।',
    },
    heroHeadline: {
      en: 'AC Repair & Servicing in Patna',
      hi: 'पटना में एसी रिपेयर और सर्विस',
    },
    heroSubheadline: {
      en: 'Home-visit diagnostics, seasonal jet cleaning, water leakage repair, gas pressure inspection, and split or window AC servicing across Patna, Bihar.',
      hi: 'पूरे पटना और आसपास के क्षेत्रों में स्प्लिट और विंडो एसी की जांच, जेट क्लीनिंग, पानी लीकेज सुधार और गैस प्रेशर चेक सेवा।',
    },
    overviewParagraphs: {
      en: [
        'Patna summers demand steady air conditioning performance. Aditya Service Centre provides practical doorstep AC repair in Patna for apartments, independent houses, and offices across Kankarbagh, Boring Road, Bailey Road, Danapur, Rajendra Nagar, Patliputra Colony, and nearby areas.',
        'Our technicians handle split AC, inverter AC, and window AC units from major brands including Voltas, Daikin, Blue Star, Lloyd, LG, Samsung, Panasonic, Godrej, Haier, and Whirlpool. Every visit begins with a careful fault inspection so the issue is explained clearly before work starts.',
      ],
      hi: [
        'पटना की गर्मी में एसी का सही काम करना बहुत जरूरी है। आदित्य सर्विस सेंटर कंकड़बाग, बोरिंग रोड, बेली रोड, दानापुर, राजेंद्र नगर, पाटलिपुत्र कॉलोनी और आसपास के क्षेत्रों में घर पर एसी रिपेयर सेवा देता है।',
        'हमारे टेक्नीशियन Voltas, Daikin, Blue Star, Lloyd, LG, Samsung, Panasonic, Godrej, Haier और Whirlpool जैसे प्रमुख ब्रांड्स के स्प्लिट, इन्वर्टर और विंडो एसी की जांच और सर्विसिंग करते हैं।',
      ],
    },
    serviceTypes: {
      en: [
        'Split AC Repair & Diagnostics',
        'Window AC Repair & Maintenance',
        'Inverter AC Fault & Error Check',
        'Indoor & Outdoor Coil Jet Cleaning',
        'Water Leakage & Drain Pipe Clearing',
        'Gas Pressure Check & Leak Inspection',
      ],
      hi: [
        'स्प्लिट एसी रिपेयर और जांच',
        'विंडो एसी रिपेयर और मेंटेनेंस',
        'इन्वर्टर एसी फॉल्ट और एरर जांच',
        'इंडोर और आउटडोर कॉइल जेट क्लीनिंग',
        'पानी लीकेज और ड्रेन पाइप सफाई',
        'गैस प्रेशर चेक और लीकेज निरीक्षण',
      ],
    },
    inspectionChecklist: {
      en: [
        'Evaporator and condenser coil airflow check',
        'Air filter cleaning and blower balance inspection',
        'Refrigerant pressure measurement and joint leak test',
        'Capacitor, fan motor, and PCB electrical testing',
        'Indoor drain tray and outdoor pipe clearing',
        'Thermostat and remote sensor verification',
      ],
      hi: [
        'इवैपोरेटर और कंडेनसर कॉइल एयरफ्लो की जांच',
        'एयर फिल्टर सफाई और ब्लोअर संतुलन निरीक्षण',
        'गैस प्रेशर माप और पाइप जोड़ पर लीकेज चेक',
        'कैपेसिटर, फैन मोटर और पीसीबी की इलेक्ट्रिकल जांच',
        'इंडोर ड्रेन ट्रे और पाइप ब्लॉकेज की सफाई',
        'थर्मोस्टेट और रिमोट सेंसर की जांच',
      ],
    },
    seoKeywordsList: [
      'AC Repair in Patna',
      'Split AC Service Patna',
      'Voltas AC Repair Patna',
      'Daikin AC Repair Patna',
      'Blue Star AC Repair Patna',
      'Lloyd AC Repair Patna',
      'LG AC Service Patna',
      'Samsung AC Repair Patna',
    ],
    faqs: {
      en: [
        {
          question: 'Why is my split AC running but not cooling properly?',
          answer:
            'Common causes include clogged filters or condenser coils, low refrigerant gas pressure due to a leak, a weak capacitor, or outdoor fan issues. A technician can inspect the unit at your home in Patna to confirm the exact cause.',
        },
        {
          question: 'Why does water leak from the indoor AC unit?',
          answer:
            'Indoor dripping typically happens when the drain pipe is blocked with dust, the drain tray is tilted, or frost builds up over dirty cooling coils. Clearing the drain line and servicing the coil resolves most cases.',
        },
        {
          question: 'Which AC brands do you service in Patna?',
          answer:
            'We service Voltas, Daikin, Blue Star, Lloyd, LG, Samsung, Whirlpool, Panasonic, Godrej, Haier, and other common split and window AC brands used in Patna.',
        },
      ],
      hi: [
        {
          question: 'एसी चल रहा है लेकिन कूलिंग ठीक से क्यों नहीं हो रही?',
          answer:
            'इसके मुख्य कारण गंदा फिल्टर या कॉइल, गैस लीकेज से कम प्रेशर, कमजोर कैपेसिटर या आउटडोर फैन समस्या हो सकते हैं। घर पर जांच से सही कारण पता चलता है।',
        },
        {
          question: 'इंडोर एसी यूनिट से पानी क्यों टपकता है?',
          answer:
            'अक्सर ड्रेन पाइप में धूल जमने, ड्रेन ट्रे के टेढ़े होने या गंदी कॉइल पर बर्फ बनने से पानी टपकने लगता है। पाइप और कॉइल की सफाई से यह समस्या ठीक होती है।',
        },
        {
          question: 'पटना में किन एसी ब्रांड्स की सर्विस मिलती है?',
          answer:
            'हम Voltas, Daikin, Blue Star, Lloyd, LG, Samsung, Whirlpool, Panasonic, Godrej, Haier और अन्य प्रमुख स्प्लिट एवं विंडो एसी ब्रांड्स की सर्विस करते हैं।',
        },
      ],
    },
  },
  refrigerator: {
    key: 'refrigerator',
    slug: 'fridge-repair-patna',
    metaTitle: {
      en: 'Fridge Repair in Patna | Whirlpool, LG, Samsung – Aditya Service Centre',
      hi: 'पटना में फ्रिज रिपेयर | Whirlpool, LG, Samsung – आदित्य सर्विस सेंटर',
    },
    metaDescription: {
      en: 'Doorstep fridge repair in Patna including Whirlpool fridge repair Patna, LG, Samsung, Godrej, Haier, Bosch & Panasonic refrigerators. Call 8114543446.',
      hi: 'पटना में Whirlpool फ्रिज रिपेयर सहित LG, Samsung, Godrej, Haier और Bosch रेफ्रिजरेटर की घर पर मरम्मत। कॉल: 8114543446।',
    },
    heroHeadline: {
      en: 'Refrigerator / Fridge Repair in Patna',
      hi: 'पटना में रेफ्रिजरेटर / फ्रिज रिपेयर',
    },
    heroSubheadline: {
      en: 'Single-door, double-door, frost-free, and side-by-side refrigerator repair at your home across Patna and nearby localities.',
      hi: 'पटना और आसपास के क्षेत्रों में सिंगल डोर, डबल डोर, फ्रॉस्ट-फ्री और साइड-बाय-साइड फ्रिज की घर पर जांच और मरम्मत।',
    },
    overviewParagraphs: {
      en: [
        'A refrigerator failure interrupts daily kitchen routines quickly, especially in warm weather. Aditya Service Centre offers doorstep fridge repair in Patna—including specialized Whirlpool fridge repair Patna families request—as well as LG, Samsung, Godrej, Haier, Bosch, Panasonic, and Lloyd models.',
        'We inspect cooling failures, frost buildup, freezer icing, compressor start issues, fan motor faults, thermostat malfunctions, and water leakage cleanly at your residence so you never have to transport a heavy fridge.',
      ],
      hi: [
        'गर्मी के मौसम में फ्रिज खराब होने से रोज़मर्रा की दिक्कत बढ़ जाती है। आदित्य सर्विस सेंटर पटना में Whirlpool फ्रिज रिपेयर सहित LG, Samsung, Godrej, Haier, Bosch और Panasonic रेफ्रिजरेटर की घर पर मरम्मत करता है।',
        'हम कूलिंग कम होना, ज्यादा बर्फ जमना, कंप्रेसर स्टार्ट न होना, फैन मोटर खराबी, थर्मोस्टेट समस्या और पानी लीकेज की जांच सीधे आपके घर पर करते हैं।',
      ],
    },
    serviceTypes: {
      en: [
        'Single-Door Direct Cool Repair',
        'Double-Door Frost-Free Repair',
        'Side-by-Side Refrigerator Diagnostics',
        'Thermostat, Relay & Overload Inspection',
        'Defrost Heater, Timer & Sensor Check',
        'Door Gasket Alignment & Leakage Fixes',
      ],
      hi: [
        'सिंगल डोर डायरेक्ट कूल रिपेयर',
        'डबल डोर फ्रॉस्ट-फ्री रिपेयर',
        'साइड-बाय-साइड फ्रिज जांच',
        'थर्मोस्टेट, रिले और ओवरलोड निरीक्षण',
        'डीफ्रॉस्ट हीटर, टाइमर और सेंसर जांच',
        'डोर गैस्केट और पानी लीकेज सुधार',
      ],
    },
    inspectionChecklist: {
      en: [
        'Compressor starting relay and thermal overload check',
        'Evaporator fan motor and air duct circulation check',
        'Defrost bimetal, heater coil, and sensor testing',
        'Door rubber gasket seal tightness inspection',
        'Drain trough blockage and water tray check',
        'Temperature control dial and PCB inspection',
      ],
      hi: [
        'कंप्रेसर स्टार्टिंग रिले और ओवरलोड की जांच',
        'इवैपोरेटर फैन मोटर और एयर डक्ट वेंटिलेशन जांच',
        'डीफ्रॉस्ट बाईमेटल, हीटर और सेंसर परीक्षण',
        'डोर रबर गैस्केट की सीलिंग जांच',
        'ड्रेन लाइन ब्लॉकेज और वॉटर ट्रे निरीक्षण',
        'तापमान कंट्रोल डायल और पीसीबी की जांच',
      ],
    },
    seoKeywordsList: [
      'Fridge Repair in Patna',
      'Whirlpool Fridge Repair Patna',
      'LG Refrigerator Repair Patna',
      'Samsung Fridge Repair Patna',
      'Godrej Fridge Repair Patna',
      'Haier Refrigerator Repair Patna',
      'Double Door Fridge Repair Patna',
    ],
    faqs: {
      en: [
        {
          question: 'My freezer is cold but the lower fridge section is not cooling. Why?',
          answer:
            'In frost-free double-door refrigerators, this commonly points to a blocked air duct, excessive ice on the evaporator coil from a defrost fault, or a stopped circulation fan.',
        },
        {
          question: 'Do you repair Whirlpool single-door and double-door fridges in Patna?',
          answer:
            'Yes. Whirlpool fridge repair in Patna is one of our core services, covering both direct-cool single-door and frost-free double-door models at your doorstep.',
        },
        {
          question: 'Why is water collecting under the vegetable tray?',
          answer:
            'A clogged defrost drain hole usually causes meltwater to overflow inside the cabinet and pool beneath the crisper drawer. Clearing the drain channel fixes the leak.',
        },
      ],
      hi: [
        {
          question: 'ऊपर फ्रीज़र ठंडा है लेकिन नीचे फ्रिज में कूलिंग नहीं है, ऐसा क्यों?',
          answer:
            'डबल डोर फ्रॉस्ट-फ्री फ्रिज में यह समस्या एयर डक्ट जाम होने, डीफ्रॉस्ट खराबी से बर्फ जमने या फैन मोटर बंद होने के कारण होती है।',
        },
        {
          question: 'क्या आप पटना में Whirlpool सिंगल और डबल डोर फ्रिज ठीक करते हैं?',
          answer:
            'जी हां। हम पटना में Whirlpool के सिंगल डोर और डबल डोर दोनों तरह के फ्रिज की घर पर जांच और मरम्मत करते हैं।',
        },
        {
          question: 'सब्ज़ी ट्रे के नीचे पानी क्यों जमा होता है?',
          answer:
            'डीफ्रॉस्ट ड्रेन होल बंद होने से पिघला पानी बाहर नहीं निकल पाता और ट्रे के नीचे जमा हो जाता है। ड्रेन सफाई से यह समस्या ठीक होती है।',
        },
      ],
    },
  },
  'washing-machine': {
    key: 'washing-machine',
    slug: 'washing-machine-repair-patna',
    metaTitle: {
      en: 'Washing Machine Repair in Patna | LG, Samsung, IFB, Bosch',
      hi: 'पटना में वॉशिंग मशीन रिपेयर | LG, Samsung, IFB, Bosch',
    },
    metaDescription: {
      en: 'LG washing machine repair Patna, Samsung washing machine repair Patna, IFB & Bosch front-load and top-load repair at home. Call 8114543446.',
      hi: 'पटना में LG, Samsung, IFB, Bosch और Whirlpool फ्रंट लोड, टॉप लोड व सेमी-ऑटोमैटिक वॉशिंग मशीन की होम रिपेयर। कॉल: 8114543446।',
    },
    heroHeadline: {
      en: 'Washing Machine Repair in Patna',
      hi: 'पटना में वॉशिंग मशीन रिपेयर',
    },
    heroSubheadline: {
      en: 'Front-load, top-load, and semi-automatic washing machine diagnostics for LG, Samsung, IFB, Bosch, Whirlpool, Haier, Godrej, and Panasonic.',
      hi: 'LG, Samsung, IFB, Bosch, Whirlpool, Haier, Godrej और Panasonic की फ्रंट लोड, टॉप लोड और सेमी-ऑटोमैटिक वॉशिंग मशीन रिपेयर।',
    },
    overviewParagraphs: {
      en: [
        'Aditya Service Centre specializes in home-visit washing machine repair in Patna, including LG washing machine repair Patna, Samsung washing machine repair Patna, IFB washing machine repair Patna, and Bosch front-load troubleshooting.',
        'Whether your machine refuses to drain, vibrates heavily during spin cycles, displays an error code, leaks from the door gasket, or stops midway through a wash program, our technicians inspect the appliance at your home.',
      ],
      hi: [
        'आदित्य सर्विस सेंटर पटना में LG वॉशिंग मशीन रिपेयर, Samsung वॉशिंग मशीन रिपेयर, IFB वॉशिंग मशीन रिपेयर और Bosch फ्रंट लोड रिपेयर के लिए घर पर टेक्नीशियन सेवा उपलब्ध कराता है।',
        'चाहे पानी न निकलना हो, स्पिन के समय तेज़ आवाज़ व वाइब्रेशन हो, एरर कोड आ रहा हो या डोर लॉक व पीसीबी की समस्या हो, हम आपके घर पर ही जांच और मरम्मत करते हैं।',
      ],
    },
    serviceTypes: {
      en: [
        'Front-Load Automatic Washer Repair',
        'Top-Load Automatic Washer Repair',
        'Semi-Automatic Twin-Tub Repair',
        'Drain Pump, Inlet Valve & Hose Fixes',
        'Drum Bearing, Belt & Suspension Check',
        'PCB Board, Door Lock & Error Code Service',
      ],
      hi: [
        'फ्रंट लोड ऑटोमैटिक वॉशिंग मशीन रिपेयर',
        'टॉप लोड ऑटोमैटिक वॉशिंग मशीन रिपेयर',
        'सेमी-ऑटोमैटिक ट्विन टब रिपेयर',
        'ड्रेन पंप, इनलेट वाल्व और पाइप सुधार',
        'ड्रम बेयरिंग, बेल्ट और सस्पेंशन जांच',
        'पीसीबी बोर्ड, डोर लॉक और एरर कोड सर्विस',
      ],
    },
    inspectionChecklist: {
      en: [
        'Water inlet solenoid valve and mesh filter inspection',
        'Drain pump impeller clearing and pressure sensor test',
        'Door safety interlock switch and gasket leak check',
        'Drive belt tension, pulley, and motor brush/rotor check',
        'Shock absorber damping and spin balance inspection',
        'Control panel PCB moisture and wiring continuity test',
      ],
      hi: [
        'वॉटर इनलेट वाल्व और जाली फिल्टर की सफाई व जांच',
        'ड्रेन पंप और प्रेशर सेंसर परीक्षण',
        'डोर लॉक स्विच और रबर गैस्केट लीकेज जांच',
        'ड्राइव बेल्ट, पुली और मोटर निरीक्षण',
        'शॉक एब्जॉर्बर और स्पिन संतुलन जांच',
        'कंट्रोल पैनल पीसीबी और वायरिंग टेस्ट',
      ],
    },
    seoKeywordsList: [
      'Washing Machine Repair in Patna',
      'LG Washing Machine Repair Patna',
      'Samsung Washing Machine Repair Patna',
      'IFB Washing Machine Repair Patna',
      'Bosch Washing Machine Repair Patna',
      'Whirlpool Washing Machine Repair Patna',
      'Front Load Repair Patna',
    ],
    faqs: {
      en: [
        {
          question: 'Why does my front-load washing machine show an error and stop spinning?',
          answer:
            'Spin interruptions are frequently triggered by a blocked drain filter, weak drain pump, unbalanced laundry load, or door lock switch failure. Sharing the exact error code on WhatsApp helps us prepare before the visit.',
        },
        {
          question: 'Do you handle LG, Samsung, IFB, and Bosch washers in Patna?',
          answer:
            'Yes. We regularly service LG, Samsung, IFB, Bosch, Whirlpool, Haier, Godrej, Panasonic, and Lloyd washing machines across Patna.',
        },
        {
          question: 'Why is the washing machine shaking loudly during the spin cycle?',
          answer:
            'Heavy vibration usually comes from uneven feet leveling, worn shock absorbers/suspension rods, or a worn drum bearing.',
        },
      ],
      hi: [
        {
          question: 'मेरी फ्रंट लोड वॉशिंग मशीन एरर दिखाकर स्पिन पर क्यों रुक जाती है?',
          answer:
            'अक्सर ड्रेन फिल्टर जाम होने, ड्रेन पंप खराब होने, कपड़ों के असंतुलन या डोर लॉक स्विच खराबी से ऐसा होता है। बुकिंग के समय एरर कोड बताना उपयोगी रहता है।',
        },
        {
          question: 'क्या आप पटना में LG, Samsung, IFB और Bosch मशीन की रिपेयर करते हैं?',
          answer:
            'जी हां। हम LG, Samsung, IFB, Bosch, Whirlpool, Haier, Godrej, Panasonic और Lloyd वॉशिंग मशीन की होम सर्विस देते हैं।',
        },
        {
          question: 'स्पिन करते समय मशीन बहुत आवाज़ और वाइब्रेशन क्यों करती है?',
          answer:
            'इसके मुख्य कारण मशीन का समतल न होना, शॉक एब्जॉर्बर या सस्पेंशन रॉड कमजोर होना, या ड्रम बेयरिंग में खराबी हो सकते हैं।',
        },
      ],
    },
  },
  'led-tv': {
    key: 'led-tv',
    slug: 'led-tv-repair-patna',
    metaTitle: {
      en: 'LED TV Repair Patna | Smart & LCD TV Service – Aditya Service Centre',
      hi: 'पटना में एलईडी टीवी रिपेयर | आदित्य सर्विस सेंटर',
    },
    metaDescription: {
      en: 'Careful doorstep LED TV repair Patna for Samsung, LG, Panasonic, Haier, Lloyd & other smart LED/LCD TVs. No picture, backlight & power fixes. Call 8114543446.',
      hi: 'पटना में Samsung, LG, Panasonic, Haier, Lloyd व अन्य स्मार्ट एलईडी/एलसीडी टीवी की सुरक्षित होम रिपेयर। कॉल: 8114543446।',
    },
    heroHeadline: {
      en: 'LED TV Repair in Patna',
      hi: 'पटना में एलईडी टीवी रिपेयर',
    },
    heroSubheadline: {
      en: 'On-site inspection and careful repair for LED, LCD, and Smart TVs with power, backlight, display, audio, or port faults across Patna.',
      hi: 'पटना में LED, LCD और स्मार्ट टीवी की पावर सप्लाई, बैकलाइट, डिस्प्ले, आवाज़ और पोर्ट से जुड़ी समस्याओं की सुरक्षित जांच और मरम्मत।',
    },
    overviewParagraphs: {
      en: [
        'Modern slim LED and Smart TVs require steady handling and careful board-level diagnosis. Aditya Service Centre provides LED TV repair Patna residents trust for Samsung, LG, Panasonic, Haier, Lloyd, and other common TV brands.',
        'Whether your television has sound without picture, stays stuck in standby, shows dim backlight zones, or experiences HDMI/speaker issues, our team inspects it carefully at your residence before recommending repair steps.',
      ],
      hi: [
        'आधुनिक पतले LED और स्मार्ट टीवी को सुरक्षित हैंडलिंग और सही जांच की जरूरत होती है। आदित्य सर्विस सेंटर पटना में Samsung, LG, Panasonic, Haier, Lloyd और अन्य ब्रांड्स के एलईडी टीवी की रिपेयर सेवा देता है।',
        'आवाज़ आए पर तस्वीर न दिखे, टीवी स्टैंडबाय पर अटका रहे, स्क्रीन धुंधली हो या HDMI व स्पीकर समस्या हो — हम घर पर सावधानी से जांच करते हैं।',
      ],
    },
    serviceTypes: {
      en: [
        'No Power & Standby Loop Troubleshooting',
        'Backlight Replacement & Dim Screen Check',
        'Sound OK / No Picture Inspection',
        'T-Con & Motherboard Diagnostics',
        'Speaker, HDMI & AV Port Repair',
        'Wall-Mount Re-checking & Cable Diagnostics',
      ],
      hi: [
        'पावर न आना और स्टैंडबाय लूप जांच',
        'बैकलाइट रिपेयर और धुंधली स्क्रीन जांच',
        'आवाज़ ठीक पर तस्वीर न दिखने की समस्या',
        'T-Con और मदरबोर्ड की जांच',
        'स्पीकर, HDMI और AV पोर्ट सुधार',
        'वॉल-माउंट जांच और केबल परीक्षण',
      ],
    },
    inspectionChecklist: {
      en: [
        'Power supply board voltage stability test',
        'LED backlight strip continuity and driver check',
        'Main board HDMI/USB/Wi-Fi input verification',
        'Internal ribbon cable seating and signal check',
        'Speaker output and audio distortion check',
        'Remote IR sensor responsiveness check',
      ],
      hi: [
        'पावर सप्लाई बोर्ड वोल्टेज स्थिरता जांच',
        'LED बैकलाइट स्ट्रिप और ड्राइवर परीक्षण',
        'मेन बोर्ड HDMI/USB/Wi-Fi पोर्ट जांच',
        'आंतरिक रिबन केबल और सिग्नल परीक्षण',
        'स्पीकर आउटपुट और साउंड क्वालिटी जांच',
        'रिमोट IR सेंसर की कार्यक्षमता जांच',
      ],
    },
    seoKeywordsList: [
      'LED TV Repair Patna',
      'Smart TV Repair in Patna',
      'Samsung LED TV Repair Patna',
      'LG LED TV Repair Patna',
      'Panasonic TV Repair Patna',
      'LCD TV Repair Patna',
    ],
    faqs: {
      en: [
        {
          question: 'My LED TV has sound but the screen is completely black. Can it be fixed?',
          answer:
            'Yes, in many cases sound-with-black-screen is caused by failed LED backlight strips or the backlight driver circuit rather than the panel itself. An on-site check confirms the exact fault.',
        },
        {
          question: 'Should I disconnect the TV during voltage fluctuations?',
          answer:
            'Yes, using a surge protector or stabilizer and switching off the TV during unstable power helps protect the power supply board and motherboard.',
        },
      ],
      hi: [
        {
          question: 'एलईडी टीवी में आवाज़ आती है पर स्क्रीन काली है, क्या यह ठीक हो सकता है?',
          answer:
            'अधिकतर मामलों में यह समस्या LED बैकलाइट स्ट्रिप या बैकलाइट ड्राइवर खराबी के कारण होती है, न कि पूरा पैनल खराब होने से। जांच के बाद सही जानकारी दी जाती है।',
        },
        {
          question: 'क्या वोल्टेज उतार-चढ़ाव के समय टीवी बंद रखना चाहिए?',
          answer:
            'जी हां, स्टेबलाइज़र या सर्ज प्रोटेक्टर का उपयोग करने से टीवी के पावर बोर्ड और मदरबोर्ड सुरक्षित रहते हैं।',
        },
      ],
    },
  },
  geyser: {
    key: 'geyser',
    slug: 'geyser-repair-patna',
    metaTitle: {
      en: 'Geyser Repair Patna | Electric Water Heater Service – Aditya Service Centre',
      hi: 'पटना में गीजर रिपेयर | इलेक्ट्रिक वॉटर हीटर सर्विस – आदित्य सर्विस सेंटर',
    },
    metaDescription: {
      en: 'Safe geyser repair Patna service for electric storage and instant water heaters. Heating element, thermostat, leakage & MCB tripping checks. Call 8114543446.',
      hi: 'पटना में इलेक्ट्रिक स्टोरेज और इंस्टेंट गीजर की सुरक्षित रिपेयर — हीटिंग एलिमेंट, थर्मोस्टेट, लीकेज और ट्रिपिंग जांच। कॉल: 8114543446।',
    },
    heroHeadline: {
      en: 'Geyser Repair in Patna',
      hi: 'पटना में गीजर रिपेयर',
    },
    heroSubheadline: {
      en: 'Electric storage and instant water heater servicing with heating element replacement, thermostat checks, leakage fixes, and electrical safety inspection.',
      hi: 'इलेक्ट्रिक स्टोरेज और इंस्टेंट वॉटर हीटर के लिए हीटिंग एलिमेंट, थर्मोस्टेट जांच, पानी लीकेज सुधार और इलेक्ट्रिकल सेफ्टी निरीक्षण।',
    },
    overviewParagraphs: {
      en: [
        'Water heaters combine electricity and water, so timely maintenance and safe repairs matter. Aditya Service Centre provides geyser repair Patna households can book conveniently for Haier and all popular storage or instant electric geyser models.',
        'If your geyser stops heating water, trips the MCB switch, drips around inlet/outlet pipes, or takes too long to warm up, our technicians inspect the unit directly in your bathroom.',
      ],
      hi: [
        'गीजर बिजली और पानी दोनों से जुड़ा उपकरण है, इसलिए इसकी सुरक्षित मरम्मत बेहद आवश्यक है। आदित्य सर्विस सेंटर पटना में Haier सहित सभी प्रमुख इलेक्ट्रिक स्टोरेज और इंस्टेंट गीजर की रिपेयर सेवा देता है।',
        'यदि पानी गर्म नहीं हो रहा, एमसीबी बार-बार ट्रिप हो रही है या पाइप जोड़ से पानी रिस रहा है, तो हमारे टेक्नीशियन घर पर आकर जांच करते हैं।',
      ],
    },
    serviceTypes: {
      en: [
        'Electric Storage Geyser Repair',
        'Instant Water Heater Diagnostics',
        'Heating Element Inspection & Replacement',
        'Thermostat & Thermal Cut-Out Repair',
        'Pipe Joint & Tank Leakage Checks',
        'MCB Tripping & Earthing Safety Inspection',
      ],
      hi: [
        'इलेक्ट्रिक स्टोरेज गीजर रिपेयर',
        'इंस्टेंट वॉटर हीटर जांच',
        'हीटिंग एलिमेंट निरीक्षण और रिप्लेसमेंट',
        'थर्मोस्टेट और थर्मल कट-आउट सुधार',
        'पाइप जोड़ और टैंक लीकेज जांच',
        'एमसीबी ट्रिपिंग और अर्थिंग सेफ्टी निरीक्षण',
      ],
    },
    inspectionChecklist: {
      en: [
        'Heating element resistance and scale buildup check',
        'Thermostat auto cut-off calibration test',
        'Thermal safety switch and indicator LED test',
        'Inlet/outlet flexible pipe and safety valve check',
        'Power cord, plug, and earthing continuity test',
        'Gasket ring inspection around element flange',
      ],
      hi: [
        'हीटिंग एलिमेंट रेजिस्टेंस और स्केल जमाव जांच',
        'थर्मोस्टेट ऑटो कट-ऑफ परीक्षण',
        'थर्मल सेफ्टी स्विच और इंडिकेटर जांच',
        'इनलेट/आउटलेट पाइप और सेफ्टी वाल्व निरीक्षण',
        'पावर कॉर्ड, प्लग और अर्थिंग टेस्ट',
        'एलिमेंट फ्लेंज के पास गैस्केट रिंग की जांच',
      ],
    },
    seoKeywordsList: [
      'Geyser Repair Patna',
      'Water Heater Repair in Patna',
      'Electric Geyser Service Patna',
      'Haier Geyser Repair Patna',
      'Geyser Element Replacement Patna',
    ],
    faqs: {
      en: [
        {
          question: 'Why does the MCB trip as soon as I turn on the geyser?',
          answer:
            'Frequent tripping usually indicates moisture seepage, a grounded/shorted heating element, or a wiring insulation fault. Switch off power immediately and have it inspected.',
        },
        {
          question: 'Why does my geyser indicator glow without heating water?',
          answer:
            'When the power light glows but water stays cold, the heating element or thermal cut-out switch inside the tank has typically stopped completing the circuit.',
        },
      ],
      hi: [
        {
          question: 'गीजर चालू करते ही एमसीबी क्यों ट्रिप हो जाती है?',
          answer:
            'यह अक्सर नमी, खराब/शॉर्ट हीटिंग एलिमेंट या वायरिंग में खराबी का संकेत होता है। ऐसी स्थिति में बिजली बंद रखकर जांच कराएं।',
        },
        {
          question: 'इंडिकेटर लाइट जलती है लेकिन पानी गर्म नहीं होता, क्यों?',
          answer:
            'ऐसी स्थिति में आमतौर पर हीटिंग एलिमेंट खराब हो जाता है या अंदर का थर्मल कट-आउट स्विच काम करना बंद कर देता है।',
        },
      ],
    },
  },
  microwave: {
    key: 'microwave',
    slug: 'microwave-repair-patna',
    metaTitle: {
      en: 'Microwave Repair Patna | IFB, LG, Samsung, Whirlpool, Bosch',
      hi: 'पटना में माइक्रोवेव ओवन रिपेयर | IFB, LG, Samsung, Whirlpool',
    },
    metaDescription: {
      en: 'Doorstep microwave repair Patna for IFB, LG, Samsung, Whirlpool, Bosch, Godrej & Panasonic solo, grill, and convection ovens. Call 8114543446.',
      hi: 'पटना में IFB, LG, Samsung, Whirlpool, Bosch, Godrej और Panasonic सोलो, ग्रिल व कन्वेक्शन माइक्रोवेव ओवन की होम रिपेयर। कॉल: 8114543446।',
    },
    heroHeadline: {
      en: 'Microwave Oven Repair in Patna',
      hi: 'पटना में माइक्रोवेव ओवन रिपेयर',
    },
    heroSubheadline: {
      en: 'Safe doorstep repair for solo, grill, and convection microwave ovens covering heating faults, sparking, touchpad issues, and turntable repairs.',
      hi: 'पटना में सोलो, ग्रिल और कन्वेक्शन माइक्रोवेव ओवन के लिए खाना गर्म न होना, स्पार्किंग, टच पैनल और टर्नटेबल समस्याओं की मरम्मत।',
    },
    overviewParagraphs: {
      en: [
        'Microwave ovens contain high-voltage components that should never be opened casually at home. Aditya Service Centre offers safe microwave repair Patna kitchens depend on for IFB, LG, Samsung, Whirlpool, Bosch, Godrej, and Panasonic models.',
        'Whether your oven runs without heating food, produces sparks inside the cavity, stops spinning the glass plate, or has unresponsive keypad buttons, our technicians carry out careful doorstep diagnostics.',
      ],
      hi: [
        'माइक्रोवेव ओवन में हाई-वोल्टेज पुर्जे होते हैं जिन्हें सुरक्षित तरीके से जांचना जरूरी है। आदित्य सर्विस सेंटर पटना में IFB, LG, Samsung, Whirlpool, Bosch, Godrej और Panasonic माइक्रोवेव की घर पर रिपेयर सेवा देता है।',
        'खाना गर्म न होना, अंदर चिंगारी उठना, कांच की प्लेट न घूमना या टच पैनल के बटन काम न करना — इन सभी समस्याओं की सुरक्षित जांच की जाती है।',
      ],
    },
    serviceTypes: {
      en: [
        'Solo, Grill & Convection Oven Repair',
        'No-Heating Fault Diagnostics',
        'Waveguide Mica Sheet & Sparking Fixes',
        'Touchpad Membrane & Knob Repair',
        'Turntable Motor & Coupler Replacement',
        'Door Micro-Switch & Fuse Inspection',
      ],
      hi: [
        'सोलो, ग्रिल और कन्वेक्शन ओवन रिपेयर',
        'खाना गर्म न होने की जांच',
        'माइका शीट और स्पार्किंग समस्या सुधार',
        'टच पैड और नॉब रिपेयर',
        'टर्नटेबल मोटर और कपलर सुधार',
        'डोर माइक्रो-स्विच और फ्यूज जांच',
      ],
    },
    inspectionChecklist: {
      en: [
        'High-voltage fuse, diode, and capacitor safety check',
        'Magnetron continuity and thermal cut-off inspection',
        'Waveguide cover mica sheet burn/grease check',
        'Door latch alignment and interlock micro-switch test',
        'Control panel keypad and display PCB testing',
        'Turntable motor rotation and roller ring check',
      ],
      hi: [
        'हाई-वोल्टेज फ्यूज, डायोड और कैपेसिटर सेफ्टी जांच',
        'मैग्नेट्रॉन और थर्मल कट-ऑफ परीक्षण',
        'माइका शीट पर जलन या चिकनाई की जांच',
        'डोर लैच और इंटरलॉक माइक्रो-स्विच टेस्ट',
        'कंट्रोल पैनल कीपैड और डिस्प्ले पीसीबी जांच',
        'टर्नटेबल मोटर और रोलर रिंग की जांच',
      ],
    },
    seoKeywordsList: [
      'Microwave Repair Patna',
      'IFB Microwave Repair Patna',
      'LG Microwave Repair Patna',
      'Samsung Microwave Repair Patna',
      'Whirlpool Microwave Repair Patna',
      'Convection Oven Repair Patna',
    ],
    faqs: {
      en: [
        {
          question: 'Why does my microwave light turn on and spin without heating food?',
          answer:
            'A microwave running normally without warming food is commonly caused by a blown high-voltage fuse, diode, capacitor, or magnetron fault. Avoid using it further until inspected.',
        },
        {
          question: 'What causes sparking inside the microwave cavity?',
          answer:
            'Sparking often happens when food splatter burns onto the waveguide mica cover sheet or when metallic items/peeling enamel are inside. Stop the cycle immediately and book an inspection.',
        },
      ],
      hi: [
        {
          question: 'माइक्रोवेव घूमता है और लाइट भी जलती है पर खाना गर्म क्यों नहीं होता?',
          answer:
            'यह आमतौर पर हाई-वोल्टेज फ्यूज, डायोड, कैपेसिटर या मैग्नेट्रॉन की खराबी के कारण होता है। इसे बंद रखकर टेक्नीशियन से जांच कराएं।',
        },
        {
          question: 'माइक्रोवेव के अंदर स्पार्किंग (चिंगारी) क्यों होती है?',
          answer:
            'अक्सर माइका शीट पर खाने की चिकनाई जलने या अंदर धातु का बर्तन होने से स्पार्किंग होती है। तुरंत मशीन बंद कर जांच कराना सुरक्षित है।',
        },
      ],
    },
  },
};
