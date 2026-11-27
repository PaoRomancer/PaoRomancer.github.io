// =====================================================================
// Site content — edit text, links and images here; the page updates itself.
// Bilingual fields use { en: '…', th: '…' }.
// =====================================================================

// Sections in page order (id = section id, key = label in data/i18n.js)
export const navItems = [
  { id: 'home', key: 'nav_home' },
  { id: 'aboutme', key: 'nav_about' },
  { id: 'projects', key: 'nav_projects' },
  { id: 'award', key: 'nav_award' },
  { id: 'expertise', key: 'nav_expertise' },
  { id: 'contact', key: 'nav_contact_s' },
]

export const socials = [
  { name: 'Facebook', link: 'https://www.facebook.com/', svg: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>` },
  { name: 'LinkedIn', link: 'https://www.linkedin.com/', svg: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>` },
  { name: 'GitHub', link: 'https://github.com/paoromancer', svg: `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg>` }
]

// ---- 01 About -------------------------------------------------------
export const educations = [
  {
    year: { en: '2024 – Present', th: '2024 – ปัจจุบัน' },
    university: { en: "King Mongkut's Institute of Technology Ladkrabang", th: 'สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง' },
    major: { en: 'Bachelor of Engineering Program in Computer Engineering', th: 'หลักสูตรวิศวกรรมศาสตรบัณฑิต สาขาวิชาวิศวกรรมคอมพิวเตอร์' },
    logo: '/images/KMITL_logo-BLiBFB9r.png',
    info: { en: 'Focus on Embedded Systems, Internet of Things, and Cloud Architectures. Developing a deep understanding of hardware-software integration.', th: 'เน้นระบบสมองกลฝังตัว อินเทอร์เน็ตของสรรพสิ่ง และสถาปัตยกรรมคลาวด์ เพื่อเข้าใจการทำงานร่วมกันของฮาร์ดแวร์และซอฟต์แวร์อย่างลึกซึ้ง' }
  },
  {
    year: '2020 – 2023',
    university: { en: 'Nawamintharachinuthit Horwang Nonthaburi School', th: 'โรงเรียนนวมินทราชินูทิศ หอวัง นนทบุรี' },
    major: { en: 'Science and Tech High School – Mathematics & Science Program', th: 'มัธยมศึกษาตอนปลาย แผนการเรียนวิทยาศาสตร์–คณิตศาสตร์' },
    logo: '/images/HWNLogo.png',
    info: { en: 'Focus on math and science subjects. Developed strong problem-solving skills and a passion for technology.', th: 'เน้นวิชาคณิตศาสตร์และวิทยาศาสตร์ ฝึกทักษะการแก้ปัญหา และเริ่มหลงใหลในเทคโนโลยี' }
  },
  {
    year: '2017 – 2019',
    university: { en: 'Nawamintharachinuthit Horwang Nonthaburi School', th: 'โรงเรียนนวมินทราชินูทิศ หอวัง นนทบุรี' },
    major: { en: 'Junior High School – Thai Program', th: 'มัธยมศึกษาตอนต้น หลักสูตรภาษาไทย' },
    logo: '/images/HWNLogo.png',
    info: { en: 'Focus on math and science subjects.', th: 'เน้นวิชาคณิตศาสตร์และวิทยาศาสตร์' }
  }
]

export const skills = [
  { name: 'Vue.js / Nuxt', percent: 90 },
  { name: 'IoT / C++ (ESP32)', percent: 85 },
  { name: 'Tailwind CSS', percent: 95 },
  { name: 'Node.js / Express', percent: 80 },
  { name: 'Python / Sensors', percent: 75 },
  { name: 'Git & Deployment', percent: 85 }
]

// "Equipment issued" list on the About sheet
export const kitIssued = ['Vue.js', 'Nuxt', 'ESP32', 'IoT', 'Python', 'C++', 'Node.js', 'MQTT', 'TailwindCSS', 'GSAP', 'Firebase', 'Linux']

// ---- 02 Research and Project ------------------------------------------
// tone = cover colourway (oxblood | ink | sand | cream); cover = short title printed on the book
export const projects = [
  {
    title: 'Automatic Audio Gain Adjustment System Based on Real Time Crowd Density',
    cover: 'Crowd-Aware Audio Gain',
    kind: 'project',
    tags: ['AI/ML', 'IoT', 'Audio DSP'],
    tone: 'oxblood',
    description: 'Team Projects 2 - Automatic Audio Gain Adjustment System Based on Real Time Crowd Density',
    image: '/images/proj1.1.png',
    link: '/pdf/proj1.1.pdf'
  },
  {
    title: 'iote.kmitl.ac.th new website mock up',
    cover: 'IoTE Website Redesign',
    kind: 'project',
    tags: ['Web Dev', 'UX/UI', 'Database'],
    tone: 'ink',
    description: 'The IoTE Website proposes a modernized, mobile-friendly platform for KMITL’s IoT and Information Engineering department. Key features include interactive study roadmaps, internship portals, and senior review forums. Built with Nuxt.js and MySQL, it aims to boost user engagement and streamline academic management.',
    image: '/images/proj2.png',
    link: 'https://67010635.consolutechcloud.com/'
  },
  {
    title: 'PinyoPlay: Touchless Audio Control',
    cover: 'PinyoPlay: Touchless Audio Control',
    kind: 'project',
    tags: ['Embedded', 'Sensors', 'HCI'],
    tone: 'sand',
    description: 'The touchless voice control system uses gesture sensors to perform actions such as adjusting volume, playing/pausing, and changing tracks. Processing is done via a microprocessor and displayed on an LCD screen. Designed for the elderly, it reduces complexity, reduces risk, and increases convenience, with customizable settings.',
    image: '/images/proj3.png',
    link: '/pdf/PinyoPlay Touchless Audio Control.pdf'
  },
  {
    title: 'WattsUp: Smart Energy Monitoring System',
    cover: 'WattsUp: Smart Energy Monitor',
    kind: 'project',
    tags: ['IoT', 'Embedded', 'Energy'],
    tone: 'cream',
    description: 'The WattsUp: Smart Energy Monitoring System is a smart energy management solution designed to monitor and control household power consumption in real time. It uses an ESP32 microcontroller connected to a PZEM-004T V3.0 sensor to measure voltage, current, power, and energy consumption.',
    image: '/images/proj4.1.jpg',
    link: '/pdf/proj4.pdf'
  },
  {
    title: 'DoorKeeper: Smart Door Lock Guard',
    cover: 'DoorKeeper: Smart Door Lock Guard',
    kind: 'project',
    tags: ['IoT', 'Dashboard', 'Security'],
    tone: 'oxblood',
    description: 'Monitoring | Count the number of people entering/exiting and display the results via the Dashboard in real time. Controlling | Can control the opening and closing remotely via the dashboard. Data Storage | Store the name and time of people entering/exiting in Google Sheet. Notification | Notify via Line Notify',
    image: '/images/proj5.png',
    link: '/pdf/DoorKeeper.pdf'
  },
]

