export const TEMPLATE_LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "hi", label: "Hindi (हिन्दी)" },
  { value: "mr", label: "Marathi (मराठी)" },
  { value: "hinglish", label: "Hinglish" }
];

export const PROJECT_TEMPLATES = {
  general: {
    id: "general", label: "General / Not sure", description: "A safe starting point when the project category is unclear.",
    hints: [],
    questions: [
      ["outcome", "What outcome should this project achieve, and how will success be measured?"],
      ["audience", "Who are the primary users or audience?"],
      ["scope", "What is included in the first release, and what is explicitly out of scope?"],
      ["deadline", "What is the target delivery date and time zone?"],
      ["approval", "Who reviews and approves the final work?"]
    ],
    deliverables: ["List the agreed deliverables and handover format."],
    dependencies: ["Identify client inputs, access, approvals and external dependencies."],
    acceptance: ["Define observable checks that make the work complete."]
  },
  website: {
    id: "website", label: "Website / E-commerce", description: "Pages, content, hosting, responsive behaviour and conversion flows.",
    hints: ["website", "web page", "webpage", "e-commerce", "ecommerce", "shop", "landing page", "वेबसाइट", "वेब साइट", "site banana", "website banana"],
    questions: [
      ["pages", "Which pages and page types are required for launch?"],
      ["responsive", "Which mobile, tablet and desktop breakpoints and browsers must be supported?"],
      ["content", "Who supplies approved copy, images, branding and product data, and by when?"],
      ["cms", "Is a CMS required, and who will manage content after handover?"],
      ["integrations", "Are forms, payments, checkout, analytics or third-party integrations required?"],
      ["hosting", "Who provides the domain, hosting account, SSL and deployment access?"],
      ["seo", "Are SEO, accessibility or performance targets required?"]
    ],
    deliverables: ["Page inventory and responsive page designs.", "Working site, content handover and deployment notes."],
    dependencies: ["Approved copy, imagery, brand assets, domain and integration credentials."],
    acceptance: ["Test every agreed page and primary user flow on agreed browsers and screen sizes."]
  },
  mobile: {
    id: "mobile", label: "Mobile application", description: "Platform coverage, device support, app flows, permissions and release.",
    hints: ["mobile app", "ios", "android", "iphone", "ipad", "play store", "app store", "मोबाइल ऐप", "मोबाईल अॅप", "ऐप बनाना", "app banana"],
    questions: [
      ["platforms", "Is the app for iOS, Android or both, and what minimum OS versions are supported?"],
      ["devices", "Which phone and tablet sizes or device classes must be supported?"],
      ["accounts", "Is sign-in required, and which authentication methods are allowed?"],
      ["offline", "Which features must work offline, and how should data sync afterward?"],
      ["permissions", "Does the app need camera, location, contacts, notifications or other permissions?"],
      ["release", "Who owns the Apple / Google developer accounts and store submission?"],
      ["backend", "Which backend, APIs and analytics services does the app depend on?"]
    ],
    deliverables: ["Platform-specific builds and documented release steps.", "Source code, test notes and app-store handover materials."],
    dependencies: ["Developer-account access, API environments, test devices and store assets."],
    acceptance: ["Test critical flows on the agreed OS versions and representative devices."]
  },
  api: {
    id: "api", label: "API / Backend", description: "Contracts, consumers, security, operations and deployment requirements.",
    hints: ["api", "backend", "endpoint", "rest", "graphql", "database", "microservice", "webhook", "बैकएंड", "बॅकएंड"],
    questions: [
      ["consumers", "Which applications or teams consume this API?"],
      ["endpoints", "What endpoints, methods, request fields and response contracts are required?"],
      ["auth", "What authentication and authorization model is required?"],
      ["data", "What database, data-retention and migration requirements apply?"],
      ["limits", "What rate limits, throughput and payload-size limits are expected?"],
      ["operations", "What uptime, monitoring, logging and alerting expectations apply?"],
      ["deployment", "Which environments, hosting platform and release process should be used?"]
    ],
    deliverables: ["API contract, implementation, deployment configuration and integration notes.", "Runnable tests and example requests / responses."],
    dependencies: ["Credentials, consumer details, infrastructure access and data definitions."],
    acceptance: ["Verify contract tests, authentication, error handling and agreed performance thresholds."]
  },
  uiux: {
    id: "uiux", label: "UI/UX design", description: "Users, journeys, design system, prototypes and developer handoff.",
    hints: ["ui/ux", "ui ux", "figma", "wireframe", "prototype", "user journey", "design system", "डिज़ाइन", "डिझाइन", "design banana"],
    questions: [
      ["users", "Who are the target users, and what user needs should the design address?"],
      ["journeys", "Which user journeys and key screens must be designed?"],
      ["references", "Are there brand guidelines, reference products or visual constraints?"],
      ["system", "Is there an existing design system, component library or typography palette?"],
      ["states", "Which loading, empty, error, success and responsive states are required?"],
      ["accessibility", "What accessibility standard and contrast expectations should be followed?"],
      ["handoff", "What prototype fidelity, source files and developer handoff details are expected?"]
    ],
    deliverables: ["User flows, wireframes, high-fidelity screens and clickable prototype as agreed.", "Organised source file and developer handoff specifications."],
    dependencies: ["Brand assets, product requirements, user research and stakeholder review access."],
    acceptance: ["Review agreed journeys, screen states, responsive layouts and accessibility criteria."]
  }
};

