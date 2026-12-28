import {ApplianceKey, Language} from './content';

export interface BrandItem {
  id: string;
  name: string;
  appliances: ApplianceKey[];
  tagline: Record<Language, string>;
  seoTitle: Record<Language, string>;
  seoDescription: Record<Language, string>;
  featuredServices: Record<Language, string[]>;
}

export const MAJOR_BRANDS: BrandItem[] = [
  {
    id: 'lg',
    name: 'LG',
    appliances: ['ac', 'refrigerator', 'washing-machine', 'led-tv', 'microwave'],
    tagline: {
      en: 'AC · Fridge · Washing Machine · LED TV · Microwave',
      hi: 'एसी · फ्रिज · वॉशिंग मशीन · एलईडी टीवी · माइक्रोवेव',
    },
    seoTitle: {
      en: 'LG Appliance Repair in Patna',
      hi: 'पटना में LG अप्लायंस रिपेयर',
    },
    seoDescription: {
      en: 'Doorstep LG washing machine repair Patna, LG dual-inverter AC servicing, LG refrigerator cooling repair, LED TV diagnostics, and microwave repair across Patna.',
      hi: 'पटना में LG वॉशिंग मशीन रिपेयर, LG एसी सर्विसिंग, LG फ्रिज कूलिंग मरम्मत, एलईडी टीवी जांच और माइक्रोवेव रिपेयर घर पर।',
    },
    featuredServices: {
      en: [
        'LG Washing Machine Repair Patna',
        'LG Split & Inverter AC Service Patna',
        'LG Double-Door Fridge Repair Patna',
        'LG Smart LED TV Repair Patna',
      ],
      hi: [
        'LG वॉशिंग मशीन रिपेयर पटना',
        'LG स्प्लिट एवं इन्वर्टर एसी सर्विस पटना',
        'LG डबल डोर फ्रिज रिपेयर पटना',
        'LG स्मार्ट एलईडी टीवी रिपेयर पटना',
      ],
    },
  },
  {
    id: 'samsung',
    name: 'Samsung',
    appliances: ['ac', 'refrigerator', 'washing-machine', 'led-tv', 'microwave'],
    tagline: {
      en: 'AC · Fridge · Washing Machine · LED TV · Microwave',
      hi: 'एसी · फ्रिज · वॉशिंग मशीन · एलईडी टीवी · माइक्रोवेव',
    },
    seoTitle: {
      en: 'Samsung Appliance Repair in Patna',
      hi: 'पटना में Samsung अप्लायंस रिपेयर',
    },
    seoDescription: {
      en: 'Reliable Samsung washing machine repair Patna, Samsung digital inverter fridge repair, WindFree and split AC service, LED TV display checks, and microwave oven repair.',
      hi: 'पटना में Samsung वॉशिंग मशीन रिपेयर, Samsung इन्वर्टर फ्रिज रिपेयर, एसी सर्विस, एलईडी टीवी और माइक्रोवेव ओवन मरम्मत।',
    },
    featuredServices: {
      en: [
        'Samsung Washing Machine Repair Patna',
        'Samsung Fridge & Side-by-Side Repair Patna',
        'Samsung LED TV Repair Patna',
        'Samsung AC & Microwave Repair Patna',
      ],
      hi: [
        'Samsung वॉशिंग मशीन रिपेयर पटना',
        'Samsung फ्रिज रिपेयर पटना',
        'Samsung एलईडी टीवी रिपेयर पटना',
        'Samsung एसी और माइक्रोवेव रिपेयर पटना',
      ],
    },
  },
  {
    id: 'whirlpool',
    name: 'Whirlpool',
    appliances: ['ac', 'refrigerator', 'washing-machine', 'microwave'],
    tagline: {
      en: 'Fridge · Washing Machine · AC · Microwave',
      hi: 'फ्रिज · वॉशिंग मशीन · एसी · माइक्रोवेव',
    },
    seoTitle: {
      en: 'Whirlpool Fridge & Appliance Repair Patna',
      hi: 'पटना में Whirlpool फ्रिज और अप्लायंस रिपेयर',
    },
    seoDescription: {
      en: 'Trusted Whirlpool fridge repair Patna homes call for cooling, frost, and thermostat issues, plus Whirlpool washing machine, AC, and microwave oven doorstep repair.',
      hi: 'पटना में Whirlpool फ्रिज रिपेयर (कूलिंग, बर्फ जमने व थर्मोस्टेट समस्या), वॉशिंग मशीन, एसी और माइक्रोवेव ओवन की होम सर्विस।',
    },
    featuredServices: {
      en: [
        'Whirlpool Fridge Repair Patna',
        'Whirlpool Washing Machine Repair Patna',
        'Whirlpool AC Service Patna',
        'Whirlpool Microwave Repair Patna',
      ],
      hi: [
        'Whirlpool फ्रिज रिपेयर पटना',
        'Whirlpool वॉशिंग मशीन रिपेयर पटना',
        'Whirlpool एसी सर्विस पटना',
        'Whirlpool माइक्रोवेव रिपेयर पटना',
      ],
    },
  },
  {
    id: 'ifb',
    name: 'IFB',
    appliances: ['washing-machine', 'microwave', 'ac'],
    tagline: {
      en: 'Front Load Washer · Microwave · AC',
      hi: 'फ्रंट लोड वॉशिंग मशीन · माइक्रोवेव · एसी',
    },
    seoTitle: {
      en: 'IFB Washing Machine & Microwave Repair Patna',
      hi: 'पटना में IFB वॉशिंग मशीन और माइक्रोवेव रिपेयर',
    },
    seoDescription: {
      en: 'Specialized IFB washing machine repair Patna for front-load and top-load drum, drain pump, door lock, and PCB issues, plus IFB convection microwave and AC service.',
      hi: 'पटना में IFB फ्रंट लोड और टॉप लोड वॉशिंग मशीन (ड्रम, ड्रेन पंप, डोर लॉक व पीसीबी), माइक्रोवेव ओवन और एसी की रिपेयर।',
    },
    featuredServices: {
      en: [
        'IFB Washing Machine Repair Patna',
        'IFB Convection Microwave Repair Patna',
        'IFB Front-Load Drum & PCB Service',
        'IFB AC Repair & Servicing Patna',
      ],
      hi: [
        'IFB वॉशिंग मशीन रिपेयर पटना',
        'IFB कन्वेक्शन माइक्रोवेव रिपेयर पटना',
        'IFB फ्रंट लोड ड्रम और पीसीबी सर्विस',
        'IFB एसी रिपेयर और सर्विसिंग पटना',
      ],
    },
  },
  {
    id: 'bosch',
    name: 'Bosch',
    appliances: ['washing-machine', 'refrigerator', 'microwave'],
    tagline: {
      en: 'Washing Machine · Fridge · Microwave',
      hi: 'वॉशिंग मशीन · फ्रिज · माइक्रोवेव',
    },
    seoTitle: {
      en: 'Bosch Appliance Repair in Patna',
      hi: 'पटना में Bosch अप्लायंस रिपेयर',
    },
    seoDescription: {
      en: 'Careful Bosch front-load washing machine repair in Patna including error code diagnosis, drainage fixes, motor and shock absorber checks, plus Bosch fridge and microwave support.',
      hi: 'पटना में Bosch फ्रंट लोड वॉशिंग मशीन (एरर कोड, ड्रेन और मोटर जांच), फ्रिज और माइक्रोवेव रिपेयर सेवा।',
    },
    featuredServices: {
      en: [
        'Bosch Washing Machine Repair Patna',
        'Bosch Front-Load Error Diagnosis',
        'Bosch Refrigerator Service Patna',
        'Bosch Microwave Oven Repair Patna',
      ],
      hi: [
        'Bosch वॉशिंग मशीन रिपेयर पटना',
        'Bosch फ्रंट लोड एरर कोड जांच',
        'Bosch फ्रिज सर्विस पटना',
        'Bosch माइक्रोवेव ओवन रिपेयर पटना',
      ],
    },
  },
  {
    id: 'haier',
    name: 'Haier',
    appliances: ['ac', 'refrigerator', 'washing-machine', 'led-tv', 'geyser'],
    tagline: {
      en: 'Fridge · Washing Machine · AC · LED TV · Geyser',
      hi: 'फ्रिज · वॉशिंग मशीन · एसी · एलईडी टीवी · गीजर',
    },
    seoTitle: {
      en: 'Haier Appliance Repair in Patna',
      hi: 'पटना में Haier अप्लायंस रिपेयर',
    },
    seoDescription: {
      en: 'Doorstep Haier refrigerator repair, Haier washing machine service, split AC cooling diagnosis, LED TV repairs, and Haier water heater geyser repair in Patna.',
      hi: 'पटना में Haier फ्रिज, वॉशिंग मशीन, स्प्लिट एसी, एलईडी टीवी और गीजर रिपेयर के लिए घर पर टेक्नीशियन सेवा।',
    },
    featuredServices: {
      en: [
        'Haier Fridge Repair Patna',
        'Haier Washing Machine Repair Patna',
        'Haier AC Repair Patna',
        'Haier Geyser & LED TV Repair Patna',
      ],
      hi: [
        'Haier फ्रिज रिपेयर पटना',
        'Haier वॉशिंग मशीन रिपेयर पटना',
        'Haier एसी रिपेयर पटना',
        'Haier गीजर और एलईडी टीवी रिपेयर पटना',
      ],
    },
  },
  {
    id: 'godrej',
    name: 'Godrej',
    appliances: ['refrigerator', 'ac', 'washing-machine', 'microwave'],
    tagline: {
      en: 'Fridge · AC · Washing Machine · Microwave',
      hi: 'फ्रिज · एसी · वॉशिंग मशीन · माइक्रोवेव',
    },
    seoTitle: {
      en: 'Godrej Fridge & AC Repair in Patna',
      hi: 'पटना में Godrej फ्रिज और एसी रिपेयर',
    },
    seoDescription: {
      en: 'Prompt Godrej single-door and double-door fridge repair in Patna, Godrej split and window AC servicing, washing machine maintenance, and microwave oven checks.',
      hi: 'पटना में Godrej सिंगल/डबल डोर फ्रिज, स्प्लिट व विंडो एसी, वॉशिंग मशीन और माइक्रोवेव ओवन रिपेयर सेवा।',
    },
    featuredServices: {
      en: [
        'Godrej Fridge Repair Patna',
        'Godrej AC Service & Repair Patna',
        'Godrej Washing Machine Repair Patna',
        'Godrej Microwave Repair Patna',
      ],
      hi: [
        'Godrej फ्रिज रिपेयर पटना',
        'Godrej एसी सर्विस और रिपेयर पटना',
        'Godrej वॉशिंग मशीन रिपेयर पटना',
        'Godrej माइक्रोवेव रिपेयर पटना',
      ],
    },
  },
  {
    id: 'panasonic',
    name: 'Panasonic',
    appliances: ['ac', 'washing-machine', 'refrigerator', 'led-tv', 'microwave'],
    tagline: {
      en: 'AC · LED TV · Washing Machine · Fridge · Microwave',
      hi: 'एसी · एलईडी टीवी · वॉशिंग मशीन · फ्रिज · माइक्रोवेव',
    },
    seoTitle: {
      en: 'Panasonic Appliance Repair in Patna',
      hi: 'पटना में Panasonic अप्लायंस रिपेयर',
    },
    seoDescription: {
      en: 'Experienced technicians for Panasonic inverter AC repair in Patna, Panasonic LED TV diagnostics, washing machine service, refrigerators, and solo or convection microwaves.',
      hi: 'पटना में Panasonic इन्वर्टर एसी, एलईडी टीवी, वॉशिंग मशीन, फ्रिज और माइक्रोवेव की विश्वसनीय रिपेयर।',
    },
    featuredServices: {
      en: [
        'Panasonic AC Repair Patna',
        'Panasonic LED TV Repair Patna',
        'Panasonic Washing Machine Repair Patna',
        'Panasonic Microwave Repair Patna',
      ],
      hi: [
        'Panasonic एसी रिपेयर पटना',
        'Panasonic एलईडी टीवी रिपेयर पटना',
        'Panasonic वॉशिंग मशीन रिपेयर पटना',
        'Panasonic माइक्रोवेव रिपेयर पटना',
      ],
    },
  },
  {
    id: 'voltas',
    name: 'Voltas',
    appliances: ['ac', 'refrigerator', 'washing-machine'],
    tagline: {
      en: 'Split AC · Window AC · Cooling Appliances',
      hi: 'स्प्लिट एसी · विंडो एसी · कूलिंग उपकरण',
    },
    seoTitle: {
      en: 'Voltas AC Repair & Service in Patna',
      hi: 'पटना में Voltas एसी रिपेयर और सर्विस',
    },
    seoDescription: {
      en: 'Complete Voltas split and window AC repair in Patna covering low cooling, gas pressure checks, water leakage fixes, jet cleaning, and PCB inspection.',
      hi: 'पटना में Voltas स्प्लिट और विंडो एसी की कूलिंग जांच, गैस प्रेशर चेक, पानी लीकेज सुधार और जेट क्लीनिंग सर्विस।',
    },
    featuredServices: {
      en: [
        'Voltas Split AC Repair Patna',
        'Voltas Window AC Service Patna',
        'Voltas AC Gas Check & Cleaning',
        'Voltas Beko Appliance Support Patna',
      ],
      hi: [
        'Voltas स्प्लिट एसी रिपेयर पटना',
        'Voltas विंडो एसी सर्विस पटना',
        'Voltas एसी गैस चेक और सफाई',
        'Voltas Beko अप्लायंस सपोर्ट पटना',
      ],
    },
  },
  {
    id: 'daikin',
    name: 'Daikin',
    appliances: ['ac'],
    tagline: {
      en: 'Split AC · Inverter AC · Servicing',
      hi: 'स्प्लिट एसी · इन्वर्टर एसी · सर्विसिंग',
    },
    seoTitle: {
      en: 'Daikin AC Repair & Service in Patna',
      hi: 'पटना में Daikin एसी रिपेयर और सर्विस',
    },
    seoDescription: {
      en: 'Dedicated Daikin inverter and split AC repair in Patna for error codes, weak airflow, condenser coil cleaning, drain blockage, and electrical checks.',
      hi: 'पटना में Daikin इन्वर्टर और स्प्लिट एसी रिपेयर — एरर कोड, कम कूलिंग, कॉइल क्लीनिंग और ड्रेन ब्लॉकेज का समाधान।',
    },
    featuredServices: {
      en: [
        'Daikin Inverter AC Repair Patna',
        'Daikin Split AC Jet Cleaning Patna',
        'Daikin Cooling & Gas Pressure Check',
        'Daikin AC Error Code Diagnosis',
      ],
      hi: [
        'Daikin इन्वर्टर एसी रिपेयर पटना',
        'Daikin स्प्लिट एसी जेट क्लीनिंग पटना',
        'Daikin कूलिंग और गैस प्रेशर जांच',
        'Daikin एसी एरर कोड जांच',
      ],
    },
  },
  {
    id: 'lloyd',
    name: 'Lloyd',
    appliances: ['ac', 'washing-machine', 'refrigerator', 'led-tv'],
    tagline: {
      en: 'AC · Washing Machine · Fridge · LED TV',
      hi: 'एसी · वॉशिंग मशीन · फ्रिज · एलईडी टीवी',
    },
    seoTitle: {
      en: 'Lloyd AC & Appliance Repair in Patna',
      hi: 'पटना में Lloyd एसी और अप्लायंस रिपेयर',
    },
    seoDescription: {
      en: 'Doorstep Lloyd AC repair and routine servicing in Patna, along with Lloyd washing machine, refrigerator, and LED TV troubleshooting across nearby areas.',
      hi: 'पटना में Lloyd एसी रिपेयर और सर्विसिंग के साथ Lloyd वॉशिंग मशीन, फ्रिज और एलईडी टीवी के लिए होम सर्विस।',
    },
    featuredServices: {
      en: [
        'Lloyd Split AC Repair Patna',
        'Lloyd AC Installation & Uninstallation',
        'Lloyd Washing Machine Repair Patna',
        'Lloyd LED TV & Fridge Repair Patna',
      ],
      hi: [
        'Lloyd स्प्लिट एसी रिपेयर पटना',
        'Lloyd एसी इंस्टॉलेशन और सर्विस',
        'Lloyd वॉशिंग मशीन रिपेयर पटना',
        'Lloyd एलईडी टीवी और फ्रिज रिपेयर पटना',
      ],
    },
  },
  {
    id: 'bluestar',
    name: 'Blue Star',
    appliances: ['ac', 'refrigerator'],
    tagline: {
      en: 'Split AC · Window AC · Cooling Systems',
      hi: 'स्प्लिट एसी · विंडो एसी · कूलिंग सिस्टम',
    },
    seoTitle: {
      en: 'Blue Star AC Repair & Service in Patna',
      hi: 'पटना में Blue Star एसी रिपेयर और सर्विस',
    },
    seoDescription: {
      en: 'Dependable Blue Star split and window AC repair in Patna including seasonal maintenance, water leakage repair, compressor diagnostics, and cooling checks.',
      hi: 'पटना में Blue Star स्प्लिट और विंडो एसी की सीजनल सर्विसिंग, पानी लीकेज सुधार, कंप्रेसर जांच और कूलिंग रिपेयर।',
    },
    featuredServices: {
      en: [
        'Blue Star Split AC Repair Patna',
        'Blue Star Window AC Service Patna',
        'Blue Star AC Coil & Filter Cleaning',
        'Blue Star Cooling Diagnostics Patna',
      ],
      hi: [
        'Blue Star स्प्लिट एसी रिपेयर पटना',
        'Blue Star विंडो एसी सर्विस पटना',
        'Blue Star एसी कॉइल और फिल्टर क्लीनिंग',
        'Blue Star कूलिंग जांच पटना',
      ],
    },
  },
];
