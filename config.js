// ─────────────────────────────────────────────────────────────
//  EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
//  Text written as { en, hi } switches with the language button.
//  The six projects are real and live in /projects. The skills and timeline are sample content.
// ─────────────────────────────────────────────────────────────
const SITE = {
  handle: 'bharat',
  name: 'Bharat',
  email: 'you@example.com',
  phone: '+91 00000 00000',
  linkedin: 'https://www.linkedin.com/',
  telegram: 'https://t.me/',
  cv: '',                       // e.g. 'my-cv.pdf'
  photos: [],                   // e.g. ['me-1.jpg','me-2.jpg'] replaces the illustrated portraits
  year: 2026,

  place: { en: 'India', hi: 'भारत' },
  now: { en: 'Your company', hi: 'आपकी कंपनी' },
  school: { en: 'Your college', hi: 'आपका कॉलेज' },
  schoolYears: { en: '2025 – Present', hi: '2025 – अब तक' },
  stats: { projects: 6, demos: 6 },

  bio: [
    { en: 'I study web programming and build full-stack apps with React, Vue, Laravel and Node.js.',
      hi: 'मैं वेब प्रोग्रामिंग पढ़ता हूँ और React, Vue, Laravel और Node.js से फुल-स्टैक ऐप बनाता हूँ।' },
    { en: 'Here are six working apps you can open and use, from a plant shop to a budget tracker. I like plain communication, readable code and shipping when I said I would.',
      hi: 'यहाँ छह चलते हुए ऐप हैं जिन्हें आप खोलकर इस्तेमाल कर सकते हैं, पौधों की दुकान से बजट ट्रैकर तक। मुझे साफ बातचीत, पढ़ने लायक कोड और समय पर काम पूरा करना पसंद है।' },
  ],

  marquee: ['Vue.js', 'React', 'Laravel', 'TypeScript', 'JavaScript', 'Node.js', 'Tailwind CSS', 'MySQL', 'Redis'],

  // cat: 'shop' | 'tools' | 'learn'   cover: an image file   demo: the page the Live demo button opens
  projects: [
    { title: 'Plant Shop', cat: 'shop', date: 'Dec 2026', badge: '', cover: 'projects/covers/plant-shop.jpg', demo: 'projects/plant-shop/index.html', role: 'Design and code',
      about: { en: 'A houseplant shop with search, filters, a saved cart and a dark mode.', hi: 'घर के पौधों की दुकान: खोज, फ़िल्टर, सेव रहने वाली कार्ट और डार्क मोड।' },
      built: ['Search, light and price filters over a drawn plant catalogue.', 'Slide-out cart with a free-delivery meter that survives a refresh.', 'Checkout form that checks the address and PIN code.'],
      tech: ['HTML5', 'CSS3', 'JavaScript'] },
    { title: 'Layout Notes', cat: 'learn', date: 'Dec 2026', badge: '', cover: 'projects/covers/layout-notes.jpg', demo: 'projects/layout-notes/index.html', role: 'Design and code',
      about: { en: 'Nine short lessons on layout. Each one starts broken and you fix it.', hi: 'लेआउट के नौ छोटे पाठ। हर पाठ बिगड़ा हुआ शुरू होता है और आप उसे ठीक करते हैं।' },
      built: ['Nine live examples driven by sliders, with feedback as you move them.', 'Real contrast ratios, worked out with the WCAG formula.', 'Saved progress and arrow-key navigation.'],
      tech: ['HTML5', 'CSS3', 'JavaScript'] },
    { title: 'Event Desk', cat: 'tools', date: 'Dec 2026', badge: '', cover: 'projects/covers/event-desk.jpg', demo: 'projects/event-desk/index.html', role: 'Design and code',
      about: { en: 'Plan events, take sign-ups and check guests in with a ticket code.', hi: 'इवेंट बनाएँ, साइन-अप लें और टिकट कोड से मेहमानों को चेक-इन करें।' },
      built: ['Dashboard with weekly sign-ups, turnout and places left.', 'Sign-up page that gives each guest a unique ticket code.', 'Check-in that catches wrong events, unknown codes and repeats.'],
      tech: ['HTML5', 'CSS3', 'JavaScript'] },
    { title: 'Leave Planner', cat: 'tools', date: 'Dec 2026', badge: '', cover: 'projects/covers/leave-planner.jpg', demo: 'projects/leave-planner/index.html', role: 'Design and code',
      about: { en: 'Students ask for leave, a teacher answers, and one calendar shows who is away.', hi: 'छात्र छुट्टी माँगते हैं, शिक्षक जवाब देते हैं, और एक कैलेंडर बताता है कौन नहीं है।' },
      built: ['Student and teacher views of the same requests.', 'Date rules that skip weekends and catch overlaps and overuse.', 'Month calendar of approved and waiting days.'],
      tech: ['HTML5', 'CSS3', 'JavaScript'] },
    { title: 'Handy', cat: 'shop', date: 'Dec 2026', badge: '', cover: 'projects/covers/handy.jpg', demo: 'projects/handy/index.html', role: 'Design and code',
      about: { en: 'Book a home repair, follow the visit and rate it afterwards.', hi: 'घर की मरम्मत बुक करें, विज़िट देखें और बाद में रेटिंग दें।' },
      built: ['Worker and time picker that blocks taken and past slots.', 'Running price summary before you book.', 'Booking tracker with cancel and star rating.'],
      tech: ['HTML5', 'CSS3', 'JavaScript'] },
    { title: 'Spendwise', cat: 'tools', date: 'Dec 2026', badge: '', cover: 'projects/covers/spendwise.jpg', demo: 'projects/spendwise/index.html', role: 'Design and code',
      about: { en: 'Income, spending, budgets and savings goals on one screen.', hi: 'आमदनी, खर्च, बजट और बचत के लक्ष्य एक ही स्क्रीन पर।' },
      built: ['Month-by-month totals with a six-month chart.', 'Budgets that warn you when a category runs over.', 'Entries you can search, edit and copy as CSV.'],
      tech: ['HTML5', 'CSS3', 'JavaScript'] },
  ],
  profileOrder: [0, 5, 4, 1, 3, 2],   // order in the strip under the profile card

  skills: [
    { title: { en: 'Frontend Development', hi: 'फ्रंटएंड डेवलपमेंट' }, icon: 'monitor', color: '#3b82f6', tools: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Vue.js', 'React', 'Tailwind CSS', 'Bootstrap', 'Vite'] },
    { title: { en: 'Backend & APIs', hi: 'बैकएंड और API' }, icon: 'server', color: '#8b5cf6', tools: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'Python', 'REST API'] },
    { title: { en: 'Databases', hi: 'डेटाबेस' }, icon: 'database', color: '#0ea5e9', tools: ['MySQL', 'PostgreSQL', 'SQLite', 'Redis'] },
    { title: { en: 'Deployment & DevOps', hi: 'डिप्लॉयमेंट और DevOps' }, icon: 'rocket', color: '#f97316', tools: ['AWS EC2', 'Docker', 'Linux', 'Ubuntu', 'Nginx', 'Apache', 'SSL', 'DNS'] },
    { title: { en: 'Development Tools', hi: 'डेवलपमेंट टूल' }, icon: 'wrench', color: '#10b981', tools: ['Visual Studio Code', 'Git', 'GitLab', 'Postman', 'npm', 'Composer'] },
    { title: { en: 'UI/UX & Design', hi: 'UI/UX और डिज़ाइन' }, icon: 'pen-tool', color: '#ec4899', tools: ['Figma', 'Canva', 'Adobe Photoshop', 'FigJam'] },
    { title: { en: 'Project Management', hi: 'प्रोजेक्ट मैनेजमेंट' }, icon: 'square-kanban', color: '#6366f1', tools: ['Jira', 'Trello', 'Notion'] },
    { title: { en: 'AI Tools', hi: 'AI टूल' }, icon: 'sparkles', color: '#a855f7', tools: ['ChatGPT', 'GitHub Copilot'] },
  ],

  // state: 'done' | 'now' | 'next'
  journey: [
    { tag: { en: 'Start', hi: 'शुरुआत' }, date: '2025', state: 'done', title: { en: 'Started college', hi: 'कॉलेज शुरू किया' }, text: { en: 'Two-year course in web programming.', hi: 'वेब प्रोग्रामिंग का दो साल का कोर्स।' }, tools: [] },
    { tag: { en: 'Term 1', hi: 'टर्म 1' }, date: '2025', state: 'done', title: { en: 'Foundations', hi: 'बुनियाद' }, tools: ['Logic', 'UI Design'] },
    { tag: { en: 'Term 2', hi: 'टर्म 2' }, date: 'Oct 2025', state: 'done', title: { en: 'Web design and Git', hi: 'वेब डिज़ाइन और Git' }, tools: ['HTML & CSS', 'Git'] },
    { tag: { en: 'Term 3', hi: 'टर्म 3' }, date: 'Jan 2026', state: 'done', title: { en: 'JavaScript, PHP and databases', hi: 'JavaScript, PHP और डेटाबेस' }, tools: [] },
    { tag: { en: 'Practice', hi: 'अभ्यास' }, date: 'Mar – Apr 2026', state: 'done', title: { en: 'React and Node.js', hi: 'React और Node.js' }, tools: ['Components', 'APIs'] },
    { tag: { en: 'Term 4', hi: 'टर्म 4' }, date: '2026', state: 'done', title: { en: 'OOP, Laravel and Vue', hi: 'OOP, Laravel और Vue' }, tools: [] },
    { tag: { en: 'Practice', hi: 'अभ्यास' }, date: 'Jul 2026', state: 'done', title: { en: 'Design and accessibility', hi: 'डिज़ाइन और एक्सेसिबिलिटी' }, tools: ['Layout', 'Contrast'] },
    { tag: { en: 'Project', hi: 'प्रोजेक्ट' }, date: 'Dec 2026', state: 'done', title: { en: 'Six web apps', hi: 'छह वेब ऐप' }, text: { en: 'Built every project on this page.', hi: 'इस पेज का हर प्रोजेक्ट बनाया।' }, tools: [] },
    { tag: { en: 'Internship', hi: 'इंटर्नशिप' }, date: { en: 'Now', hi: 'अभी' }, state: 'now', title: { en: 'Your company', hi: 'आपकी कंपनी' }, text: { en: 'Open to full-time roles.', hi: 'फुल-टाइम भूमिका के लिए उपलब्ध।' }, tools: [] },
    { tag: { en: 'Finish', hi: 'समापन' }, date: '2027', state: 'next', title: { en: 'Final exam and graduation', hi: 'अंतिम परीक्षा और ग्रेजुएशन' }, tools: [] },
  ],
};