const TRANSLATIONS = {
  hi: {
    "What outcome should this project achieve, and how will success be measured?": "इस प्रोजेक्ट से क्या परिणाम चाहिए और सफलता को कैसे मापा जाएगा?",
    "Who are the primary users or audience?": "इस प्रोजेक्ट के मुख्य उपयोगकर्ता या दर्शक कौन हैं?",
    "What is included in the first release, and what is explicitly out of scope?": "पहले रिलीज़ में क्या शामिल होगा और क्या स्पष्ट रूप से शामिल नहीं होगा?",
    "What is the target delivery date and time zone?": "डिलीवरी की तय तारीख, समय और टाइम ज़ोन क्या है?",
    "Who reviews and approves the final work?": "अंतिम काम की समीक्षा और मंज़ूरी कौन देगा?",
    "Which pages and page types are required for launch?": "लॉन्च के लिए कौन-कौन से पेज और पेज प्रकार चाहिए?",
    "Which mobile, tablet and desktop breakpoints and browsers must be supported?": "किन मोबाइल, टैबलेट और डेस्कटॉप स्क्रीन आकारों तथा ब्राउज़र को सपोर्ट करना है?",
    "Who supplies approved copy, images, branding and product data, and by when?": "स्वीकृत टेक्स्ट, इमेज, ब्रांडिंग और प्रोडक्ट डेटा कौन देगा और कब तक?",
    "Is a CMS required, and who will manage content after handover?": "क्या CMS चाहिए और हैंडओवर के बाद कंटेंट कौन मैनेज करेगा?",
    "Are forms, payments, checkout, analytics or third-party integrations required?": "क्या फॉर्म, पेमेंट, चेकआउट, एनालिटिक्स या थर्ड-पार्टी इंटीग्रेशन चाहिए?",
    "Who provides the domain, hosting account, SSL and deployment access?": "डोमेन, होस्टिंग अकाउंट, SSL और डिप्लॉयमेंट एक्सेस कौन देगा?",
    "Are SEO, accessibility or performance targets required?": "क्या SEO, एक्सेसिबिलिटी या परफॉर्मेंस के लक्ष्य तय हैं?",
    "Is the app for iOS, Android or both, and what minimum OS versions are supported?": "ऐप iOS, Android या दोनों के लिए है? न्यूनतम OS वर्ज़न कौन से होंगे?",
    "Which phone and tablet sizes or device classes must be supported?": "किन फोन और टैबलेट आकारों या डिवाइस श्रेणियों को सपोर्ट करना है?",
    "Is sign-in required, and which authentication methods are allowed?": "क्या साइन-इन ज़रूरी है और कौन से ऑथेंटिकेशन तरीके मान्य हैं?",
    "Which features must work offline, and how should data sync afterward?": "कौन से फीचर ऑफलाइन काम करने चाहिए और बाद में डेटा कैसे सिंक होगा?",
    "Does the app need camera, location, contacts, notifications or other permissions?": "क्या ऐप को कैमरा, लोकेशन, कॉन्टैक्ट्स, नोटिफिकेशन या अन्य परमिशन चाहिए?",
    "Who owns the Apple / Google developer accounts and store submission?": "Apple / Google डेवलपर अकाउंट और स्टोर सबमिशन का मालिक कौन होगा?",
    "Which backend, APIs and analytics services does the app depend on?": "ऐप किन बैकएंड, APIs और एनालिटिक्स सेवाओं पर निर्भर है?",
    "Which applications or teams consume this API?": "इस API का उपयोग कौन-से ऐप या टीमें करेंगी?",
    "What endpoints, methods, request fields and response contracts are required?": "कौन-से endpoints, methods, request fields और response contracts चाहिए?",
    "What authentication and authorization model is required?": "कौन-सा authentication और authorization मॉडल चाहिए?",
    "What database, data-retention and migration requirements apply?": "डेटाबेस, डेटा-रिटेंशन और माइग्रेशन की क्या ज़रूरतें हैं?",
    "What rate limits, throughput and payload-size limits are expected?": "कितनी rate limit, throughput और payload size अपेक्षित है?",
    "What uptime, monitoring, logging and alerting expectations apply?": "अपटाइम, मॉनिटरिंग, लॉगिंग और अलर्टिंग की क्या अपेक्षाएँ हैं?",
    "Which environments, hosting platform and release process should be used?": "कौन-से environment, hosting platform और release process इस्तेमाल होंगे?",
    "Who are the target users, and what user needs should the design address?": "लक्षित उपयोगकर्ता कौन हैं और डिज़ाइन को उनकी किन ज़रूरतों को पूरा करना चाहिए?",
    "Which user journeys and key screens must be designed?": "किन user journeys और मुख्य screens का डिज़ाइन चाहिए?",
    "Are there brand guidelines, reference products or visual constraints?": "क्या brand guidelines, reference products या visual constraints हैं?",
    "Is there an existing design system, component library or typography palette?": "क्या पहले से design system, component library या typography palette मौजूद है?",
    "Which loading, empty, error, success and responsive states are required?": "कौन-सी loading, empty, error, success और responsive स्थितियाँ चाहिए?",
    "What accessibility standard and contrast expectations should be followed?": "कौन-सा accessibility standard और contrast अपेक्षाएँ अपनानी हैं?",
    "What prototype fidelity, source files and developer handoff details are expected?": "किस स्तर का prototype, source files और developer handoff चाहिए?",
    "What is the exact delivery deadline, including date, time and time zone?": "डिलीवरी की सटीक अंतिम तारीख, समय और टाइम ज़ोन क्या है?",
    "What is the approved project budget or budget range, and in which currency?": "स्वीकृत प्रोजेक्ट बजट या बजट रेंज क्या है और कौन-सी मुद्रा में?",
    "What observable checks define completion and client approval?": "काम पूरा होने और क्लाइंट की मंज़ूरी के लिए कौन-से जाँच योग्य मानदंड होंगे?"
  },
  mr: {
    "What outcome should this project achieve, and how will success be measured?": "या प्रकल्पातून कोणता परिणाम अपेक्षित आहे आणि यश कसे मोजले जाईल?",
    "Who are the primary users or audience?": "या प्रकल्पाचे मुख्य वापरकर्ते किंवा प्रेक्षक कोण आहेत?",
    "What is included in the first release, and what is explicitly out of scope?": "पहिल्या रिलीजमध्ये काय समाविष्ट आहे आणि काय स्पष्टपणे व्याप्तीबाहेर आहे?",
    "What is the target delivery date and time zone?": "डिलिव्हरीची अपेक्षित तारीख, वेळ आणि टाइम झोन कोणता?",
    "Who reviews and approves the final work?": "अंतिम कामाचे पुनरावलोकन आणि मंजुरी कोण देईल?",
    "Which pages and page types are required for launch?": "लॉन्चसाठी कोणती पाने आणि पानांचे प्रकार आवश्यक आहेत?",
    "Which mobile, tablet and desktop breakpoints and browsers must be supported?": "कोणते मोबाइल, टॅबलेट आणि डेस्कटॉप स्क्रीन आकार व ब्राउझर समर्थित असावेत?",
    "Who supplies approved copy, images, branding and product data, and by when?": "मंजूर मजकूर, प्रतिमा, ब्रँडिंग आणि उत्पादन डेटा कोण देईल आणि केव्हा?",
    "Is a CMS required, and who will manage content after handover?": "CMS आवश्यक आहे का आणि हस्तांतरणानंतर मजकूर कोण व्यवस्थापित करेल?",
    "Are forms, payments, checkout, analytics or third-party integrations required?": "फॉर्म, पेमेंट, चेकआउट, विश्लेषण किंवा तृतीय-पक्ष एकत्रीकरण आवश्यक आहे का?",
    "Who provides the domain, hosting account, SSL and deployment access?": "डोमेन, होस्टिंग खाते, SSL आणि डिप्लॉयमेंट प्रवेश कोण देईल?",
    "Are SEO, accessibility or performance targets required?": "SEO, सुलभता किंवा कार्यप्रदर्शनाची उद्दिष्टे आवश्यक आहेत का?",
    "Is the app for iOS, Android or both, and what minimum OS versions are supported?": "अॅप iOS, Android की दोन्हीसाठी आहे? किमान कोणत्या OS आवृत्त्या समर्थित असतील?",
    "Which phone and tablet sizes or device classes must be supported?": "कोणते फोन व टॅबलेट आकार किंवा उपकरण प्रकार समर्थित असावेत?",
    "Is sign-in required, and which authentication methods are allowed?": "साइन-इन आवश्यक आहे का आणि कोणत्या प्रमाणीकरण पद्धती मान्य आहेत?",
    "Which features must work offline, and how should data sync afterward?": "कोणती वैशिष्ट्ये ऑफलाइन चालली पाहिजेत आणि नंतर डेटा कसा सिंक होईल?",
    "Does the app need camera, location, contacts, notifications or other permissions?": "अॅपला कॅमेरा, स्थान, संपर्क, सूचना किंवा इतर परवानग्या आवश्यक आहेत का?",
    "Who owns the Apple / Google developer accounts and store submission?": "Apple / Google विकासक खाती आणि स्टोअर सबमिशनची जबाबदारी कोणाची?",
    "Which backend, APIs and analytics services does the app depend on?": "अॅप कोणत्या बॅकएंड, APIs आणि विश्लेषण सेवांवर अवलंबून आहे?",
    "Which applications or teams consume this API?": "ही API कोणते अनुप्रयोग किंवा संघ वापरतील?",
    "What endpoints, methods, request fields and response contracts are required?": "कोणते endpoints, methods, request fields आणि response contracts आवश्यक आहेत?",
    "What authentication and authorization model is required?": "कोणते authentication आणि authorization मॉडेल आवश्यक आहे?",
    "What database, data-retention and migration requirements apply?": "डेटाबेस, डेटा राखून ठेवणे आणि स्थलांतर याबाबत काय आवश्यकता आहेत?",
    "What rate limits, throughput and payload-size limits are expected?": "अपेक्षित rate limits, throughput आणि payload आकार किती आहे?",
    "What uptime, monitoring, logging and alerting expectations apply?": "अपटाइम, मॉनिटरिंग, लॉगिंग आणि अलर्टिंगच्या अपेक्षा काय आहेत?",
    "Which environments, hosting platform and release process should be used?": "कोणते environment, hosting platform आणि release process वापरायचे?",
    "Who are the target users, and what user needs should the design address?": "लक्षित वापरकर्ते कोण आहेत आणि डिझाइनने त्यांच्या कोणत्या गरजा पूर्ण कराव्यात?",
    "Which user journeys and key screens must be designed?": "कोणते user journeys आणि मुख्य screens डिझाइन करायचे आहेत?",
    "Are there brand guidelines, reference products or visual constraints?": "ब्रँड मार्गदर्शक तत्त्वे, संदर्भ उत्पादने किंवा दृश्य मर्यादा आहेत का?",
    "Is there an existing design system, component library or typography palette?": "विद्यमान design system, component library किंवा typography palette आहे का?",
    "Which loading, empty, error, success and responsive states are required?": "कोणत्या loading, empty, error, success आणि responsive अवस्था आवश्यक आहेत?",
    "What accessibility standard and contrast expectations should be followed?": "कोणते accessibility standard आणि contrast अपेक्षा पाळायच्या?",
    "What prototype fidelity, source files and developer handoff details are expected?": "किती तपशीलवार prototype, source files आणि developer handoff अपेक्षित आहे?",
    "What is the exact delivery deadline, including date, time and time zone?": "अचूक अंतिम डिलिव्हरी तारीख, वेळ आणि टाइम झोन कोणता?",
    "What is the approved project budget or budget range, and in which currency?": "मंजूर प्रकल्प बजेट किंवा बजेट श्रेणी किती आणि कोणत्या चलनात?",
    "What observable checks define completion and client approval?": "काम पूर्ण झाले आणि क्लायंटची मंजुरी मिळाली हे ठरवण्यासाठी कोणत्या तपासण्या असतील?"
  },
  hinglish: {
    "What outcome should this project achieve, and how will success be measured?": "Is project se kya outcome chahiye aur success kaise measure karenge?",
    "Who are the primary users or audience?": "Is project ke main users ya audience kaun hain?",
    "What is included in the first release, and what is explicitly out of scope?": "First release mein kya include hoga aur kya clearly out of scope rahega?",
    "What is the target delivery date and time zone?": "Target delivery date, time aur time zone kya hai?",
    "Who reviews and approves the final work?": "Final work ko review aur approve kaun karega?",
    "Which pages and page types are required for launch?": "Launch ke liye kaunse pages aur page types chahiye?",
    "Which mobile, tablet and desktop breakpoints and browsers must be supported?": "Kaunse mobile, tablet aur desktop sizes aur browsers support karne hain?",
    "Who supplies approved copy, images, branding and product data, and by when?": "Approved copy, images, branding aur product data kaun dega aur kab tak?",
    "Is a CMS required, and who will manage content after handover?": "Kya CMS chahiye aur handover ke baad content kaun manage karega?",
    "Are forms, payments, checkout, analytics or third-party integrations required?": "Kya forms, payments, checkout, analytics ya third-party integrations chahiye?",
    "Who provides the domain, hosting account, SSL and deployment access?": "Domain, hosting account, SSL aur deployment access kaun provide karega?",
    "Are SEO, accessibility or performance targets required?": "Kya SEO, accessibility ya performance targets chahiye?",
    "Is the app for iOS, Android or both, and what minimum OS versions are supported?": "App iOS, Android ya dono ke liye hai? Minimum OS versions kya support honge?",
    "Which phone and tablet sizes or device classes must be supported?": "Kaunse phone/tablet sizes ya device classes support karne hain?",
    "Is sign-in required, and which authentication methods are allowed?": "Kya sign-in required hai aur kaunse authentication methods allowed hain?",
    "Which features must work offline, and how should data sync afterward?": "Kaunse features offline work karne chahiye aur baad mein data kaise sync hoga?",
    "Does the app need camera, location, contacts, notifications or other permissions?": "Kya app ko camera, location, contacts, notifications ya aur permissions chahiye?",
    "Who owns the Apple / Google developer accounts and store submission?": "Apple / Google developer accounts aur store submission kiski responsibility hai?",
    "Which backend, APIs and analytics services does the app depend on?": "App kin backend, APIs aur analytics services par depend karta hai?",
    "Which applications or teams consume this API?": "Is API ko kaunse applications ya teams use karengi?",
    "What endpoints, methods, request fields and response contracts are required?": "Kaunse endpoints, methods, request fields aur response contracts chahiye?",
    "What authentication and authorization model is required?": "Kaunsa authentication aur authorization model chahiye?",
    "What database, data-retention and migration requirements apply?": "Database, data retention aur migration ki kya requirements hain?",
    "What rate limits, throughput and payload-size limits are expected?": "Expected rate limits, throughput aur payload size kya honge?",
    "What uptime, monitoring, logging and alerting expectations apply?": "Uptime, monitoring, logging aur alerting ki expectations kya hain?",
    "Which environments, hosting platform and release process should be used?": "Kaunse environments, hosting platform aur release process use karna hai?",
    "Who are the target users, and what user needs should the design address?": "Target users kaun hain aur design ko unki kya needs solve karni chahiye?",
    "Which user journeys and key screens must be designed?": "Kaunse user journeys aur key screens design karne hain?",
    "Are there brand guidelines, reference products or visual constraints?": "Kya brand guidelines, reference products ya visual constraints hain?",
    "Is there an existing design system, component library or typography palette?": "Kya existing design system, component library ya typography palette hai?",
    "Which loading, empty, error, success and responsive states are required?": "Kaunse loading, empty, error, success aur responsive states chahiye?",
    "What accessibility standard and contrast expectations should be followed?": "Kaunsa accessibility standard aur contrast follow karna hai?",
    "What prototype fidelity, source files and developer handoff details are expected?": "Kitni detailed prototype, source files aur developer handoff chahiye?",
    "What is the exact delivery deadline, including date, time and time zone?": "Exact delivery deadline, date, time aur time zone kya hai?",
    "What is the approved project budget or budget range, and in which currency?": "Approved project budget ya range kya hai aur kaunsi currency mein?",
    "What observable checks define completion and client approval?": "Completion aur client approval ke liye kaunse observable checks honge?"
  }
};


