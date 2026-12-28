export type Language = 'en' | 'hi';

export type ApplianceKey =
  | 'ac'
  | 'refrigerator'
  | 'washing-machine'
  | 'led-tv'
  | 'geyser'
  | 'microwave';

export interface ServiceItem {
  key: ApplianceKey;
  index: string;
  image?: string;
  imageAlt?: string;
  title: string;
  subtitle: string;
  description: string;
  commonIssues: string[];
  brandsNote: string;
  ctaLabel: string;
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export interface LocalityItem {
  name: string;
  hiName: string;
}

export const BUSINESS_PHONE = '8114543446';
export const BUSINESS_PHONE_TEL = 'tel:+918114543446';
export const BUSINESS_WHATSAPP_NUMBER = '918114543446';

export const buildWhatsAppLink = (message: string): string =>
  `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const PATNA_LOCALITIES: LocalityItem[] = [
  {name: 'Kankarbagh', hiName: 'कंकड़बाग'},
  {name: 'Boring Road', hiName: 'बोरिंग रोड'},
  {name: 'Bailey Road', hiName: 'बेली रोड'},
  {name: 'Danapur', hiName: 'दानापुर'},
  {name: 'Rajendra Nagar', hiName: 'राजेंद्र नगर'},
  {name: 'Patliputra Colony', hiName: 'पाटलिपुत्र कॉलोनी'},
  {name: 'Phulwari Sharif', hiName: 'फुलवारी शरीफ'},
  {name: 'Anisabad', hiName: 'अनीसाबाद'},
  {name: 'Hanuman Nagar', hiName: 'हनुमान नगर'},
  {name: 'Gola Road', hiName: 'गोला रोड'},
  {name: 'Saguna More', hiName: 'सगुना मोड़'},
  {name: 'Exhibition Road', hiName: 'एग्जीबिशन रोड'},
  {name: 'Fraser Road', hiName: 'फ्रेजर रोड'},
  {name: 'Khagaul', hiName: 'खगौल'},
  {name: 'Digha', hiName: 'दीघा'},
  {name: 'Kurji', hiName: 'कुर्जी'},
  {name: 'Ashok Rajpath', hiName: 'अशोक राजपथ'},
  {name: 'Bihta', hiName: 'बिहटा'},
  {name: 'Hajipur', hiName: 'हाजीपुर'},
  {name: 'Sampatchak', hiName: 'संपतचक'},
];

export const SEO_KEYWORDS: Array<{label: string; appliance: ApplianceKey}> = [
  {label: 'AC Repair in Patna', appliance: 'ac'},
  {label: 'Fridge Repair in Patna', appliance: 'refrigerator'},
  {label: 'Washing Machine Repair in Patna', appliance: 'washing-machine'},
  {label: 'LG Washing Machine Repair Patna', appliance: 'washing-machine'},
  {label: 'Samsung Washing Machine Repair Patna', appliance: 'washing-machine'},
  {label: 'IFB Washing Machine Repair Patna', appliance: 'washing-machine'},
  {label: 'Whirlpool Fridge Repair Patna', appliance: 'refrigerator'},
  {label: 'LED TV Repair Patna', appliance: 'led-tv'},
  {label: 'Geyser Repair Patna', appliance: 'geyser'},
  {label: 'Microwave Repair Patna', appliance: 'microwave'},
];

export const HERO_IMAGE = '/src/assets/images/hero_appliance_technician_1798398277772.jpg';
export const TOOLS_IMAGE = '/src/assets/images/diagnostic_tools_workbench_1798398280953.jpg';

export interface SiteContent {
  metaTitle: string;
  brandName: string;
  nav: {
    services: string;
    whyUs: string;
    serviceArea: string;
    book: string;
    contact: string;
    bookNowCta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    callCta: string;
    whatsappCta: string;
    bookLink: string;
    whatsappDefaultMsg: string;
    imageAlt: string;
    highlights: Array<{label: string; value: string}>;
  };
  servicesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    issuesHeading: string;
    brandsHeading: string;
    specialistTitle: string;
    specialistSubtitle: string;
    items: ServiceItem[];
  };
  whyChooseSection: {
    kicker: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    items: WhyChooseItem[];
  };
  serviceAreaSection: {
    kicker: string;
    title: string;
    description: string;
    seoParagraph: string;
    selectHint: string;
    localitiesHeading: string;
    popularSearchesHeading: string;
  };
  bookingSection: {
    kicker: string;
    title: string;
    subtitle: string;
    steps: Array<{number: string; title: string; text: string}>;
    directCallLabel: string;
    directCallSub: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      address: string;
      addressPlaceholder: string;
      appliance: string;
      appliancePlaceholder: string;
      problem: string;
      problemPlaceholder: string;
    };
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      addressRequired: string;
      applianceRequired: string;
      problemRequired: string;
    };
    submitButton: string;
    privacyNote: string;
    confirmation: {
      title: string;
      description: string;
      openWhatsAppButton: string;
      newBookingButton: string;
      summaryLabels: {
        name: string;
        phone: string;
        address: string;
        appliance: string;
        problem: string;
      };
    };
  };
  contactSection: {
    kicker: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    phoneAction: string;
    whatsappLabel: string;
    whatsappAction: string;
    locationLabel: string;
    locationValue: string;
    locationSub: string;
  };
  footer: {
    tagline: string;
    quickLinksHeading: string;
    servicesHeading: string;
    contactHeading: string;
    areaLine: string;
    copyright: string;
  };
  floatingWhatsApp: string;
}

export const CONTENT: Record<Language, SiteContent> = {
  en: {
    metaTitle: 'Aditya Service Centre – Appliance Repair in Patna, Bihar',
    brandName: 'Aditya Service Centre',
    nav: {
      services: 'Services',
      whyUs: 'Why Us',
      serviceArea: 'Service Area',
      book: 'Book Service',
      contact: 'Contact',
      bookNowCta: 'Call 8114543446',
    },
    hero: {
      kicker: 'Patna, Bihar · Doorstep Home Appliance Repair',
      headline: 'Reliable home appliance repair service in Patna',
      subheadline:
        'Experienced technicians for AC, refrigerator, washing machine, LED TV, geyser, and microwave oven repair at your doorstep across Patna and nearby areas.',
      callCta: 'Call Now: 8114543446',
      whatsappCta: 'WhatsApp Us',
      bookLink: 'Book a technician online',
      whatsappDefaultMsg:
        'Hello Aditya Service Centre, I need home appliance repair service in Patna.',
      imageAlt:
        'Aditya Service Centre technician inspecting a split air conditioner inside a home in Patna',
      highlights: [
        {label: 'Service Type', value: 'Doorstep Home Visit'},
        {label: 'Coverage', value: 'Patna & Nearby Areas'},
        {label: 'Appliances', value: '6 Core Categories'},
        {label: 'Languages', value: 'Hindi & English Support'},
      ],
    },
    servicesSection: {
      kicker: 'Our Services',
      title: 'Appliance repair handled at your home',
      subtitle:
        'Practical inspection, clear explanation of the fault, and dependable repair for everyday household appliances in Patna.',
      issuesHeading: 'Common issues serviced',
      brandsHeading: 'Brands serviced',
      specialistTitle: 'Water heating & kitchen appliances',
      specialistSubtitle:
        'Scheduled home visits across Patna for bathroom geysers and countertop or built-in microwave ovens.',
      items: [
        {
          key: 'ac',
          index: '01',
          image: '/src/assets/images/service_ac_repair_1798398279707.jpg',
          imageAlt: 'Technician cleaning and checking pressure on a split AC indoor unit',
          title: 'AC Repair & Service',
          subtitle: 'Split AC · Window AC · Routine Servicing',
          description:
            'Complete AC repair in Patna including cooling diagnosis, gas refilling check, coil cleaning, water leakage fixes, and installation support.',
          commonIssues: [
            'AC not cooling properly or warm airflow',
            'Water dripping from indoor unit',
            'Unusual noise or frequent tripping',
            'Jet service, filter & coil cleaning',
          ],
          brandsNote: 'LG, Samsung, Voltas, Daikin, Blue Star, Hitachi, Carrier & more',
          ctaLabel: 'Book AC Service',
        },
        {
          key: 'refrigerator',
          index: '02',
          image: '/src/assets/images/service_fridge_repair_1798398279050.jpg',
          imageAlt: 'Modern brushed steel double-door refrigerator in a clean home kitchen',
          title: 'Refrigerator / Fridge Repair',
          subtitle: 'Single Door · Double Door · Side-by-Side',
          description:
            'Dependable fridge repair in Patna, including Whirlpool fridge repair Patna households rely on, along with compressor, thermostat, and cooling repairs.',
          commonIssues: [
            'Fridge or freezer not cooling',
            'Excessive ice buildup or frost issue',
            'Water leaking inside or beneath unit',
            'Door seal, fan motor & thermostat faults',
          ],
          brandsNote: 'Whirlpool, LG, Samsung, Godrej, Haier, Bosch & more',
          ctaLabel: 'Book Fridge Repair',
        },
        {
          key: 'washing-machine',
          index: '03',
          image: '/src/assets/images/service_washing_machine_1798398277217.jpg',
          imageAlt: 'Modern front-load washing machine in a bright utility room',
          title: 'Washing Machine Repair',
          subtitle: 'Front Load · Top Load · Semi-Automatic',
          description:
            'Specialized LG washing machine repair Patna, Samsung washing machine repair Patna, and IFB washing machine repair Patna with doorstep diagnostics.',
          commonIssues: [
            'Drum not spinning or draining water',
            'Heavy vibration or loud spin noise',
            'Error codes, power & PCB faults',
            'Inlet valve, belt & door lock replacement',
          ],
          brandsNote: 'LG, Samsung, IFB, Whirlpool, Bosch, Godrej & more',
          ctaLabel: 'Book Washer Repair',
        },
        {
          key: 'led-tv',
          index: '04',
          image: '/src/assets/images/service_led_tv_repair_1798398279746.jpg',
          imageAlt: 'Technician checking diagnostics on a sleek wall-mounted LED television',
          title: 'LED TV Repair',
          subtitle: 'LED · LCD · Smart TV Diagnostics',
          description:
            'Safe, careful LED TV repair Patna homes can call for power supply problems, backlight faults, sound issues, and screen signal troubleshooting.',
          commonIssues: [
            'TV not turning on or standby loop',
            'Audio working but no picture display',
            'Dim screen, lines or backlight failure',
            'HDMI port, motherboard & speaker faults',
          ],
          brandsNote: 'Samsung, LG, Sony, Mi, TCL, Panasonic, OnePlus & more',
          ctaLabel: 'Book TV Repair',
        },
        {
          key: 'geyser',
          index: '05',
          image: '/src/assets/images/service_geyser_repair_1798399980775.jpg',
          imageAlt: 'Technician checking heating element and electrical connections on a wall-mounted electric water geyser with a multimeter',
          title: 'Geyser Repair',
          subtitle: 'Electric Storage · Instant Water Heaters',
          description:
            'Prompt geyser repair Patna service for water heating elements, thermostat cut-off problems, leakage inspection, and electrical safety checks.',
          commonIssues: [
            'Water not heating or heating too slowly',
            'Power tripping when geyser is switched on',
            'Water seepage around pipe joints or tank',
            'Thermostat & heating element replacement',
          ],
          brandsNote: 'Bajaj, Havells, AO Smith, Crompton, Racold, V-Guard & more',
          ctaLabel: 'Book Geyser Repair',
        },
        {
          key: 'microwave',
          index: '06',
          image: '/src/assets/images/service_microwave_repair_1798399978636.jpg',
          imageAlt: 'Technician testing internal components of an open microwave oven on a service workbench with a multimeter',
          title: 'Microwave Oven Repair',
          subtitle: 'Solo · Grill · Convection Ovens',
          description:
            'Careful microwave repair Patna doorstep service addressing no-heating faults, sparking inside the cavity, touchpad issues, and turntable repairs.',
          commonIssues: [
            'Runs normally but does not heat food',
            'Sparking inside cavity or burning smell',
            'Touch panel buttons not responding',
            'Turntable plate stopped rotating',
          ],
          brandsNote: 'IFB, LG, Samsung, Whirlpool, Bajaj, Panasonic & more',
          ctaLabel: 'Book Microwave Repair',
        },
      ],
    },
    whyChooseSection: {
      kicker: 'Why Choose Us',
      title: 'Straightforward service you can count on',
      subtitle:
        'We focus on careful diagnosis, respectful home visits, and clear communication without unnecessary promises.',
      imageAlt: 'Organized diagnostic multimeter, brass manifold gauge, and insulated repair tools',
      items: [
        {
          index: '01',
          title: 'Home Service',
          description:
            'Technicians visit your residence across Patna so you do not have to haul heavy appliances to a workshop.',
        },
        {
          index: '02',
          title: 'Experienced Technicians',
          description:
            'Hands-on familiarity with Indian and global appliance models across split ACs, refrigerators, washing machines, TVs, geysers, and microwaves.',
        },
        {
          index: '03',
          title: 'Reliable Repair Service',
          description:
            'We identify the actual fault first and explain the required repair clearly before proceeding with the work.',
        },
        {
          index: '04',
          title: 'Easy Booking',
          description:
            'Book in under a minute by phone call or directly on WhatsApp by sending your address and appliance issue.',
        },
        {
          index: '05',
          title: 'Customer Support',
          description:
            'Direct phone and WhatsApp coordination in both Hindi and English before and during your service visit.',
        },
      ],
    },
    serviceAreaSection: {
      kicker: 'Service Area',
      title: 'Covering entire Patna and nearby areas',
      description:
        'Aditya Service Centre provides doorstep appliance repair across residential colonies, apartments, and nearby townships around Patna, Bihar.',
      seoParagraph:
        'Whether you need AC repair in Patna during peak summer, fridge repair in Patna including Whirlpool fridge repair Patna, washing machine repair in Patna for LG, Samsung, and IFB models, or LED TV repair, geyser repair, and microwave repair in Patna, our service coverage reaches your neighborhood directly. Select your area below to pre-fill the booking form.',
      selectHint: 'Tap an area to pre-fill your address in the booking form',
      localitiesHeading: 'Patna localities & nearby areas served',
      popularSearchesHeading: 'Repair services people search for in Patna',
    },
    bookingSection: {
      kicker: 'Book a Service',
      title: 'Schedule your doorstep repair on WhatsApp',
      subtitle:
        'Fill in your details below. Submitting opens WhatsApp with your booking message ready to send to Aditya Service Centre (918114543446).',
      steps: [
        {
          number: '1',
          title: 'Enter appliance details',
          text: 'Share your name, mobile number, Patna locality, appliance type, and issue.',
        },
        {
          number: '2',
          title: 'Send on WhatsApp',
          text: 'Your pre-filled booking summary opens directly in WhatsApp to +91 8114543446.',
        },
        {
          number: '3',
          title: 'Confirm visit time',
          text: 'Speak or chat with our team to schedule a convenient home visit in Patna.',
        },
      ],
      directCallLabel: 'Prefer to call directly?',
      directCallSub: 'Speak in Hindi or English for immediate assistance.',
      formTitle: 'Service booking form',
      formSubtitle: 'All fields are required to prepare your WhatsApp booking message.',
      fields: {
        name: 'Customer Name',
        namePlaceholder: 'Enter your full name',
        phone: 'Mobile Number',
        phonePlaceholder: '10-digit mobile number',
        address: 'Address / Area in Patna',
        addressPlaceholder: 'House/flat, lane, landmark & locality in Patna',
        appliance: 'Appliance Type',
        appliancePlaceholder: 'Select appliance',
        problem: 'Problem Description',
        problemPlaceholder: 'Example: LG front-load washing machine not draining water',
      },
      errors: {
        nameRequired: 'Please enter your name.',
        phoneInvalid: 'Please enter a valid 10-digit Indian mobile number.',
        addressRequired: 'Please enter your address or locality in Patna.',
        applianceRequired: 'Please select an appliance type.',
        problemRequired: 'Please briefly describe the appliance problem.',
      },
      submitButton: 'Send Booking on WhatsApp',
      privacyNote: 'Opens WhatsApp with your details addressed to 918114543446.',
      confirmation: {
        title: 'WhatsApp message ready',
        description:
          'We prepared your service booking for Aditya Service Centre. If WhatsApp did not open automatically, click the button below to send your details.',
        openWhatsAppButton: 'Open WhatsApp Now',
        newBookingButton: 'Edit or Book Another',
        summaryLabels: {
          name: 'Name',
          phone: 'Mobile',
          address: 'Address',
          appliance: 'Appliance',
          problem: 'Problem',
        },
      },
    },
    contactSection: {
      kicker: 'Contact Us',
      title: 'Reach Aditya Service Centre',
      subtitle: 'Call or message us directly for home appliance repair anywhere in Patna, Bihar.',
      phoneLabel: 'Phone Number',
      phoneAction: 'Tap to call now',
      whatsappLabel: 'WhatsApp',
      whatsappAction: 'Start WhatsApp chat',
      locationLabel: 'Service Location',
      locationValue: 'Patna, Bihar, India',
      locationSub: 'Doorstep service across Patna & nearby areas',
    },
    footer: {
      tagline:
        'Doorstep home appliance repair across Patna, Bihar for AC, refrigerator, washing machine, LED TV, geyser, and microwave oven.',
      quickLinksHeading: 'Quick Links',
      servicesHeading: 'Services',
      contactHeading: 'Direct Contact',
      areaLine: 'Patna, Bihar, India',
      copyright: '© 2026 Aditya Service Centre. All rights reserved.',
    },
    floatingWhatsApp: 'WhatsApp',
  },
  hi: {
    metaTitle: 'आदित्य सर्विस सेंटर – पटना, बिहार में होम अप्लायंस रिपेयर',
    brandName: 'आदित्य सर्विस सेंटर',
    nav: {
      services: 'सेवाएं',
      whyUs: 'हमें क्यों चुनें',
      serviceArea: 'सेवा क्षेत्र',
      book: 'बुकिंग करें',
      contact: 'संपर्क',
      bookNowCta: 'कॉल: 8114543446',
    },
    hero: {
      kicker: 'पटना, बिहार · घर पर होम अप्लायंस रिपेयर सेवा',
      headline: 'पटना में भरोसेमंद होम अप्लायंस रिपेयर सेवा',
      subheadline:
        'एसी, फ्रिज, वॉशिंग मशीन, एलईडी टीवी, गीजर और माइक्रोवेव ओवन की रिपेयर के लिए पूरे पटना और आसपास के क्षेत्रों में अनुभवी टेक्नीशियन की होम सर्विस।',
      callCta: 'कॉल करें: 8114543446',
      whatsappCta: 'व्हाट्सएप करें',
      bookLink: 'ऑनलाइन टेक्नीशियन बुक करें',
      whatsappDefaultMsg:
        'नमस्ते आदित्य सर्विस सेंटर, मुझे पटना में होम अप्लायंस रिपेयर सर्विस चाहिए।',
      imageAlt: 'पटना के एक घर में स्प्लिट एसी की जांच करते आदित्य सर्विस सेंटर के टेक्नीशियन',
      highlights: [
        {label: 'सेवा प्रकार', value: 'घर पर विज़िट सर्विस'},
        {label: 'सेवा क्षेत्र', value: 'पटना एवं आसपास के क्षेत्र'},
        {label: 'उपकरण', value: '6 प्रमुख होम अप्लायंस'},
        {label: 'भाषा सहयोग', value: 'हिंदी और अंग्रेज़ी'},
      ],
    },
    servicesSection: {
      kicker: 'हमारी सेवाएं',
      title: 'आपके घर पर हर जरूरी उपकरण की मरम्मत',
      subtitle:
        'पटना में घरेलू उपकरणों की सही जांच, खराबी की साफ जानकारी और विश्वसनीय रिपेयर सेवा।',
      issuesHeading: 'सामान्य समस्याएं जिनका समाधान होता है',
      brandsHeading: 'प्रमुख ब्रांड जिनकी सर्विस होती है',
      specialistTitle: 'गीजर और किचन उपकरण रिपेयर',
      specialistSubtitle:
        'पटना में बाथरूम गीजर और माइक्रोवेव ओवन के लिए समय पर होम सर्विस।',
      items: [
        {
          key: 'ac',
          index: '01',
          image: '/src/assets/images/service_ac_repair_1798398279707.jpg',
          imageAlt: 'स्प्लिट एसी इंडोर यूनिट की सफाई और गैस प्रेशर जांच करते टेक्नीशियन',
          title: 'एसी रिपेयर और सर्विस',
          subtitle: 'स्प्लिट एसी · विंडो एसी · नियमित सर्विसिंग',
          description:
            'पटना में कूलिंग की जांच, गैस प्रेशर चेक, कॉइल क्लीनिंग, पानी लीकेज सुधार और इंस्टॉलेशन सहयोग सहित संपूर्ण एसी रिपेयर सेवा।',
          commonIssues: [
            'एसी कूलिंग न करना या गर्म हवा देना',
            'इंडोर यूनिट से पानी टपकना',
            'असामान्य आवाज़ या बार-बार ट्रिप होना',
            'जेट सर्विस, फिल्टर और कॉइल सफाई',
          ],
          brandsNote: 'LG, Samsung, Voltas, Daikin, Blue Star, Hitachi, Carrier और अन्य',
          ctaLabel: 'एसी सर्विस बुक करें',
        },
        {
          key: 'refrigerator',
          index: '02',
          image: '/src/assets/images/service_fridge_repair_1798398279050.jpg',
          imageAlt: 'आधुनिक रसोई में ब्रश्ड स्टील डबल डोर फ्रिज',
          title: 'रेफ्रिजरेटर / फ्रिज रिपेयर',
          subtitle: 'सिंगल डोर · डबल डोर · साइड-बाय-साइड',
          description:
            'पटना में भरोसेमंद फ्रिज रिपेयर, जिसमें Whirlpool फ्रिज रिपेयर सहित कंप्रेसर, थर्मोस्टेट और कूलिंग समस्याओं का समाधान शामिल है।',
          commonIssues: [
            'फ्रिज या फ्रीज़र में कूलिंग न होना',
            'ज्यादा बर्फ जमना या फ्रॉस्ट की समस्या',
            'फ्रिज के अंदर या नीचे पानी लीकेज',
            'डोर रबर, फैन मोटर और थर्मोस्टेट खराबी',
          ],
          brandsNote: 'Whirlpool, LG, Samsung, Godrej, Haier, Bosch और अन्य',
          ctaLabel: 'फ्रिज रिपेयर बुक करें',
        },
        {
          key: 'washing-machine',
          index: '03',
          image: '/src/assets/images/service_washing_machine_1798398277217.jpg',
          imageAlt: 'उजले यूटिलिटी कमरे में फ्रंट-लोड वॉशिंग मशीन',
          title: 'वॉशिंग मशीन रिपेयर',
          subtitle: 'फ्रंट लोड · टॉप लोड · सेमी-ऑटोमैटिक',
          description:
            'पटना में LG, Samsung और IFB वॉशिंग मशीन रिपेयर के साथ सभी प्रमुख ब्रांड्स के लिए घर पर जांच और मरम्मत सेवा।',
          commonIssues: [
            'ड्रम न घूमना या पानी बाहर न निकलना',
            'तेज़ वाइब्रेशन या स्पिन में आवाज़',
            'एरर कोड, पावर और पीसीबी खराबी',
            'इनलेट वाल्व, बेल्ट और डोर लॉक रिपेयर',
          ],
          brandsNote: 'LG, Samsung, IFB, Whirlpool, Bosch, Godrej और अन्य',
          ctaLabel: 'वॉशिंग मशीन बुक करें',
        },
        {
          key: 'led-tv',
          index: '04',
          image: '/src/assets/images/service_led_tv_repair_1798398279746.jpg',
          imageAlt: 'दीवार पर लगे पतले एलईडी टीवी की जांच करते टेक्नीशियन',
          title: 'एलईडी टीवी रिपेयर',
          subtitle: 'LED · LCD · स्मार्ट टीवी जांच',
          description:
            'पटना में एलईडी टीवी की पावर सप्लाई, बैकलाइट, आवाज़ और डिस्प्ले से जुड़ी समस्याओं के लिए सुरक्षित होम रिपेयर सेवा।',
          commonIssues: [
            'टीवी चालू न होना या स्टैंडबाय समस्या',
            'आवाज़ आती है पर स्क्रीन पर तस्वीर न दिखना',
            'धुंधली स्क्रीन, लाइन या बैकलाइट खराबी',
            'HDMI पोर्ट, मदरबोर्ड और स्पीकर समस्या',
          ],
          brandsNote: 'Samsung, LG, Sony, Mi, TCL, Panasonic, OnePlus और अन्य',
          ctaLabel: 'टीवी रिपेयर बुक करें',
        },
        {
          key: 'geyser',
          index: '05',
          image: '/src/assets/images/service_geyser_repair_1798399980775.jpg',
          imageAlt: 'मल्टीमीटर से दीवार पर लगे इलेक्ट्रिक गीजर के हीटिंग एलिमेंट और इलेक्ट्रिकल कनेक्शन की जांच करते टेक्नीशियन',
          title: 'गीजर रिपेयर',
          subtitle: 'इलेक्ट्रिक स्टोरेज · इंस्टेंट वॉटर हीटर',
          description:
            'पटना में गीजर के हीटिंग एलिमेंट, थर्मोस्टेट कट-ऑफ, पानी लीकेज और इलेक्ट्रिकल सेफ्टी की जांच और रिपेयर सेवा।',
          commonIssues: [
            'पानी गर्म न होना या बहुत धीरे गर्म होना',
            'गीजर चालू करने पर एमसीबी ट्रिप होना',
            'पाइप जोड़ या टैंक के पास पानी रिसाव',
            'थर्मोस्टेट और हीटिंग एलिमेंट बदला जाना',
          ],
          brandsNote: 'Bajaj, Havells, AO Smith, Crompton, Racold, V-Guard और अन्य',
          ctaLabel: 'गीजर रिपेयर बुक करें',
        },
        {
          key: 'microwave',
          index: '06',
          image: '/src/assets/images/service_microwave_repair_1798399978636.jpg',
          imageAlt: 'वर्कबेंच पर खुले माइक्रोवेव ओवन के आंतरिक पुर्जों की मल्टीमीटर से जांच करते टेक्नीशियन',
          title: 'माइक्रोवेव ओवन रिपेयर',
          subtitle: 'सोलो · ग्रिल · कन्वेक्शन ओवन',
          description:
            'पटना में खाना गर्म न होना, अंदर स्पार्किंग, टच पैनल समस्या और टर्नटेबल खराबी के लिए माइक्रोवेव ओवन की मरम्मत।',
          commonIssues: [
            'मशीन चलती है लेकिन खाना गर्म नहीं होता',
            'अंदर चिंगारी (स्पार्क) या जलने की गंध',
            'टच पैनल या बटन काम न करना',
            'अंदर घूमने वाली प्लेट रुक जाना',
          ],
          brandsNote: 'IFB, LG, Samsung, Whirlpool, Bajaj, Panasonic और अन्य',
          ctaLabel: 'माइक्रोवेव बुक करें',
        },
      ],
    },
    whyChooseSection: {
      kicker: 'हमें क्यों चुनें',
      title: 'साफ-सुथरी और भरोसेमंद रिपेयर सेवा',
      subtitle:
        'हम बिना किसी बढ़ा-चढ़ाकर किए गए दावे के सही जांच, सम्मानजनक व्यवहार और स्पष्ट जानकारी पर ध्यान देते हैं।',
      imageAlt: 'साफ-सुथरी वर्कबेंच पर रखे मल्टीमीटर, एसी मैनिफोल्ड गेज और रिपेयर टूल्स',
      items: [
        {
          index: '01',
          title: 'होम सर्विस',
          description:
            'टेक्नीशियन सीधे आपके पटना स्थित घर पर आते हैं, ताकि भारी उपकरण कहीं ले जाने की परेशानी न हो।',
        },
        {
          index: '02',
          title: 'अनुभवी टेक्नीशियन',
          description:
            'स्प्लिट एसी, फ्रिज, वॉशिंग मशीन, एलईडी टीवी, गीजर और माइक्रोवेव के विभिन्न ब्रांड और मॉडल का व्यावहारिक अनुभव।',
        },
        {
          index: '03',
          title: 'भरोसेमंद रिपेयर सेवा',
          description:
            'काम शुरू करने से पहले खराबी की सही पहचान कर आपको स्पष्ट रूप से समझाया जाता है।',
        },
        {
          index: '04',
          title: 'आसान बुकिंग',
          description:
            'कॉल करके या सीधे व्हाट्सएप पर अपना पता और समस्या भेजकर तुरंत बुकिंग करें।',
        },
        {
          index: '05',
          title: 'कस्टमर सपोर्ट',
          description:
            'बुकिंग से लेकर विज़िट तक हिंदी और अंग्रेज़ी दोनों भाषाओं में सीधे फोन और व्हाट्सएप सहयोग।',
        },
      ],
    },
    serviceAreaSection: {
      kicker: 'सेवा क्षेत्र',
      title: 'पूरे पटना और आसपास के क्षेत्रों में सेवा',
      description:
        'आदित्य सर्विस सेंटर पटना, बिहार की प्रमुख कॉलोनियों, अपार्टमेंट्स और आसपास के क्षेत्रों में डोरस्टेप होम अप्लायंस रिपेयर सेवा देता है।',
      seoParagraph:
        'पटना में एसी रिपेयर, Whirlpool फ्रिज रिपेयर सहित सभी फ्रिज की मरम्मत, LG, Samsung और IFB वॉशिंग मशीन रिपेयर, एलईडी टीवी रिपेयर, गीजर रिपेयर और माइक्रोवेव रिपेयर के लिए नीचे अपना क्षेत्र चुनें और सीधे बुकिंग फॉर्म भरें।',
      selectHint: 'अपना पता बुकिंग फॉर्म में भरने के लिए क्षेत्र चुनें',
      localitiesHeading: 'पटना के प्रमुख क्षेत्र जहां सेवा उपलब्ध है',
      popularSearchesHeading: 'पटना में प्रमुख रिपेयर सेवाएं',
    },
    bookingSection: {
      kicker: 'सर्विस बुक करें',
      title: 'व्हाट्सएप पर अपनी होम सर्विस बुक करें',
      subtitle:
        'नीचे अपनी जानकारी भरें। सबमिट करने पर आपकी बुकिंग डिटेल सीधे व्हाट्सएप (918114543446) पर खुल जाएगी।',
      steps: [
        {
          number: '1',
          title: 'उपकरण की जानकारी दें',
          text: 'अपना नाम, मोबाइल नंबर, पटना का पता, उपकरण का प्रकार और समस्या लिखें।',
        },
        {
          number: '2',
          title: 'व्हाट्सएप पर भेजें',
          text: 'आपका पूरा बुकिंग संदेश सीधे +91 8114543446 पर खुल जाएगा।',
        },
        {
          number: '3',
          title: 'विज़िट समय तय करें',
          text: 'हमारी टीम से बात कर अपने घर पर सुविधाजनक समय पर विज़िट तय करें।',
        },
      ],
      directCallLabel: 'क्या सीधे कॉल करना चाहते हैं?',
      directCallSub: 'तुरंत सहायता के लिए हिंदी या अंग्रेज़ी में बात करें।',
      formTitle: 'सर्विस बुकिंग फॉर्म',
      formSubtitle: 'व्हाट्सएप बुकिंग संदेश तैयार करने के लिए सभी जानकारी भरें।',
      fields: {
        name: 'ग्राहक का नाम',
        namePlaceholder: 'अपना पूरा नाम लिखें',
        phone: 'मोबाइल नंबर',
        phonePlaceholder: '10 अंकों का मोबाइल नंबर',
        address: 'पता / पटना का क्षेत्र',
        addressPlaceholder: 'मकान/फ्लैट नंबर, गली, पहचान चिन्ह और क्षेत्र',
        appliance: 'उपकरण का प्रकार',
        appliancePlaceholder: 'उपकरण चुनें',
        problem: 'समस्या का विवरण',
        problemPlaceholder: 'उदाहरण: LG फ्रंट लोड वॉशिंग मशीन से पानी नहीं निकल रहा',
      },
      errors: {
        nameRequired: 'कृपया अपना नाम दर्ज करें।',
        phoneInvalid: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
        addressRequired: 'कृपया पटना में अपना पता या क्षेत्र दर्ज करें।',
        applianceRequired: 'कृपया उपकरण का प्रकार चुनें।',
        problemRequired: 'कृपया समस्या का संक्षिप्त विवरण लिखें।',
      },
      submitButton: 'व्हाट्सएप पर बुकिंग भेजें',
      privacyNote: 'सबमिट करने पर आपकी जानकारी 918114543446 पर व्हाट्सएप में खुलेगी।',
      confirmation: {
        title: 'व्हाट्सएप संदेश तैयार है',
        description:
          'आदित्य सर्विस सेंटर के लिए आपकी बुकिंग डिटेल तैयार कर दी गई है। अगर व्हाट्सएप अपने आप नहीं खुला, तो नीचे दिए गए बटन पर क्लिक करें।',
        openWhatsAppButton: 'अभी व्हाट्सएप खोलें',
        newBookingButton: 'बदलें या नई बुकिंग करें',
        summaryLabels: {
          name: 'नाम',
          phone: 'मोबाइल',
          address: 'पता',
          appliance: 'उपकरण',
          problem: 'समस्या',
        },
      },
    },
    contactSection: {
      kicker: 'संपर्क करें',
      title: 'आदित्य सर्विस सेंटर से जुड़ें',
      subtitle: 'पटना, बिहार में कहीं भी होम अप्लायंस रिपेयर के लिए सीधे कॉल या व्हाट्सएप करें।',
      phoneLabel: 'फोन नंबर',
      phoneAction: 'कॉल करने के लिए टैप करें',
      whatsappLabel: 'व्हाट्सएप',
      whatsappAction: 'व्हाट्सएप चैट शुरू करें',
      locationLabel: 'सेवा स्थान',
      locationValue: 'पटना, बिहार, भारत',
      locationSub: 'पूरे पटना और आसपास के क्षेत्रों में होम सर्विस',
    },
    footer: {
      tagline:
        'पटना, बिहार में एसी, फ्रिज, वॉशिंग मशीन, एलईडी टीवी, गीजर और माइक्रोवेव ओवन की डोरस्टेप रिपेयर सेवा।',
      quickLinksHeading: 'मुख्य लिंक',
      servicesHeading: 'सेवाएं',
      contactHeading: 'सीधा संपर्क',
      areaLine: 'पटना, बिहार, भारत',
      copyright: '© 2026 आदित्य सर्विस सेंटर। सर्वाधिकार सुरक्षित।',
    },
    floatingWhatsApp: 'व्हाट्सएप',
  },
};
