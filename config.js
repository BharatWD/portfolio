// ─────────────────────────────────────────────────────────────
//  EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
//  Text written as { en, hi } switches with the language button.
//  The projects, dates and milestones below are sample content.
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
  stats: { projects: 6, lead: 2, team: 2, demos: 4 },

  bio: [
    { en: 'I study web programming and build full-stack apps with React, Vue, Laravel and Node.js.',
      hi: 'मैं वेब प्रोग्रामिंग पढ़ता हूँ और React, Vue, Laravel और Node.js से फुल-स्टैक ऐप बनाता हूँ।' },
    { en: 'Six projects so far, some solo and some with a team. I led two of them and tested what I built on the rest. I like plain communication, readable code and shipping when I said I would.',
      hi: 'अब तक छह प्रोजेक्ट, कुछ अकेले और कुछ टीम के साथ। दो में मैंने टीम का नेतृत्व किया और बाकी में अपना काम खुद टेस्ट किया। मुझे साफ बातचीत, पढ़ने लायक कोड और समय पर काम पूरा करना पसंद है।' },
  ],

  marquee: ['Vue.js', 'React', 'Laravel', 'TypeScript', 'JavaScript', 'Node.js', 'Tailwind CSS', 'MySQL', 'Redis'],

  // cat: 'full' | 'front' | 'lead'   cover: name of a cover in app.js, or an image file such as 'shop.png'
  projects: [
    { title: 'Plant Shop', cat: 'front', date: 'Oct 2025', badge: '', cover: 'shop', demo: '', role: 'Frontend Developer',
      about: { en: 'A phone-first storefront for houseplants with a working cart and a dark mode.', hi: 'घर के पौधों की फोन-फर्स्ट दुकान, चलती हुई कार्ट और डार्क मोड के साथ।' },
      built: ['Slide-out cart with a running total that survives a page refresh.', 'Theme toggle that follows the system setting until the visitor picks one.', 'Reusable sections for categories, offers and new arrivals.'],
      tech: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript'] },
    { title: 'Layout Notes', cat: 'front', date: 'Jul 2026', badge: '', cover: 'notes', demo: '', role: 'Designer and Developer',
      about: { en: 'Interactive notes that teach interface basics by letting you change the example.', hi: 'इंटरैक्टिव नोट्स जो उदाहरण बदलकर इंटरफ़ेस की बुनियाद सिखाते हैं।' },
      built: ['Nine lessons, each with a live playground.', 'Progress saved in the browser, with a reset.', 'Keyboard-friendly navigation between lessons.'],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Figma'] },
    { title: 'Event Desk', cat: 'full', date: 'Sep 2026', badge: 'LEAD', cover: 'desk', demo: '', role: 'Team Lead, Full Stack',
      about: { en: 'Event registration and check-in with an admin dashboard for staff.', hi: 'इवेंट रजिस्ट्रेशन और चेक-इन, स्टाफ के लिए एडमिन डैशबोर्ड के साथ।' },
      built: ['Public sign-up form with QR check-in at the door.', 'Roles for admins, organisers and volunteers.', 'Attendance reports by event and by month.'],
      tech: ['Vue.js', 'Laravel', 'MySQL', 'Docker'] },
    { title: 'Leave Planner', cat: 'full', date: 'Jul 2026', badge: 'TEAM', cover: 'leave', demo: null, role: 'Full Stack Developer',
      about: { en: 'Students ask for leave, teachers approve it, and everyone sees one calendar.', hi: 'छात्र छुट्टी माँगते हैं, शिक्षक मंज़ूर करते हैं, और सबको एक ही कैलेंडर दिखता है।' },
      built: ['Request flow with approve, decline and comment.', 'Calendar that shows approved and pending days.', 'Email notice on each decision.'],
      tech: ['Vue.js', 'Laravel', 'MySQL', 'REST API'] },
    { title: 'Handy', cat: 'full', date: 'Apr 2026', badge: 'TEAM', cover: 'handy', demo: null, role: 'Developer and QA',
      about: { en: 'Book a home repair, follow the visit and pay after the job.', hi: 'घर की मरम्मत बुक करें, विज़िट देखें और काम के बाद भुगतान करें।' },
      built: ['Booking flow with live time slots.', 'Cached search for nearby workers.', 'Test plan and bug tracking for the team.'],
      tech: ['React', 'Node.js', 'MySQL', 'Redis'] },
    { title: 'Spendwise', cat: 'lead', date: 'Jan 2026', badge: 'LEAD', cover: 'spend', demo: '', role: 'Team Lead',
      about: { en: 'Income, spending, budgets and savings goals on one screen.', hi: 'आमदनी, खर्च, बजट और बचत के लक्ष्य एक ही स्क्रीन पर।' },
      built: ['Monthly chart and category breakdown.', 'Budgets that warn before you overspend.', 'Export to CSV.'],
      tech: ['JavaScript', 'PHP', 'MySQL', 'Bootstrap'] },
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
    { tag: { en: 'Term 2', hi: 'टर्म 2' }, date: 'Oct 2025', state: 'done', title: { en: 'Web design and Git', hi: 'वेब डिज़ाइन और Git' }, text: { en: 'Built the Plant Shop.', hi: 'Plant Shop बनाया।' }, tools: ['HTML & CSS', 'Git'] },
    { tag: { en: 'Term 3', hi: 'टर्म 3' }, date: 'Jan 2026', state: 'done', title: { en: 'JavaScript, PHP and databases', hi: 'JavaScript, PHP और डेटाबेस' }, text: { en: 'Led the Spendwise team.', hi: 'Spendwise टीम का नेतृत्व किया।' }, tools: [] },
    { tag: { en: 'Team 1', hi: 'टीम 1' }, date: 'Mar – Apr 2026', state: 'done', title: { en: 'Handy', hi: 'Handy' }, text: { en: 'Built and tested a booking platform.', hi: 'बुकिंग प्लेटफ़ॉर्म बनाया और टेस्ट किया।' }, tools: ['React', 'Node.js', 'Redis'] },
    { tag: { en: 'Term 4', hi: 'टर्म 4' }, date: '2026', state: 'done', title: { en: 'OOP, Laravel and Vue', hi: 'OOP, Laravel और Vue' }, tools: [] },
    { tag: { en: 'Team 2', hi: 'टीम 2' }, date: 'Jul 2026', state: 'done', title: { en: 'Leave Planner', hi: 'Leave Planner' }, text: { en: 'Leave requests and approvals.', hi: 'छुट्टी के अनुरोध और मंज़ूरी।' }, tools: ['Vue.js', 'Laravel'] },
    { tag: { en: 'Project', hi: 'प्रोजेक्ट' }, date: 'Sep 2026', state: 'done', title: { en: 'Shipped to production', hi: 'प्रोडक्शन में लॉन्च' }, text: { en: 'Led the Event Desk launch.', hi: 'Event Desk लॉन्च का नेतृत्व किया।' }, tools: [] },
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
    message: 'Send me a message', cv: 'Download CV', shipped: 'Projects shipped', leadTimes: 'Times team lead', interning: 'Interning now',
    tech: 'Tech <b>stack</b>', eWork: 'Selected work', hWork: 'Selected Projects',
    all: 'All', full: 'Full Stack', front: 'Frontend', lead: 'Team Lead', details: 'Details', demo: 'Live demo',
    sample: 'Sample projects and dates. Swap in your own in config.js.',
    eSkills: 'Skills & tools', hSkills: 'What I do.', cards: 'Cards', globe: 'Globe', hint: 'Drag to spin. Tap or hover a tool to see its name.',
    eAbout: 'About me', hAbout1: 'A thoughtful approach', hAbout2: 'to full stack engineering.',
    dev: 'Developer', view: 'View profile', fRole: 'Role', fBased: 'Based in', fStage: 'Current stage', fEdu: 'Education', fAch: 'Achievements',
    internAt: 'Internship at', nowP: '(Now)', aTeam: 'Team Project', aLead: 'Team Lead', aDemo: 'Live demo',
    hJourney: 'My Journey', miles: 'Milestones reached', now: 'Now', next: 'Up next',
    eContact: 'Contact · Open to full-time roles', lets: "Let's", words: ['build', 'create', 'develop', 'design'], rest: 'something incredible together.',
    email: 'Email', phone: 'Phone', links: 'Links', copy: 'Copy address', copied: 'Copied',
    form: 'Send a message', fName: 'Your name', pName: 'Your full name', fEmail: 'Email address', fMsg: 'Project or inquiry details', pMsg: "Tell me about what you're building...", send: 'Send inquiry',
    eName: 'Add your name.', eEmail: 'Enter an email like name@site.com.', eMsg: 'Write a line about the project.',
    sent: 'Your email app should now be open with this message ready to send. If it is not, write to',
    top: 'Back to top', timeline: 'Timeline', built: 'What I built', stack: 'Tech stack', close: 'Close',
    noCv: 'Add your CV file in config.js to turn this button on.', noDemo: 'Add a live link for this project in config.js.',
    theme: 'Switch theme', menu: 'Open menu', nextCard: 'Show the next project',
  },
  hi: {
    work: 'काम', skills: 'कौशल', about: 'परिचय', contact: 'संपर्क',
    open: 'फुल-टाइम के लिए उपलब्ध', h1a: 'डिजिटल अनुभव', h1b: 'बनाता हूँ।',
    role: 'वेब डेवलपर', roleUp: 'वेब डेवलपर',
    intro: 'नमस्ते, मैं <b>{name}</b> हूँ। मैं साफ इंटरफ़ेस डिज़ाइन करता हूँ, भरोसेमंद API लिखता हूँ और दोनों से काम के वेब ऐप बनाता हूँ।',
    message: 'मुझे संदेश भेजें', cv: 'CV डाउनलोड', shipped: 'प्रोजेक्ट पूरे', leadTimes: 'बार टीम लीड', interning: 'अभी इंटर्नशिप',
    tech: 'टेक <b>स्टैक</b>', eWork: 'चुना हुआ काम', hWork: 'चुने हुए प्रोजेक्ट',
    all: 'सभी', full: 'फुल स्टैक', front: 'फ्रंटएंड', lead: 'टीम लीड', details: 'विवरण', demo: 'लाइव डेमो',
    sample: 'ये नमूना प्रोजेक्ट और तारीखें हैं। config.js में अपने डालें।',
    eSkills: 'कौशल और टूल', hSkills: 'मैं क्या करता हूँ।', cards: 'कार्ड', globe: 'ग्लोब', hint: 'घुमाने के लिए खींचें। नाम देखने के लिए टूल पर टैप करें।',
    eAbout: 'मेरे बारे में', hAbout1: 'सोच-समझकर', hAbout2: 'फुल स्टैक इंजीनियरिंग।',
    dev: 'डेवलपर', view: 'प्रोफ़ाइल देखें', fRole: 'भूमिका', fBased: 'स्थान', fStage: 'मौजूदा पड़ाव', fEdu: 'शिक्षा', fAch: 'उपलब्धियाँ',
    internAt: 'इंटर्नशिप,', nowP: '(अभी)', aTeam: 'टीम प्रोजेक्ट', aLead: 'टीम लीड', aDemo: 'लाइव डेमो',
    hJourney: 'मेरा सफ़र', miles: 'पड़ाव पूरे', now: 'अभी', next: 'आगे',
    eContact: 'संपर्क · फुल-टाइम के लिए उपलब्ध', lets: 'आइए', words: ['बनाएँ', 'रचें', 'गढ़ें', 'सोचें'], rest: 'साथ मिलकर कुछ शानदार।',
    email: 'ईमेल', phone: 'फ़ोन', links: 'लिंक', copy: 'पता कॉपी करें', copied: 'कॉपी हो गया',
    form: 'संदेश भेजें', fName: 'आपका नाम', pName: 'आपका पूरा नाम', fEmail: 'ईमेल पता', fMsg: 'प्रोजेक्ट या सवाल', pMsg: 'बताइए आप क्या बना रहे हैं...', send: 'भेजें',
    eName: 'अपना नाम लिखें।', eEmail: 'name@site.com जैसा ईमेल लिखें।', eMsg: 'प्रोजेक्ट के बारे में एक पंक्ति लिखें।',
    sent: 'आपका ईमेल ऐप इस संदेश के साथ खुलना चाहिए। न खुले तो यहाँ लिखें:',
    top: 'ऊपर जाएँ', timeline: 'समय', built: 'मैंने क्या बनाया', stack: 'टेक स्टैक', close: 'बंद करें',
    noCv: 'यह बटन चालू करने के लिए config.js में अपनी CV फ़ाइल जोड़ें।', noDemo: 'config.js में इस प्रोजेक्ट का लाइव लिंक जोड़ें।',
    theme: 'थीम बदलें', menu: 'मेनू खोलें', nextCard: 'अगला प्रोजेक्ट दिखाएँ',
  },
};