const EXTRA_QUESTION_TRANSLATIONS = {
  hi: {
    "Are there any additional pages, user roles, workflows or deliverables beyond those listed?": "सूचीबद्ध चीज़ों के अलावा क्या अतिरिक्त पेज, user roles, workflows या deliverables चाहिए?",
    "What must each main feature do, and which features are essential for the first release?": "हर मुख्य feature को क्या करना चाहिए और पहली release के लिए कौन-से features ज़रूरी हैं?",
    "What is the approved project budget or budget range, and in which currency?": "स्वीकृत project budget या उसकी range क्या है और किस currency में?",
    "Who will supply final text, images, logo and other assets, and when will they be ready?": "अंतिम text, images, logo और अन्य assets कौन देगा और वे कब तक तैयार होंगे?",
    "What observable checks define completion and client approval?": "काम पूरा होने और client approval के लिए कौन-से जाँच योग्य मानदंड होंगे?",
    "How many review and revision rounds are included?": "कितने review और revision rounds शामिल हैं?",
    "Who is responsible for content, approvals, testing and other dependencies?": "content, approvals, testing और अन्य dependencies की ज़िम्मेदारी किसकी है?",
    "Who will own the source code, domain, hosting account and final assets after handover?": "handover के बाद source code, domain, hosting account और final assets का मालिक कौन होगा?",
    "What is the exact delivery deadline, including date, time and time zone?": "डिलीवरी की सटीक अंतिम तारीख, समय और time zone क्या है?",
    "Which visual style, references or brand guidelines define “user-friendly”?": "“User-friendly” के लिए कौन-सी visual style, references या brand guidelines चाहिए?",
    "What measurable quality or acceptance criteria should be met?": "कौन-से measurable quality या acceptance criteria पूरे होने चाहिए?",
    "Which users and usability expectations should the product support?": "product को किन users और usability expectations को support करना चाहिए?"
  },
  mr: {
    "Are there any additional pages, user roles, workflows or deliverables beyond those listed?": "दिलेल्या यादीव्यतिरिक्त आणखी पाने, user roles, workflows किंवा deliverables आवश्यक आहेत का?",
    "What must each main feature do, and which features are essential for the first release?": "प्रत्येक मुख्य feature ने काय करावे आणि पहिल्या release साठी कोणती features आवश्यक आहेत?",
    "What is the approved project budget or budget range, and in which currency?": "मंजूर project budget किंवा budget range किती आणि कोणत्या चलनात?",
    "Who will supply final text, images, logo and other assets, and when will they be ready?": "अंतिम मजकूर, images, logo आणि इतर assets कोण देईल आणि ते कधी तयार होतील?",
    "What observable checks define completion and client approval?": "काम पूर्ण झाले आणि क्लायंटची मंजुरी मिळाली हे ठरवण्यासाठी कोणत्या तपासण्या असतील?",
    "How many review and revision rounds are included?": "किती review आणि revision rounds समाविष्ट आहेत?",
    "Who is responsible for content, approvals, testing and other dependencies?": "मजकूर, मंजुरी, testing आणि इतर dependencies ची जबाबदारी कोणाची आहे?",
    "Who will own the source code, domain, hosting account and final assets after handover?": "handover नंतर source code, domain, hosting account आणि अंतिम assets ची मालकी कोणाकडे असेल?",
    "Which visual style, references or brand guidelines define “user-friendly”?": "“User-friendly” साठी कोणती visual style, references किंवा brand guidelines आवश्यक आहेत?",
    "What measurable quality or acceptance criteria should be met?": "कोणती मोजता येणारी quality किंवा acceptance criteria पूर्ण करावी लागतील?",
    "Which users and usability expectations should the product support?": "उत्पादनाने कोणते users आणि usability expectations समर्थित करावेत?"
  },
  hinglish: {
    "Are there any additional pages, user roles, workflows or deliverables beyond those listed?": "Listed items ke alawa koi extra pages, user roles, workflows ya deliverables chahiye?",
    "What must each main feature do, and which features are essential for the first release?": "Har main feature ko kya karna hai aur first release ke liye kaunse features essential hain?",
    "What is the approved project budget or budget range, and in which currency?": "Approved project budget ya range kya hai aur kaunsi currency mein?",
    "Who will supply final text, images, logo and other assets, and when will they be ready?": "Final text, images, logo aur assets kaun dega aur kab tak ready honge?",
    "What observable checks define completion and client approval?": "Project complete aur client approval ke liye kaunse measurable checks honge?",
    "How many review and revision rounds are included?": "Kitne review aur revision rounds include hain?",
    "Who is responsible for content, approvals, testing and other dependencies?": "Content, approvals, testing aur dependencies ki responsibility kiski hai?",
    "Who will own the source code, domain, hosting account and final assets after handover?": "Handover ke baad source code, domain, hosting aur final assets ka owner kaun hoga?",
    "Which visual style, references or brand guidelines define “user-friendly”?": "“User-friendly” ke liye kaunsi visual style, references ya brand guidelines follow karni hain?",
    "What measurable quality or acceptance criteria should be met?": "Kaunse measurable quality ya acceptance criteria meet hone chahiye?",
    "Which users and usability expectations should the product support?": "Product ko kaunse users aur usability expectations support karni chahiye?"
  }
};