// Publications & Research shelf: add papers here and they appear as books. Example:
// {
//   title: 'Full paper title',
//   cover: 'Short cover title',
//   kind: 'paper',
//   tags: ['AI/ML', 'Computer Vision'],
//   tone: 'ink',
//   description: 'Abstract…',
//   image: '/images/paper1.png',
//   link: '/pdf/paper1.pdf'
// },
export const publications = []

// ---- 03 Honors & Awards ------------------------------------------------
// rank = what the record says you earned; tilt = how crooked the paper sits on the pile
export const awards = [
  {
    year: '2025',
    title: 'GHB Hackathon 2025',
    rank: { en: '1st Runner-up', th: 'รองชนะเลิศอันดับ 1' },
    organization: 'The Government Housing Bank (GHB) × Thammasat University',
    image: '/images/award1.jpg',
    tilt: -1.2
  },
  {
    year: '2024',
    title: 'KrungsriUniVerse × KMITL Hackathon',
    rank: { en: 'Competitor', th: 'ผู้เข้าแข่งขัน' },
    organization: 'KrungsriUniVerse × KMITL',
    image: '/images/award2.jpg',
    tilt: 1.4
  },
  {
    year: '2023',
    title: 'Young Game Dev — CAMT',
    rank: { en: 'Participant', th: 'ผู้เข้าร่วม' },
    organization: 'CAMT, Chiang Mai University',
    image: '/images/award3.jpg',
    tilt: -0.8
  }
]

// ---- 04 University Expertise -------------------------------------------
// Engineering Gallery — drop a photo path into `image` (e.g. '/images/gallery/lab1.jpg').
// layout: feature | portrait | wide | square  ·  chapter: lab | build | campus
export const gallery = [
  {
    image: '/images/gallery/pic_kmitl_01.jpg', layout: 'feature', chapter: 'lab', place: 'KMITL', year: '2025',
    title: { en: 'Late night at the embedded lab', th: 'คืนหนึ่งในแล็บสมองกลฝังตัว' },
    caption: { en: 'Flashing firmware and chasing a timing bug on the bench oscilloscope.', th: 'แฟลชเฟิร์มแวร์และไล่หาบั๊กเรื่องจังหวะเวลาด้วยออสซิลโลสโคป' }
  },
  {
    image: '/images/gallery/pic_kmitl_02.jpg', layout: 'portrait', chapter: 'build', place: 'KMITL', year: '2025',
    title: { en: 'Soldering the first prototype', th: 'บัดกรีต้นแบบตัวแรก' },
    caption: { en: 'From breadboard to a hand-soldered board that survived the demo.', th: 'จากเบรดบอร์ดสู่แผงวงจรบัดกรีมือที่รอดมาจนถึงวันเดโม' }
  },
  {
    image: '/images/gallery/pic_kmitl_03.jpg', layout: 'wide', chapter: 'build', place: 'KMITL', year: '2024',
    title: { en: 'Project day at the faculty', th: 'วันนำเสนอโปรเจกต์ที่คณะ' },
    caption: { en: 'Showing a working build to lecturers and visitors.', th: 'นำเสนองานที่ใช้งานได้จริงให้อาจารย์และผู้มาเยี่ยมชม' }
  },
  {
    image: '/images/gallery/pic_kmitl_04.jpg', layout: 'square', chapter: 'campus', place: 'KMITL', year: '2024',
    title: { en: 'Hackathon weekend', th: 'สุดสัปดาห์แฮกกาธอน' },
    caption: { en: 'Forty-eight hours, one team, too much coffee.', th: 'สี่สิบแปดชั่วโมง หนึ่งทีม กับกาแฟอีกหลายแก้ว' }
  },
  {
    image: '/images/gallery/pic_kmitl_05.jpg', layout: 'square', chapter: 'campus', place: 'KMITL', year: '2023',
    title: { en: 'Faculty activities', th: 'กิจกรรมคณะ' },
    caption: { en: 'Workshops, open house and helping the juniors.', th: 'เวิร์กช็อป งานเปิดบ้าน และช่วยรุ่นน้อง' }
  },
  {
    image: '/images/gallery/pic_kmitl_06.jpg', layout: 'square', chapter: 'campus', place: 'KMITL', year: '2023',
    title: { en: 'Faculty activities', th: 'กิจกรรมคณะ' },
    caption: { en: 'Workshops, open house and helping the juniors.', th: 'เวิร์กช็อป งานเปิดบ้าน และช่วยรุ่นน้อง' }
  }
]