// Button, label and heading text
const TEXT = {
  en: {
    work: 'Work', skills: 'Skills', about: 'About', contact: 'Contact',
    open: 'Open to Full-Time Roles', h1a: 'Building digital', h1b: 'experiences.',
    role: 'Web Developer', roleUp: 'WEB DEVELOPER',
    intro: "Hi, I'm <b>{name}</b>. I design clean interfaces, write dependable APIs and turn both into web apps people actually use.",
    message: 'Send me a message', cv: 'Download CV', shipped: 'Projects built', live: 'Live demos', interning: 'Interning now',
    tech: 'Tech <b>stack</b>', eWork: 'Selected work', hWork: 'Selected Projects',
    all: 'All', shop: 'Shopping', tools: 'Tools', learn: 'Learning', details: 'Details', demo: 'Live demo',
    sample: 'Sample timeline. Swap in your own steps in config.js.',
    eSkills: 'Skills & tools', hSkills: 'What I do.', cards: 'Cards', globe: 'Globe', hint: 'Drag to spin. Tap or hover a tool to see its name.',
    eAbout: 'About me', hAbout1: 'A thoughtful approach', hAbout2: 'to full stack engineering.',
    dev: 'Developer', view: 'View profile', fRole: 'Role', fBased: 'Based in', fStage: 'Current stage', fEdu: 'Education', fAch: 'Achievements',
    internAt: 'Internship at', nowP: '(Now)', aApp: 'Web app', aDemo: 'Live demo',
    hJourney: 'My Journey', miles: 'Milestones reached', now: 'Now', next: 'Up next',
    eContact: 'Contact · Open to full-time roles', lets: "Let's", words: ['build', 'create', 'develop', 'design'], rest: 'something incredible together.',
    email: 'Email', phone: 'Phone', links: 'Links', copy: 'Copy address', copied: 'Copied',
    form: 'Send a message', fName: 'Your name', pName: 'Your full name', fEmail: 'Email address', fMsg: 'Project or inquiry details', pMsg: "Tell me about what you're building...", send: 'Send inquiry',
    eName: 'Add your name.', eEmail: 'Enter an email like name@site.com.', eMsg: 'Write a line about the project.',
    sent: 'Your email app should now be open with this message ready to send. If it is not, write to',
    top: 'Back to top', timeline: 'Timeline', built: 'What I built', stack: 'Tech stack', close: 'Close',
    noCv: 'Add your CV file in config.js to turn this button on.', newTab: 'Open in a new tab',
    theme: 'Switch theme', menu: 'Open menu', nextCard: 'Show the next project',
  },
  hi: {
    work: 'काम', skills: 'कौशल', about: 'परिचय', contact: 'संपर्क',
    open: 'फुल-टाइम के लिए उपलब्ध', h1a: 'डिजिटल अनुभव', h1b: 'बनाता हूँ।',
    role: 'वेब डेवलपर', roleUp: 'वेब डेवलपर',
    intro: 'नमस्ते, मैं <b>{name}</b> हूँ। मैं साफ इंटरफ़ेस डिज़ाइन करता हूँ, भरोसेमंद API लिखता हूँ और दोनों से काम के वेब ऐप बनाता हूँ।',
    message: 'मुझे संदेश भेजें', cv: 'CV डाउनलोड', shipped: 'प्रोजेक्ट बनाए', live: 'लाइव डेमो', interning: 'अभी इंटर्नशिप',
    tech: 'टेक <b>स्टैक</b>', eWork: 'चुना हुआ काम', hWork: 'चुने हुए प्रोजेक्ट',
    all: 'सभी', shop: 'शॉपिंग', tools: 'टूल', learn: 'सीखना', details: 'विवरण', demo: 'लाइव डेमो',
    sample: 'यह नमूना टाइमलाइन है। config.js में अपने पड़ाव डालें।',
    eSkills: 'कौशल और टूल', hSkills: 'मैं क्या करता हूँ।', cards: 'कार्ड', globe: 'ग्लोब', hint: 'घुमाने के लिए खींचें। नाम देखने के लिए टूल पर टैप करें।',
    eAbout: 'मेरे बारे में', hAbout1: 'सोच-समझकर', hAbout2: 'फुल स्टैक इंजीनियरिंग।',
    dev: 'डेवलपर', view: 'प्रोफ़ाइल देखें', fRole: 'भूमिका', fBased: 'स्थान', fStage: 'मौजूदा पड़ाव', fEdu: 'शिक्षा', fAch: 'उपलब्धियाँ',
    internAt: 'इंटर्नशिप,', nowP: '(अभी)', aApp: 'वेब ऐप', aDemo: 'लाइव डेमो',
    hJourney: 'मेरा सफ़र', miles: 'पड़ाव पूरे', now: 'अभी', next: 'आगे',
    eContact: 'संपर्क · फुल-टाइम के लिए उपलब्ध', lets: 'आइए', words: ['बनाएँ', 'रचें', 'गढ़ें', 'सोचें'], rest: 'साथ मिलकर कुछ शानदार।',
    email: 'ईमेल', phone: 'फ़ोन', links: 'लिंक', copy: 'पता कॉपी करें', copied: 'कॉपी हो गया',
    form: 'संदेश भेजें', fName: 'आपका नाम', pName: 'आपका पूरा नाम', fEmail: 'ईमेल पता', fMsg: 'प्रोजेक्ट या सवाल', pMsg: 'बताइए आप क्या बना रहे हैं...', send: 'भेजें',
    eName: 'अपना नाम लिखें।', eEmail: 'name@site.com जैसा ईमेल लिखें।', eMsg: 'प्रोजेक्ट के बारे में एक पंक्ति लिखें।',
    sent: 'आपका ईमेल ऐप इस संदेश के साथ खुलना चाहिए। न खुले तो यहाँ लिखें:',
    top: 'ऊपर जाएँ', timeline: 'समय', built: 'मैंने क्या बनाया', stack: 'टेक स्टैक', close: 'बंद करें',
    noCv: 'यह बटन चालू करने के लिए config.js में अपनी CV फ़ाइल जोड़ें।', newTab: 'नए टैब में खोलें',
    theme: 'थीम बदलें', menu: 'मेनू खोलें', nextCard: 'अगला प्रोजेक्ट दिखाएँ',
  },
};