const QUESTION_TRANSLATIONS = {
  hi: {
    "What visual style, examples or brand guidelines define “modern”?": "“Modern” का क्या मतलब है—कौन-सी visual style, examples या brand guidelines चाहिए?",
    "What does “simple” mean: fewer steps, minimal design, or limited functionality?": "“Simple” से क्या मतलब है—कम steps, minimal design या सीमित functionality?",
    "Which user task should be easy, and what would a successful flow look like?": "किस user task को आसान होना चाहिए और उसका सफल flow कैसा होगा?",
    "What is the exact delivery deadline, including date, time and time zone?": "डिलीवरी की सटीक अंतिम तारीख, समय और टाइम ज़ोन क्या है?",
    "What is the target delivery date?": "डिलीवरी की तय तारीख क्या है?",
    "What date should the work be delivered by?": "काम किस तारीख तक देना है?",
    "Which screen sizes and browsers must be supported?": "किन स्क्रीन आकारों और ब्राउज़र को सपोर्ट करना है?",
    "What visual style, examples or brand guidelines define “professional”?": "“Professional” लुक के लिए कौन-सी visual style या brand guidelines चाहिए?"
  },
  mr: {
    "What visual style, examples or brand guidelines define “modern”?": "“Modern” म्हणजे कोणती visual style, उदाहरणे किंवा brand guidelines?",
    "What does “simple” mean: fewer steps, minimal design, or limited functionality?": "“Simple” म्हणजे कमी steps, minimal design की मर्यादित functionality?",
    "Which user task should be easy, and what would a successful flow look like?": "कोणते user task सोपे असावे आणि यशस्वी flow कसा असावा?",
    "What is the exact delivery deadline, including date, time and time zone?": "डिलिव्हरीची अचूक अंतिम तारीख, वेळ आणि टाइम झोन कोणता?",
    "What is the target delivery date?": "डिलिव्हरीची अपेक्षित तारीख कोणती?",
    "What date should the work be delivered by?": "काम कोणत्या तारखेपर्यंत द्यायचे?",
    "Which screen sizes and browsers must be supported?": "कोणते स्क्रीन आकार आणि ब्राउझर समर्थित असावेत?"
  },
  hinglish: {
    "What visual style, examples or brand guidelines define “modern”?": "“Modern” ka exact meaning kya hai—kaunsi visual style, examples ya brand guidelines follow karni hain?",
    "What does “simple” mean: fewer steps, minimal design, or limited functionality?": "“Simple” se kya matlab hai—fewer steps, minimal design ya limited functionality?",
    "Which user task should be easy, and what would a successful flow look like?": "Kaunsa user task easy hona chahiye aur successful flow kaisa dikhega?",
    "What is the exact delivery deadline, including date, time and time zone?": "Exact delivery deadline, date, time aur time zone kya hai?",
    "What is the target delivery date?": "Target delivery date kya hai?",
    "What date should the work be delivered by?": "Work kis date tak deliver karna hai?",
    "Which screen sizes and browsers must be supported?": "Kaunse screen sizes aur browsers support karne hain?"
  }
};

