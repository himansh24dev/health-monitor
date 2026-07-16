export type Language = "en" | "hi";

export const translations = {
  en: {
    common: {
      brandTagline: "Caring For You",
      callNow: "Call Now",
      whatsapp: "WhatsApp",
      enquireNow: "Enquire Now",
      getStarted: "Get Started Today",
    },
    nav: {
      links: ["Services", "Products", "Why Us", "Areas", "Contact"],
      toggleLabel: "Change language",
      languageName: "Hindi",
    },
    hero: {
      badge: "Trusted by 1000+ families across Haryana",
      title: "Care for Your Loved Ones",
      titleAccent: "When They Need It Most",
      description:
        "Professional day care & night care staff for patients and the elderly, plus hospital equipment on rent or purchase - delivered right to your doorstep in Kurukshetra, Karnal, Pehowa, Kaithal and neighbouring areas.",
      primaryCta: "Explore Services",
      secondaryCta: "Contact Us Today",
      trust: ["Verified & Trained Staff", "24/7 Availability", "Local & Trusted"],
      stats: ["Families Served", "Always Available", "Cities Covered", "Years of Trust"],
    },
    services: {
      eyebrow: "Professional Caregiving",
      title: "Our Care Services",
      description:
        "We understand how hard it is to balance life while caring for a sick family member. Our trained, compassionate staff become an extension of your family.",
      mostPopular: "Most Popular",
      footnote: "All caregivers are background-verified, trained, and regularly evaluated.",
      footnoteLink: "Learn why families trust us ->",
      items: [
        {
          badge: "Morning to Evening",
          title: "Day Care Staff",
          description:
            "Our trained daytime caregivers take care of everything so you can focus on work without guilt. Medication reminders, meals, daily hygiene, physiotherapy assistance, and most importantly - warm companionship.",
          features: [
            "Daily hygiene & personal care",
            "Medication management & reminders",
            "Meal preparation & feeding assistance",
            "Physiotherapy support",
            "Companion & engagement activities",
          ],
        },
        {
          badge: "Evening to Morning",
          title: "Night Care Staff",
          description:
            "Peaceful nights for your whole family. Our night caregivers monitor vitals, assist with bathroom trips, handle emergencies, and ensure your loved one sleeps safely - giving you real rest.",
          features: [
            "Continuous nighttime monitoring",
            "Emergency response & alerting",
            "Position changes for bedridden patients",
            "Assistance with bathroom trips",
            "Vital sign checks as needed",
          ],
        },
        {
          badge: "Round the Clock",
          title: "Day & Night Care",
          description:
            "For patients who need continuous attention. Our dedicated shift-based team ensures seamless 24/7 care with regular family updates - because some situations simply can't afford a gap.",
          features: [
            "24/7 uninterrupted coverage",
            "Shift-based professional caregivers",
            "Regular family progress reports",
            "Critical patient monitoring",
            "Coordination with doctors",
          ],
        },
      ],
    },
    products: {
      eyebrow: "Medical Equipment",
      title: "Equipment - On Rent or For Sale",
      description:
        "Hospital-grade equipment delivered and set up at your home. No need to search far - we bring reliable, sanitised equipment right to you.",
      tabs: ["All Equipment", "On Rent", "For Sale"],
      badges: { rent: "On Rent", sale: "For Sale" },
      quote: "Get a Quote",
      footnote: "Need something not listed? Call us - we source and arrange almost any medical equipment.",
      items: [
        {
          name: "Hospital Bed",
          description:
            "Fully adjustable electric & manual hospital beds for home use. Backrest, leg-rest, side rails, and height adjustment for patient comfort.",
        },
        {
          name: "Oxygen Concentrator",
          description:
            "Reliable oxygen concentrators for respiratory patients. Continuous flow, lightweight models - ideal for home and post-surgery recovery.",
        },
        {
          name: "Wheelchair",
          description:
            "Standard and foldable wheelchairs for mobility assistance. Lightweight frames, comfortable seating, and easy maneuverability.",
        },
        {
          name: "Suction Machine",
          description:
            "Portable suction machines for clearing secretions in bedridden or post-surgery patients. Essential for ICU-level home care.",
        },
        {
          name: "Patient Monitor",
          description:
            "Multi-parameter patient monitors tracking SpO2, heart rate, BP, and temperature. Real-time data for home critical care.",
        },
        {
          name: "Medical Equipment Kit",
          description:
            "Comprehensive home care kit - BP monitor, pulse oximeter, thermometer, and basic first-aid supplies. Everything you need in one bundle.",
        },
      ],
    },
    whyUs: {
      eyebrow: "Why VEDROCARE",
      title: "Why Families",
      titleAccent: "Trust Us",
      description:
        "Because when your loved one's health is at stake, you deserve more than a service - you deserve a team that genuinely cares.",
      stats: ["Families Served", "of Trusted Service", "Cities Covered", "Trained Caregivers"],
      reasons: [
        {
          title: "Verified & Trained Staff",
          description:
            "Every caregiver undergoes background checks, skill training, and periodic re-evaluation. You get professionals who are qualified - and deeply caring.",
        },
        {
          title: "24/7 Reachable",
          description:
            "Health emergencies don't follow office hours. Our team is reachable around the clock - for new bookings, urgent requests, or simply to check on your loved one.",
        },
        {
          title: "Transparent & Affordable",
          description:
            "No hidden charges. No surprises. We believe quality healthcare should be accessible - so we keep pricing honest, clear, and fair for every family.",
        },
        {
          title: "Quick Deployment",
          description:
            "We understand urgency. In most cases, we can place a trained caregiver at your home within hours of your first call. Because waiting isn't always an option.",
        },
        {
          title: "Ongoing Support",
          description:
            "From onboarding to daily check-ins, we stay connected with you and your family. Our coordinators ensure every caregiver is performing - and that you're happy.",
        },
        {
          title: "Local & Community-Rooted",
          description:
            "We're from Kurukshetra and we serve our own community. We understand the culture, the language, and the care expectations of families in this region.",
        },
      ],
    },
    areas: {
      eyebrow: "Our Service Areas",
      title: "We're Close to Home",
      description:
        "Rooted in Kurukshetra and expanding across the region - because every family in our neighbourhood deserves access to quality care.",
      hq: "HQ",
      expandingTitle: "Don't see your city? Call us anyway.",
      expandingText:
        "We're actively expanding and often serve areas beyond our listed zones. If you're within 60 km of Kurukshetra, we're likely able to help you.",
      checkArea: "Check Your Area",
      cities: [
        { name: "Kurukshetra", note: "Our Home Base", desc: "Full services available - fastest response times." },
        { name: "Karnal", note: "Nearby City", desc: "Day care, night care, and equipment delivery available." },
        { name: "Pehowa", note: "Nearby Town", desc: "Complete caregiving and equipment services." },
        { name: "Kaithal", note: "Nearby City", desc: "All care services and equipment on rent/sale." },
        { name: "Ambala", note: "Neighbouring Area", desc: "Available on request - call to confirm availability." },
        { name: "Thanesar", note: "Kurukshetra District", desc: "Fully covered - same-day service available." },
      ],
    },
    testimonials: {
      eyebrow: "Real Stories, Real Families",
      title: "What Families Are Saying",
      description:
        "The best measure of our work is the peace of mind we bring to the families we serve. Here's what some of them have shared.",
      join: "Join hundreds of families across Haryana who trust VEDROCARE.",
      items: [
        {
          name: "Sunita Sharma",
          relation: "Daughter of patient",
          text: "My father had a paralysis attack and we were completely lost. VEDROCARE arranged a trained night-care attendant within the same evening. The caregiver was so patient and kind - it felt like she genuinely cared for him, not just doing a job. I can sleep at night now. I cannot thank them enough.",
        },
        {
          name: "Ramesh Verma",
          relation: "Son of elderly parent",
          text: "We hired a day-care attendant for my 80-year-old mother when I had to travel for work. The staff was professional, well-trained, and my mother actually enjoyed the company. The hospital bed they provided on rent was also top quality. Highly recommend VEDROCARE to anyone in the region.",
        },
        {
          name: "Priya Goyal",
          relation: "Wife of patient",
          text: "My husband needed an oxygen concentrator urgently after his surgery. VEDROCARE delivered and set it up within hours of my call. Their team explained everything clearly and was available on the phone whenever I had questions. Transparent pricing, no hidden costs. Truly a reliable service.",
        },
        {
          name: "Harish Garg",
          relation: "Family of elderly patient",
          text: "We tried two other services before VEDROCARE and the difference is night and day. Their caregivers are actually trained - not just random attendants. The coordinator stays in touch and follows up regularly. For anyone in Kaithal looking for home care, this is the one to call.",
        },
      ],
    },
    contact: {
      eyebrow: "Get In Touch",
      title: "We're Here When You Need Us",
      description:
        "Don't wait - every hour matters when a loved one needs care. Reach out and we'll respond as quickly as possible.",
      neverCloseTitle: "We Never Close",
      neverCloseText:
        "Our team is reachable 24 hours a day, 7 days a week - including weekends and holidays. Because health emergencies don't wait.",
      formTitle: "Send us a message",
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Ramesh Sharma",
      phoneLabel: "Phone Number",
      serviceLabel: "Service Required",
      servicePlaceholder: "Select a service...",
      messageLabel: "Message / Details",
      messagePlaceholder:
        "Tell us about the patient, their condition, care duration needed, or any other details...",
      sending: "Sending...",
      send: "Send Message",
      urgentPrefix: "For urgent care, call directly at",
      successTitle: "Message Received!",
      successText:
        "Thank you for reaching out. Our team will contact you very shortly. For urgent needs, please call us directly.",
      info: [
        { label: "Call Us", value: "+91 81689 43407", sub: "Available 24 hours, 7 days" },
        { label: "WhatsApp", value: "Chat on WhatsApp", sub: "Quick responses guaranteed" },
        { label: "Email", value: "nvnsharmaji@gmail.com", sub: "We reply within a few hours" },
        { label: "Based In", value: "Kurukshetra, Haryana", sub: "Serving 4+ cities nearby" },
      ],
      serviceOptions: [
        "Day Care Staff",
        "Night Care Staff",
        "Day & Night Care",
        "Hospital Bed (Rent/Sale)",
        "Oxygen Concentrator (Rent/Sale)",
        "Wheelchair (Rent/Sale)",
        "Other Equipment",
        "Other / General Enquiry",
      ],
    },
    footer: {
      ctaTitle: "Need care today?",
      ctaText: "Our team is available 24/7 - don't hesitate to call.",
      description:
        "Professional home healthcare services in Kurukshetra and neighbouring districts. Trusted by over 1000 families since our founding.",
      quickLinksTitle: "Quick Links",
      areasTitle: "Service Areas",
      servicesTitle: "Our Services",
      services: ["Day Care Staff", "Night Care Staff", "24/7 Care", "Equipment Rental", "Equipment Sale"],
      availabilityText: "Available 24 hours a day, 365 days a year.",
      availableNow: "Available Right Now",
      copyrightSuffix: "All rights reserved. Serving Haryana with compassionate care.",
      backToTop: "Back to Top",
      quickLinks: [
        "Day Care Staff",
        "Night Care Staff",
        "Day & Night Care",
        "Hospital Equipment",
        "Why Choose Us",
        "Contact Us",
      ],
    },
  },
  hi: {
    common: {
      brandTagline: "आपकी देखभाल में साथ",
      callNow: "अभी कॉल करें",
      whatsapp: "WhatsApp",
      enquireNow: "पूछताछ करें",
      getStarted: "आज ही शुरू करें",
    },
    nav: {
      links: ["सेवाएं", "उपकरण", "क्यों हम", "क्षेत्र", "संपर्क"],
      toggleLabel: "भाषा बदलें",
      languageName: "English",
    },
    hero: {
      badge: "हरियाणा के 1000+ परिवारों का भरोसा",
      title: "अपनों की देखभाल",
      titleAccent: "जब उन्हें सबसे ज्यादा जरूरत हो",
      description:
        "मरीजों और बुजुर्गों के लिए प्रोफेशनल डे केयर और नाइट केयर स्टाफ, साथ ही हॉस्पिटल उपकरण किराए पर या खरीदने के लिए - कुरुक्षेत्र, करनाल, पेहोवा, कैथल और आस-पास के क्षेत्रों में आपके घर तक।",
      primaryCta: "सेवाएं देखें",
      secondaryCta: "आज ही संपर्क करें",
      trust: ["सत्यापित और प्रशिक्षित स्टाफ", "24/7 उपलब्धता", "स्थानीय और भरोसेमंद"],
      stats: ["परिवारों की सेवा", "हमेशा उपलब्ध", "शहरों में सेवा", "भरोसे के साल"],
    },
    services: {
      eyebrow: "प्रोफेशनल केयरगिविंग",
      title: "हमारी देखभाल सेवाएं",
      description:
        "हम समझते हैं कि बीमार परिवारजन की देखभाल के साथ रोजमर्रा की जिम्मेदारियां संभालना कितना कठिन होता है। हमारा प्रशिक्षित और संवेदनशील स्टाफ आपके परिवार का हिस्सा बनकर सेवा करता है।",
      mostPopular: "सबसे लोकप्रिय",
      footnote: "सभी केयरगिवर्स की पृष्ठभूमि जांच, प्रशिक्षण और नियमित मूल्यांकन किया जाता है।",
      footnoteLink: "जानें परिवार हम पर भरोसा क्यों करते हैं ->",
      items: [
        {
          badge: "सुबह से शाम",
          title: "डे केयर स्टाफ",
          description:
            "हमारे प्रशिक्षित दिन के केयरगिवर्स दवा याद दिलाना, भोजन, रोजाना सफाई, फिजियोथेरेपी सहायता और अपनापन भरी संगति जैसी जरूरतों का ध्यान रखते हैं, ताकि आप निश्चिंत होकर अपने काम पर ध्यान दे सकें।",
          features: [
            "दैनिक सफाई और व्यक्तिगत देखभाल",
            "दवा प्रबंधन और रिमाइंडर",
            "भोजन तैयार करना और खिलाने में सहायता",
            "फिजियोथेरेपी में सहयोग",
            "साथ और जुड़ाव वाली गतिविधियां",
          ],
        },
        {
          badge: "शाम से सुबह",
          title: "नाइट केयर स्टाफ",
          description:
            "पूरे परिवार के लिए शांत रातें। हमारे नाइट केयरगिवर्स वाइटल्स देखते हैं, बाथरूम जाने में सहायता करते हैं, आपात स्थिति संभालते हैं और आपके प्रियजन की सुरक्षित नींद का ध्यान रखते हैं।",
          features: [
            "रातभर लगातार निगरानी",
            "आपात प्रतिक्रिया और सूचना",
            "बेडरिडन मरीजों की पोजिशन बदलना",
            "बाथरूम जाने में सहायता",
            "जरूरत के अनुसार वाइटल्स जांच",
          ],
        },
        {
          badge: "चौबीसों घंटे",
          title: "डे और नाइट केयर",
          description:
            "जिन मरीजों को लगातार ध्यान की जरूरत होती है, उनके लिए हमारी शिफ्ट-आधारित टीम 24/7 बिना रुकावट देखभाल और परिवार को नियमित अपडेट देती है।",
          features: [
            "24/7 बिना रुकावट कवरेज",
            "शिफ्ट-आधारित प्रोफेशनल केयरगिवर्स",
            "परिवार को नियमित प्रोग्रेस रिपोर्ट",
            "गंभीर मरीजों की निगरानी",
            "डॉक्टरों के साथ समन्वय",
          ],
        },
      ],
    },
    products: {
      eyebrow: "मेडिकल उपकरण",
      title: "उपकरण - किराए पर या खरीदने के लिए",
      description:
        "हॉस्पिटल-ग्रेड उपकरण आपके घर पर डिलीवर और सेटअप किए जाते हैं। दूर खोजने की जरूरत नहीं - हम भरोसेमंद और साफ-सैनिटाइज्ड उपकरण सीधे आपके पास लाते हैं।",
      tabs: ["सभी उपकरण", "किराए पर", "खरीदें"],
      badges: { rent: "किराए पर", sale: "खरीदें" },
      quote: "रेट पूछें",
      footnote: "जो उपकरण यहां नहीं दिख रहा? हमें कॉल करें - हम लगभग हर मेडिकल उपकरण अरेंज कर सकते हैं।",
      items: [
        {
          name: "हॉस्पिटल बेड",
          description:
            "घर के उपयोग के लिए पूरी तरह एडजस्टेबल इलेक्ट्रिक और मैनुअल हॉस्पिटल बेड। बैकरेस्ट, लेग-रेस्ट, साइड रेल और ऊंचाई एडजस्टमेंट के साथ।",
        },
        {
          name: "ऑक्सीजन कंसंट्रेटर",
          description:
            "सांस संबंधी मरीजों के लिए भरोसेमंद ऑक्सीजन कंसंट्रेटर। कंटिन्यूअस फ्लो और हल्के मॉडल - होम केयर और सर्जरी के बाद रिकवरी के लिए उपयुक्त।",
        },
        {
          name: "व्हीलचेयर",
          description:
            "मोबिलिटी सहायता के लिए स्टैंडर्ड और फोल्डेबल व्हीलचेयर। हल्का फ्रेम, आरामदायक सीटिंग और आसान मूवमेंट।",
        },
        {
          name: "सक्शन मशीन",
          description:
            "बेडरिडन या सर्जरी के बाद मरीजों में स्राव साफ करने के लिए पोर्टेबल सक्शन मशीन। घर पर ICU-स्तर की देखभाल के लिए जरूरी।",
        },
        {
          name: "पेशेंट मॉनिटर",
          description:
            "SpO2, हार्ट रेट, BP और तापमान ट्रैक करने वाले मल्टी-पैरामीटर मॉनिटर। घर पर क्रिटिकल केयर के लिए रियल-टाइम जानकारी।",
        },
        {
          name: "मेडिकल उपकरण किट",
          description:
            "BP मॉनिटर, पल्स ऑक्सीमीटर, थर्मामीटर और बेसिक फर्स्ट-एड सामान के साथ पूरा होम केयर किट। एक ही पैक में जरूरी चीजें।",
        },
      ],
    },
    whyUs: {
      eyebrow: "क्यों VEDROCARE",
      title: "परिवार हम पर",
      titleAccent: "भरोसा क्यों करते हैं",
      description:
        "जब बात आपके प्रियजन के स्वास्थ्य की हो, तो आपको सिर्फ सेवा नहीं बल्कि एक ऐसी टीम चाहिए जो सच में परवाह करे।",
      stats: ["परिवारों की सेवा", "भरोसेमंद सेवा", "शहरों में सेवा", "प्रशिक्षित केयरगिवर्स"],
      reasons: [
        {
          title: "सत्यापित और प्रशिक्षित स्टाफ",
          description:
            "हर केयरगिवर की पृष्ठभूमि जांच, स्किल ट्रेनिंग और समय-समय पर मूल्यांकन होता है। आपको योग्य और संवेदनशील प्रोफेशनल मिलते हैं।",
        },
        {
          title: "24/7 संपर्क योग्य",
          description:
            "स्वास्थ्य संबंधी जरूरतें समय देखकर नहीं आतीं। नई बुकिंग, तुरंत सहायता या मरीज की जानकारी के लिए हमारी टीम हर समय उपलब्ध रहती है।",
        },
        {
          title: "स्पष्ट और किफायती",
          description:
            "कोई छुपे हुए शुल्क नहीं। हम मानते हैं कि अच्छी हेल्थकेयर हर परिवार तक पहुंचे, इसलिए हमारी कीमतें साफ, ईमानदार और उचित रहती हैं।",
        },
        {
          title: "जल्दी व्यवस्था",
          description:
            "हम तत्काल जरूरत समझते हैं। ज्यादातर मामलों में पहली कॉल के कुछ घंटों के भीतर प्रशिक्षित केयरगिवर आपके घर भेज सकते हैं।",
        },
        {
          title: "लगातार सपोर्ट",
          description:
            "ऑनबोर्डिंग से लेकर डेली चेक-इन तक, हम परिवार से जुड़े रहते हैं। हमारे कोऑर्डिनेटर सेवा की गुणवत्ता और आपकी संतुष्टि सुनिश्चित करते हैं।",
        },
        {
          title: "स्थानीय और समुदाय से जुड़ा",
          description:
            "हम कुरुक्षेत्र से हैं और अपने ही समुदाय की सेवा करते हैं। हम यहां के परिवारों की भाषा, संस्कृति और देखभाल की अपेक्षाओं को समझते हैं।",
        },
      ],
    },
    areas: {
      eyebrow: "हमारे सेवा क्षेत्र",
      title: "हम आपके पास हैं",
      description:
        "कुरुक्षेत्र से जुड़े होकर हम आस-पास के क्षेत्रों में सेवा बढ़ा रहे हैं, ताकि हर परिवार को अच्छी देखभाल आसानी से मिल सके।",
      hq: "मुख्य",
      expandingTitle: "आपका शहर नहीं दिख रहा? फिर भी कॉल करें।",
      expandingText:
        "हम लगातार विस्तार कर रहे हैं और कई बार सूची से बाहर के क्षेत्रों में भी सेवा देते हैं। अगर आप कुरुक्षेत्र से 60 किमी के भीतर हैं, तो संभव है हम आपकी मदद कर सकें।",
      checkArea: "अपना क्षेत्र पूछें",
      cities: [
        { name: "कुरुक्षेत्र", note: "हमारा मुख्य क्षेत्र", desc: "पूरी सेवाएं उपलब्ध - सबसे तेज प्रतिक्रिया।" },
        { name: "करनाल", note: "नजदीकी शहर", desc: "डे केयर, नाइट केयर और उपकरण डिलीवरी उपलब्ध।" },
        { name: "पेहोवा", note: "नजदीकी कस्बा", desc: "पूर्ण देखभाल और उपकरण सेवाएं।" },
        { name: "कैथल", note: "नजदीकी शहर", desc: "सभी केयर सेवाएं और उपकरण किराए/खरीद पर।" },
        { name: "अंबाला", note: "पड़ोसी क्षेत्र", desc: "अनुरोध पर उपलब्ध - उपलब्धता की पुष्टि के लिए कॉल करें।" },
        { name: "थानेसर", note: "कुरुक्षेत्र जिला", desc: "पूरी तरह कवर - उसी दिन सेवा उपलब्ध।" },
      ],
    },
    testimonials: {
      eyebrow: "सच्चे अनुभव, सच्चे परिवार",
      title: "परिवार क्या कहते हैं",
      description:
        "हमारे काम की सबसे अच्छी पहचान वह सुकून है जो हम परिवारों को देते हैं। यहां कुछ परिवारों के अनुभव हैं।",
      join: "हरियाणा के सैकड़ों परिवार VEDROCARE पर भरोसा करते हैं।",
      items: [
        {
          name: "सुनीता शर्मा",
          relation: "मरीज की बेटी",
          text: "मेरे पिता को पैरालिसिस अटैक आया था और हम बहुत परेशान थे। VEDROCARE ने उसी शाम प्रशिक्षित नाइट-केयर अटेंडेंट की व्यवस्था कर दी। केयरगिवर बहुत धैर्यवान और संवेदनशील थीं। अब मैं रात को चैन से सो पाती हूं।",
        },
        {
          name: "रमेश वर्मा",
          relation: "बुजुर्ग माता के बेटे",
          text: "काम के कारण बाहर जाना था, इसलिए हमने अपनी 80 साल की मां के लिए डे-केयर अटेंडेंट रखा। स्टाफ प्रोफेशनल और प्रशिक्षित था, और मां को उनका साथ अच्छा लगा। किराए का हॉस्पिटल बेड भी अच्छी क्वालिटी का था।",
        },
        {
          name: "प्रिया गोयल",
          relation: "मरीज की पत्नी",
          text: "मेरे पति को सर्जरी के बाद तुरंत ऑक्सीजन कंसंट्रेटर चाहिए था। VEDROCARE ने कुछ ही घंटों में डिलीवरी और सेटअप कर दिया। टीम ने सब कुछ साफ समझाया और फोन पर हमेशा उपलब्ध रही।",
        },
        {
          name: "हरीश गर्ग",
          relation: "बुजुर्ग मरीज का परिवार",
          text: "हमने इससे पहले दो सेवाएं आजमाई थीं, लेकिन VEDROCARE का अनुभव बिल्कुल अलग रहा। इनके केयरगिवर्स सच में प्रशिक्षित हैं और कोऑर्डिनेटर नियमित फॉलो-अप करते हैं।",
        },
      ],
    },
    contact: {
      eyebrow: "संपर्क करें",
      title: "जरूरत के समय हम आपके साथ हैं",
      description:
        "इंतजार न करें - जब किसी अपने को देखभाल की जरूरत हो, तो हर घंटा महत्वपूर्ण होता है। हमें संपर्क करें, हम जल्द से जल्द जवाब देंगे।",
      neverCloseTitle: "हम कभी बंद नहीं होते",
      neverCloseText:
        "हमारी टीम 24 घंटे, 7 दिन उपलब्ध रहती है - वीकेंड और छुट्टियों में भी। क्योंकि स्वास्थ्य संबंधी जरूरतें इंतजार नहीं करतीं।",
      formTitle: "हमें संदेश भेजें",
      nameLabel: "आपका नाम",
      namePlaceholder: "जैसे रमेश शर्मा",
      phoneLabel: "फोन नंबर",
      serviceLabel: "जरूरी सेवा",
      servicePlaceholder: "सेवा चुनें...",
      messageLabel: "संदेश / विवरण",
      messagePlaceholder:
        "मरीज, उनकी स्थिति, देखभाल की अवधि या कोई अन्य जानकारी हमें बताएं...",
      sending: "भेज रहे हैं...",
      send: "संदेश भेजें",
      urgentPrefix: "तुरंत देखभाल के लिए सीधे कॉल करें",
      successTitle: "संदेश मिल गया!",
      successText:
        "संपर्क करने के लिए धन्यवाद। हमारी टीम जल्द ही आपसे संपर्क करेगी। तत्काल जरूरत हो तो कृपया सीधे कॉल करें।",
      info: [
        { label: "कॉल करें", value: "+91 81689 43407", sub: "24 घंटे, 7 दिन उपलब्ध" },
        { label: "WhatsApp", value: "WhatsApp पर चैट करें", sub: "जल्दी जवाब की गारंटी" },
        { label: "ईमेल", value: "nvnsharmaji@gmail.com", sub: "हम कुछ घंटों में जवाब देते हैं" },
        { label: "हमारा आधार", value: "कुरुक्षेत्र, हरियाणा", sub: "नजदीक के 4+ शहरों में सेवा" },
      ],
      serviceOptions: [
        "डे केयर स्टाफ",
        "नाइट केयर स्टाफ",
        "डे और नाइट केयर",
        "हॉस्पिटल बेड (किराया/खरीद)",
        "ऑक्सीजन कंसंट्रेटर (किराया/खरीद)",
        "व्हीलचेयर (किराया/खरीद)",
        "अन्य उपकरण",
        "अन्य / सामान्य पूछताछ",
      ],
    },
    footer: {
      ctaTitle: "आज देखभाल चाहिए?",
      ctaText: "हमारी टीम 24/7 उपलब्ध है - कॉल करने में संकोच न करें।",
      description:
        "कुरुक्षेत्र और आस-पास के जिलों में प्रोफेशनल होम हेल्थकेयर सेवाएं। शुरुआत से अब तक 1000+ परिवारों का भरोसा।",
      quickLinksTitle: "त्वरित लिंक",
      areasTitle: "सेवा क्षेत्र",
      servicesTitle: "हमारी सेवाएं",
      services: ["डे केयर स्टाफ", "नाइट केयर स्टाफ", "24/7 केयर", "उपकरण किराया", "उपकरण बिक्री"],
      availabilityText: "दिन के 24 घंटे, साल के 365 दिन उपलब्ध।",
      availableNow: "अभी उपलब्ध",
      copyrightSuffix: "सर्वाधिकार सुरक्षित। हरियाणा में संवेदनशील देखभाल के साथ सेवा।",
      backToTop: "ऊपर जाएं",
      quickLinks: [
        "डे केयर स्टाफ",
        "नाइट केयर स्टाफ",
        "डे और नाइट केयर",
        "हॉस्पिटल उपकरण",
        "हमें क्यों चुनें",
        "संपर्क करें",
      ],
    },
  },
} as const;