export function detectProjectTemplate(source) {
  const text = String(source || "").toLowerCase();
  const candidates = ["api", "mobile", "uiux", "website"].filter(function(id) {
    return PROJECT_TEMPLATES[id].hints.some(function(hint) { return text.includes(hint); });
  });
  return candidates.length === 1 ? { templateId: candidates[0], confidence: "Suggested", ambiguous: false } :
    { templateId: "general", confidence: "General", ambiguous: candidates.length > 1 };
}

export function getTemplateQuestions(templateId, language) {
  const template = PROJECT_TEMPLATES[templateId] || PROJECT_TEMPLATES.general;
  const lang = language || "en";
  const dictionary = TRANSLATIONS[lang] || {};
  return template.questions.map(function(entry) {
    const english = entry[1];
    return {
      key: template.id + ":" + entry[0],
      templateId: template.id,
      source: "Project template",
      prompt: dictionary[english] || english,
      englishPrompt: english,
      status: "To be confirmed"
    };
  });
}

export function localizeClarificationQuestions(questions, language) {
  const lang = language || "en";
  if (lang === "en") return (questions || []).slice();
  const dictionary = Object.assign({}, TRANSLATIONS[lang] || {}, QUESTION_TRANSLATIONS[lang] || {}, EXTRA_QUESTION_TRANSLATIONS[lang] || {});
  const prefix = lang === "hi" ? "कृपया स्पष्ट करें: " : lang === "mr" ? "कृपया स्पष्ट करा: " : "Please clear karo: ";
  return (questions || []).map(function(question) {
    return dictionary[question] || prefix + question;
  });
}

export function detectRequestLanguage(source) {
  const text = String(source || "");
  if (/[ऀ-़ॐ-ॡ]/u.test(text)) return /(आहे|पाहिजे|नाही|लवकर|करायचे|करायची|कुठे|कधी|मंजूर|व्यवस्थित)/u.test(text) ? "mr" : "hi";
  if (/\b(kya|hai|nahi|chahiye|karna|kaise|mera|aap|mujhe)\b/i.test(text)) return "hinglish";
  return "en";
}

export function analyzeMultilingualRequest(source) {
  const text = String(source || "");
  const lines = sentenceList(text);
  const confirmed = [];
  const unclear = [];
  const contradictions = [];
  const resolvedMissingKeys = [];
  const rules = [
    { id: "multi-website", type: "Project type", text: "Website project", key: null, re: /(?:\bwebsite\b|\bweb site\b|वेबसाइट|वेब साइट|site banana|website banana)/iu },
    { id: "multi-mobile", type: "Project type", text: "Mobile application", key: null, re: /(?:\bmobile app\b|\bandroid app\b|\bios app\b|मोबाइल ऐप|मोबाईल अॅप|ऐप बनाना|app banana)/iu },
    { id: "multi-api", type: "Project type", text: "API / backend project", key: null, re: /(?:\bapi\b|\bbackend\b|\bendpoint\b|बैकएंड|बॅकएंड)/iu },
    { id: "multi-uiux", type: "Project type", text: "UI/UX design project", key: null, re: /(?:\bui\/ux\b|\bfigma\b|\bwireframe\b|डिज़ाइन|डिझाइन)/iu },
    { id: "multi-booking", type: "Feature", text: "Booking functionality", key: "features", re: /(?:\bonline booking\b|\bbooking feature\b|ऑनलाइन बुकिंग|बुकिंग सुविधा|booking chahiye)/iu },
    { id: "multi-payment", type: "Feature", text: "Payment functionality", key: "features", re: /(?:\bpayment gateway\b|\bpayments?\b|पेमेंट|भुगतान|पेमेंट सुविधा|payment chahiye)/iu },
    { id: "multi-no-login", type: "Constraint", text: "Login is not required", key: "features", re: /(?:\bno login\b|\bwithout login\b|\blogin nahi chahiye\b|लॉगिन नहीं चाहिए|लॉगिन की जरूरत नहीं|लॉगिन आवश्यक नहीं)/iu },
    { id: "multi-login", type: "Constraint", text: "Login is required", key: "features", re: /(?:\blogin required\b|\bmust log in\b|\blogin chahiye\b|\blogin hona chahiye\b|लॉगिन चाहिए|साइन इन आवश्यक|लॉगिन करना होगा)/iu },
    { id: "multi-budget", type: "Budget", text: "Budget amount stated", key: "budget", re: /(?:₹|रु\.?|रुपये|रुपए|रूपये|rs\.?|inr)\s?[\d,]+|[\d,]+\s?(?:रुपये|रुपए|रूपये|रु\.?|rs\.?|inr)/iu },
    { id: "multi-deadline", type: "Deadline", text: "Delivery date stated", key: "deadline", re: /(?:\bby\s+\d{1,2}\b|\b\d{1,2}\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\b|\d{1,2}\s*(?:जनवरी|फरवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|अक्टूबर|नवंबर|दिसंबर|जानेवारी|फेब्रुवारी|मार्च|एप्रिल|मे|जून|जुलै|ऑगस्ट|सप्टेंबर|ऑक्टोबर|नोव्हेंबर|डिसेंबर))/iu },
    { id: "multi-vague-time", type: "Timeline wording", text: "Relative delivery timing needs clarification", key: null, vague: true, re: /(?:\bsoon\b|\basap\b|\bjaldi\b|\bquickly\b|जल्दी|तुरंत|लवकर|लगेच|शक्य तितक्या लवकर)/iu }
  ];
  const hits = [];
  rules.forEach(function(rule) {
    const line = lines.find(function(item) { return rule.re.test(item); });
    if (!line) return;
    const finding = {
      id: rule.id,
      type: rule.type,
      text: rule.text,
      quote: line,
      status: rule.vague ? "Unclear" : "Confirmed",
      source: "Original request",
      question: rule.vague ? "What exact calendar date and time should delivery meet?" : "",
      start: text.indexOf(line),
      end: text.indexOf(line) + line.length,
      verified: true,
      verificationNote: "Matched a supported multilingual phrase in the original text. Quote is preserved verbatim."
    };
    hits.push(finding);
    if (rule.vague) unclear.push(finding);
    else confirmed.push(finding);
    if (rule.key) resolvedMissingKeys.push(rule.key);
  });
  const noLogin = hits.find(function(item) { return item.id === "multi-no-login"; });
  const login = hits.find(function(item) { return item.id === "multi-login"; });
  if (noLogin && login) {
    contradictions.push({
      id: "multilingual-login-conflict",
      label: "Login requirement conflict",
      issue: "The request includes both a no-login instruction and a login-required instruction.",
      quotes: [noLogin.quote, login.quote],
      question: "Should users log in, or should the product work without accounts?"
    });
  }
  return {
    confirmed: confirmed,
    unclear: unclear,
    contradictions: contradictions,
    resolvedMissingKeys: Array.from(new Set(resolvedMissingKeys))
  };
}

function sentenceList(text) {
  return (String(text || "").match(/[^.!?।]+[.!?।]?/gu) || []).map(function(line) { return line.trim(); }).filter(Boolean);
}

const FIELD_RULES = [
  { key: "deadline", label: "Deadline", pattern: /\b(?:deadline|due date|delivery date|deliver|finish|launch|by\s+\d|before\s+\d|on\s+\d|20\d{2}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d)/i },
  { key: "budget", label: "Budget", pattern: /(?:₹|inr|usd|\$|€|£)\s?\d|\d[\d,]*(?:\.\d+)?\s?(?:inr|rupees|rs\.?|usd|dollars|eur|euros)\b|\b(?:budget|cost|price|payment amount)\b/i },
  { key: "scope", label: "Scope", pattern: /\b(?:page|pages|screen|screens|module|modules|flow|flows|single page|multiple pages|homepage|home page|about page|contact page)\b/i },
  { key: "features", label: "Features", pattern: /\b(?:feature|booking|payment gateway|login|sign in|search|upload|download|checkout|notification|dashboard|filter)\b/i },
  { key: "content", label: "Content and assets", pattern: /\b(?:provide|send|supply|content|copy|photos|images|logo|assets|text)\b/i },
  { key: "acceptance", label: "Acceptance criteria", pattern: /\b(?:acceptance criteria|definition of done|success criteria|sign[- ]off|approved when|accepted when|done when|complete when|all tests? pass|passes? (?:all )?(?:tests|checks|criteria))\b/i },
  { key: "revisions", label: "Revisions", pattern: /\b\d+\s+(?:revision|review|feedback)\s+rounds?\b|\b(?:one|two|three|four|five)\s+(?:revision|review)\s+rounds?\b/i },
  { key: "responsibility", label: "Responsibilities", pattern: /\b(?:responsible for|responsibility for|we will handle|client will handle|i will handle|you will handle|client is responsible|we are responsible|assigned to|person responsible)\b/i },
  { key: "ownership", label: "Ownership", pattern: /\b(?:own|ownership|source code|repository|domain|hosting|handover)\b/i }
];

const OPEN_ITEM_QUESTIONS = {
  deadline: "What is the exact delivery deadline, including date, time and time zone?",
  budget: "What is the approved project budget or budget range, and in which currency?",
  acceptance: "What observable checks define completion and client approval?"
};


const GENERAL_TEMPLATE_DEADLINE_QUESTION = PROJECT_TEMPLATES.general.questions.find(function(item) {
  return item[0] === "deadline";
})[1];

const DEADLINE_DATE_PATTERN = /\b(?:\d{1,2}(?:st|nd|rd|th)?\s+(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)[a-z]*\.?[,]?\s+\d{4}|(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?[,]?\s+\d{4}|\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|20\d{2}-\d{2}-\d{2})\b/i;
const DEADLINE_TIME_PATTERN = /\b(?:[01]?\d|2[0-3]):[0-5]\d(?:\s?(?:am|pm))?\b|\b(?:1[0-2]|0?[1-9])(?::[0-5]\d)?\s?(?:am|pm)\b|\b(?:noon|midnight|end of day|eod)\b/i;
const DEADLINE_TIME_ZONE_PATTERN = /\b(?:UTC|GMT|IST|BST|CET|CEST|EET|EEST|EST|EDT|CST|CDT|MST|MDT|PST|PDT|AEST|AEDT|ACST|JST|KST|SGT|HKT)\b|UTC\s*[+-]\s*\d{1,2}(?::?\d{2})?|GMT\s*[+-]\s*\d{1,2}(?::?\d{2})?|Asia\/[A-Za-z_]+/i;

export function assessDeadlineCompleteness(text) {
  const source = String(text || "");
  const dateMatch = source.match(DEADLINE_DATE_PATTERN);
  const hasTime = DEADLINE_TIME_PATTERN.test(source);
  const hasTimeZone = DEADLINE_TIME_ZONE_PATTERN.test(source);
  const missing = [];
  if (!hasTime) missing.push("delivery time");
  if (!hasTimeZone) missing.push("time zone");
  return {
    complete: Boolean(dateMatch && hasTime && hasTimeZone),
    date: dateMatch ? dateMatch[0] : "",
    hasDate: Boolean(dateMatch),
    hasTime: hasTime,
    hasTimeZone: hasTimeZone,
    missing: missing
  };
}

export function isDeadlineComplete(text) {
  return assessDeadlineCompleteness(text).complete;
}

function parseQuestionDraft(draft) {
  return String(draft || "").split(/\r?\n/).map(function(line) {
    return line.trim().replace(/^\d+\.\s*/, "");
  }).filter(Boolean);
}

function formatQuestionDraft(items) {
  return items.map(function(item, index) { return (index + 1) + ". " + item; }).join("\n");
}

function questionKey(question) {
  return String(question || "").replace(/^\[[^\]]*template prompt\]\s*/i, "")
    .replace(/\s+/g, " ").trim().toLocaleLowerCase();
}

export function mergeQuestionDrafts(existing, additions) {
  const combined = parseQuestionDraft(existing);
  const seen = new Set(combined.map(questionKey));
  parseQuestionDraft(additions).forEach(function(question) {
    const key = questionKey(question);
    if (key && !seen.has(key)) {
      combined.push(question);
      seen.add(key);
    }
  });
  return formatQuestionDraft(combined);
}

export function mergeReplyFollowupQuestionDraft(existing, proposal) {
  const question = String(proposal && proposal.question || "").trim();
  if (!question) return String(existing || "");
  let questions = parseQuestionDraft(existing);
  if (proposal.fieldKey === "deadline") {
    const superseded = new Set([
      questionKey(OPEN_ITEM_QUESTIONS.deadline),
      questionKey(GENERAL_TEMPLATE_DEADLINE_QUESTION)
    ]);
    questions = questions.filter(function(item) { return !superseded.has(questionKey(item)); });
  }
  return mergeQuestionDrafts(formatQuestionDraft(questions), question);
}

function valueSignature(text, key) {
  const numbers = String(text).match(/\d{1,4}(?:[,.]\d{1,2})?/g) || [];
  if (key === "budget") return numbers.join("|") + "|" + (text.match(/₹|inr|usd|\$|€|£|rupees|rs\.?/i) || [""])[0].toLowerCase();
  if (key === "deadline") return numbers.join("|") + "|" + (text.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|monday|tuesday|wednesday|thursday|friday|saturday|sunday/i) || [""])[0].toLowerCase();
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function buildReplyProposals(result, reply) {
  const source = String(reply || "").trim();
  if (!source) return [];
  const sentences = sentenceList(source);
  const openKeys = new Set([...(result.missing || []).map(function(x) { return x.key; })]);
  const proposals = [];
  FIELD_RULES.forEach(function(rule) {
    if (!openKeys.has(rule.key)) return;
    const candidates = sentences.filter(function(sentence) { return rule.pattern.test(sentence); });
    if (!candidates.length) return;
    const unique = candidates.filter(function(sentence, index) {
      return candidates.findIndex(function(other) { return valueSignature(other, rule.key) === valueSignature(sentence, rule.key); }) === index;
    });
    const missingSpecificValue = rule.key === "budget" && !unique.some(function(sentence) { return /(?:₹|inr|usd|\$|€|£)\s?\d|\d[\d,]*(?:\.\d+)?\s?(?:inr|rupees|rs\.?|usd|dollars|eur|euros)\b/i.test(sentence); });
    const hasVague = missingSpecificValue || unique.some(function(sentence) { return /\b(?:soon|asap|reasonable|usual|later|quickly|some time|tbd|to be decided|not decided)\b/i.test(sentence); });
    const deadlineCompleteness = rule.key === "deadline" ? assessDeadlineCompleteness(unique[0]) : null;
    const deadlineNeedsClarification = Boolean(deadlineCompleteness && !deadlineCompleteness.complete);
    const hasDifferentValues = unique.length > 1 && unique.some(function(sentence) { return valueSignature(sentence, rule.key) !== valueSignature(unique[0], rule.key); });
    const conflict = hasDifferentValues && (
      rule.key === "budget" || rule.key === "deadline" ||
      rule.key === "scope" && unique.some(function(sentence) { return /single|one page|only one/i.test(sentence); }) &&
        unique.some(function(sentence) { return /multiple|separate pages|several pages/i.test(sentence); })
    );
    const quote = unique[0];
    const highCue = new RegExp("\\b" + rule.label.split(" ")[0] + "\\b", "i").test(quote) || rule.key === "budget" && /₹|inr|usd|\$|€|£/i.test(quote);
    const deadlineQuestion = deadlineNeedsClarification
      ? deadlineCompleteness.hasDate
        ? deadlineCompleteness.hasTime && !deadlineCompleteness.hasTimeZone
          ? "Which time zone should apply to the delivery time for " + deadlineCompleteness.date + "?"
          : !deadlineCompleteness.hasTime && deadlineCompleteness.hasTimeZone
            ? "What exact delivery time should apply on " + deadlineCompleteness.date + "?"
            : "What exact delivery time and time zone should apply to " + deadlineCompleteness.date + "?"
        : "What exact delivery date, time and time zone should apply?"
      : OPEN_ITEM_QUESTIONS.deadline;
    proposals.push({
      id: "proposal-" + rule.key,
      fieldKey: rule.key,
      fieldLabel: rule.label,
      question: rule.key === "deadline" ? deadlineQuestion : OPEN_ITEM_QUESTIONS[rule.key] || "Please confirm the " + rule.label.toLowerCase() + " details.",
      quote: quote,
      alternatives: unique.slice(1),
      proposedValue: quote,
      editedValue: quote,
      confidenceBand: conflict || hasVague ? "Low" : deadlineNeedsClarification ? "Medium" : highCue ? "High" : "Medium",
      confidenceReason: conflict ? "More than one different answer appears in this reply. Resolve the conflict before accepting." : hasVague ? "The reply contains relative or subjective wording; it does not settle the field." : deadlineNeedsClarification ? "The date is explicit, but " + deadlineCompleteness.missing.join(" and ") + " are still missing." : highCue ? "The sentence explicitly names this field or includes a matching amount." : "The sentence matches this field pattern, but the match is heuristic. Verify the quote and target.",
      status: conflict ? "Conflict" : hasVague || deadlineNeedsClarification ? "Needs clarification" : "Proposed",
      targetWasOpen: openKeys.has(rule.key)
    });
  });
  return proposals;
}

export function applyReplyProposal(result, proposal, acceptedValue) {
  const value = String(acceptedValue || "").trim();
  if (!value || !proposal || !proposal.quote || !String(replyQuoteGuard(proposal.quote)).trim()) {
    return { result: result, applied: false };
  }
  const confirmed = (result.confirmed || []).slice();
  confirmed.push({
    id: "reply2-" + proposal.fieldKey + "-" + Date.now(),
    type: proposal.fieldLabel,
    text: value,
    quote: proposal.quote,
    status: "Confirmed",
    source: "Client reply",
    verified: true,
    humanReviewed: true,
    start: -1,
    end: -1
  });
  const missing = (result.missing || []).filter(function(item) { return item.key !== proposal.fieldKey; });
  const changes = (result.changes || []).concat([{
    item: proposal.fieldLabel,
    before: missing.some(function(item) { return item.key === proposal.fieldKey; }) ? "Missing" : "Open / review",
    after: "Accepted by user",
    quote: proposal.quote
  }]);
  return {
    result: Object.assign({}, result, { confirmed: confirmed, missing: missing, changes: changes }),
    applied: true
  };
}

function replyQuoteGuard(quote) {
  return typeof quote === "string" ? quote : "";
}

export function calculateReadiness(result, proposals, templateId) {
  const missing = (result.missing || []).length;
  const unclear = (result.unclear || []).filter(function(item) { return item.status === "Unclear"; }).length;
  const contradictions = (result.contradictions || []).length;
  const pending = (proposals || []).filter(function(item) {
    return item.status === "Proposed" || item.status === "Conflict" || item.status === "Needs clarification";
  }).length;
  const blocking = missing + contradictions + pending;
  return {
    template: (PROJECT_TEMPLATES[templateId] || PROJECT_TEMPLATES.general).label,
    missing: missing,
    unclear: unclear,
    contradictions: contradictions,
    pendingProposals: pending,
    status: blocking > 0 ? "Blocked" : unclear > 0 ? "Needs review" : "Ready for client confirmation"
  };
}
