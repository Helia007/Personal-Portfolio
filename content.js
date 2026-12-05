/* ═══════════════════════════════════════════════════════════════════════════
   ✏️  content.js  —  THIS IS THE ONLY FILE YOU NEED TO EDIT
   ═══════════════════════════════════════════════════════════════════════════

   Everything on the website lives here. Change the text between the 'quotes'
   and save. Refresh the page — done.

   THREE RULES SO NOTHING BREAKS:
     1. Only change text INSIDE the 'single quotes'.
     2. Every line ends with a comma  ,
     3. For an apostrophe inside text write  \'   (e.g. 'I\'m')

   ⚠️ A NOTE ON THIS DESIGN
   This site is built on restraint. The empty space is doing work — it is what
   makes it feel expensive. Every sentence you add takes some of that away.
   If you can say it in five words, say it in five.

   JUMP TO A SECTION:
     [1] PROFILE ....... name, location, email, links
     [2] OPENER ........ the first black screen
     [3] PROJECTS ...... ⭐ the gallery
     [4] SKILLS ........ your disciplines
     [5] ABOUT ......... the big line, your photo, a few lines, credentials
     [6] CONTACT ....... the closing screen
   ═══════════════════════════════════════════════════════════════════════════ */

window.PORTFOLIO = {

/* ═══════════════════════════════════════════════════════════════════════════
   [1] PROFILE
   ═══════════════════════════════════════════════════════════════════════════ */
profile: {
  name:     'Helia Amini',
  initials: 'HA',                          // used for the logo and as a photo fallback
  location: 'Eindhoven, Netherlands',
  email:    'helia.amini@outlook.com',       // ← your real email
  resume:   'assets/resume.pdf',           // ← replace that file with your CV

  // Shown as small text links at the bottom. Add or delete lines freely.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/heliaamini' },
    { label: 'GitHub',   url: 'https://github.com/Helia007' },
  ],
},

/* ═══════════════════════════════════════════════════════════════════════════
   [2] OPENER  —  the first thing anyone sees. Keep it to one line.
   ═══════════════════════════════════════════════════════════════════════════ */
opener: {
  index: 'Portfolio — 2026',               // the small rotated label on the left edge
  line:  ' ',

  // The three columns under your name. Delete one to show two.
  meta: [
    { label: 'Based in', value: 'Eindhoven, NL' },
    { label: 'Education', value: 'EE + Psychology & Technology, TU/e' },
    { label: 'Status',   value: 'Open to internships & part-time roles' },
  ],
},

/* ═══════════════════════════════════════════════════════════════════════════
   [3] ⭐ PROJECTS  —  the gallery
   ═══════════════════════════════════════════════════════════════════════════

   HOW TO ADD ONE
   ──────────────
   Copy the template below, paste it into the list, fill it in.
   The site numbers them, builds the filter links, and lays out the grid
   for you. Add 3 or add 30 — it holds.

   ── TEMPLATE — copy from here ────────────────────────────────────────────
   {
     title:    'Name of the project',
     group:    'Projects',                      // one of workGroups below
     category: 'Engineering',                   // becomes a filter link
     year:     '2026',
     role:     'What you did',
     status:   '',                              // 'In progress' / '' 
     featured: false,                           // true = shown first in the gallery
     summary:  'One sentence. It appears in the popup, not on the grid.',
     image:    'assets/projects/my-photo.jpg',  // '' = quiet placeholder
     icon:     'bulb',                          // drawn tile when there is no image (see .pages.yml for names)
     gallery:  [],
     tags:     ['Skill one', 'Skill two'],
     highlights: [
       'A bullet about what you did.',
       'A bullet about the result.',
     ],
     links: [
       { label: 'View project', url: 'https://...' },
     ],
   },
   ── to here ──────────────────────────────────────────────────────────────

   PICTURES
   ────────
   Drop files into  assets/projects/  then write the name here.
   Best size: 1600 × 1000 px. Lowercase filenames, no spaces.
   This design leans on images — a real photo beats a placeholder every time.
   ═══════════════════════════════════════════════════════════════════════════ */
// Work is shown in these groups, in this order. Give each project a group: '...'
workGroups: ['Student teams & competitions', 'Challenges & collaborations', 'Projects'],

projects: [

  {
    title:    'iGEM 2026 · Project RESTART',
    group:    'Student teams & competitions',
    category: 'Research',
    year:     '2026',
    role:     'Human Practices Captain',
    status:   'Gold Medal',
    featured: true,
    summary:  'A synthetic-biology project on targeted immunosuppression in organ transplantation, awarded a Gold Medal at iGEM 2026 (Overgraduate).',
    image:    'assets/projects/igem-pitch.jpg',
    gallery:  ['assets/projects/igem-jamboree.jpg', 'assets/projects/igem-contest.jpg', 'assets/projects/igem-team.jpg'],
    tags:     ['Qualitative research', 'Stakeholder engagement', 'Pitching'],
    highlights: [
      'Led stakeholder engagement and qualitative research with patients, clinicians, researchers and industry experts.',
      'Turned their input into decisions that shaped the project.',
      'Pitched the project at the TU/e Contest 2026 final, where the team finished 2nd runner-up.',
      'Presented with the team at the iGEM Grand Jamboree in Paris (November 2026).',
    ],
    links: [],
  },

  {
    title:    'Team IGNITE',
    group:    'Student teams & competitions',
    category: 'Student team',
    year:     '2026',
    role:     'Team member',
    status:   'Just joined',
    featured: false,
    summary:  'TU/e\'s Art & Tech student team, designing and building interactive light installations, known for its work at GLOW Eindhoven.',
    image:    'assets/projects/ignite-logo.jpg',
    icon:     'bulb',                        // used only if the image is missing
    gallery:  [],
    tags:     ['Electronics', 'Interactive light', 'Teamwork'],
    highlights: [
      'Joined in December 2026.',
      'Learning how interactive light installations are designed, built and programmed.',
    ],
    links: [
      { label: 'About Team IGNITE', url: 'https://www.tue.nl/universiteit/community/team-ignite' },
    ],
  },

  {
    title:    'Where Should the Next Robot Go?',
    group:    'Challenges & collaborations',
    category: 'Strategy',
    year:     '2026',
    role:     'Research, idea, slides and pitch',
    status:   '',
    featured: true,
    summary:  'A consulting challenge for Ballast Nedam at the AI & Data Summit (Soapbox Challenges, Microsoft): a decision framework for where construction robots add value.',
    image:    'assets/projects/robot-framework-pitch.jpg',
    gallery:  ['assets/projects/robot-framework-pitch-full.jpg', 'assets/projects/robot-framework-teamwork.jpg', 'assets/projects/robot-framework-team.jpg'],
    tags:     ['Decision frameworks', 'Robotics strategy', 'Research', 'Pitching'],
    highlights: [
      'As a team, built a weighted scoring framework: use a robot, test it first, or keep people.',
      'Applied it to the company\'s bricklaying robot across 7 use cases, using real project data.',
      'Researched construction robotics, built the slides and pitched to the judges.',
    ],
    links: [],
  },

  {
    title:    'Laser Communication System',
    group:    'Projects',
    category: 'Engineering',
    year:     '2026',
    role:     'Tracking software, message board and integration',
    status:   'In progress',
    featured: true,
    summary:  'A team of 7+ building a system that sends text messages by laser to a moving "satellite", using PYNQ-Z2 boards programmed in C.',
    image:    'assets/projects/laser-mirrors.jpg',
    gallery:  ['assets/projects/laser-board.jpg', 'assets/projects/laser-pynq.jpg'],
    tags:     ['Embedded C', 'UART', 'PWM servo control', 'Optical communication'],
    highlights: [
      'Tracking: calculating mirror angles from the satellite\'s position and steering the laser with PWM-controlled servos.',
      'Message board: parsing JSON packets and passing data between boards over UART.',
      'Co-writing the system design document: requirements, design choices and test plans.',
    ],
    links: [],
  },

  {
    title:    'Assistive Technology for Visually Impaired Children',
    group:    'Projects',
    category: 'Engineering',
    year:     '2024–25',
    role:     'Concept, CAD and prototyping',
    status:   '',
    featured: false,
    summary:  'A learning device built with former LightHouse school members in The Hague, closing the gap for visually impaired children in mainstream classrooms.',
    image:    'assets/projects/lighthouse-parts.jpg',
    gallery:  ['assets/projects/lighthouse-box.jpg', 'assets/projects/lighthouse-drawing.jpg'],
    tags:     ['Product Development', 'CAD', 'Inclusive design'],
    highlights: [
      'Interviewed teachers and specialists to find where existing classroom material fails.',
      'Turned those findings into a physical concept, iterated across several CAD versions.',
    ],
    links: [],
  },


  /* ⬆️ ADD YOUR NEXT PROJECT RIGHT HERE — paste the template from above ⬆️ */

],

/* ═══════════════════════════════════════════════════════════════════════════
   [4] SKILLS  —  one block per discipline. Copy a { } block to add another.
   ═══════════════════════════════════════════════════════════════════════════ */
skills: [
  {
    group: 'Electrical & Hardware',
    items: ['Circuit Analysis', 'Signals & Systems', 'Embedded C (PYNQ-Z2)', 'UART & PWM', 'CAD & Prototyping'],
  },
  {
    group: 'Software & Data',
    items: ['C', 'MATLAB', 'R', 'Python (basics)', 'Data Analysis'],
  },
  {
    group: 'Research',
    items: ['Qualitative & quantitative research design', 'Stakeholder interviews', 'User research'],
  },
  {
    group: 'Working Practice',
    items: ['Presenting & pitching', 'Teamwork', 'Leadership', 'English · Persian · Spanish · Portuguese · Dutch'],
  },
],

/* ═══════════════════════════════════════════════════════════════════════════
   [5] ABOUT  —  short. Two paragraphs is the ceiling.
   ═══════════════════════════════════════════════════════════════════════════ */
about: {
  // The one big line at the top of the page. Two sentences maximum.
  lead: 'Bridging the gap between intelligent technology and human behaviour.',

  photo:    'assets/photo.jpg',            // '' shows your initials instead
  photoAlt: 'Helia Amini',

  text: [
    'I study Electrical Engineering alongside Psychology & Technology at Eindhoven University of Technology, specialising in robotics. One teaches me how systems are built; the other, how we perceive and use them.',
    'Right now I\'m building a laser communication system in C and have just joined Team IGNITE. Before that, I led stakeholder research for TU/e\'s iGEM team, which won a Gold Medal in 2026.',
  ],

  // One quiet list. Add a line for anything worth showing.
  // Certificates. Add url to make "View certificate" appear.
  credentials: [
    { title: 'Entrepreneurship',                            org: 'iD Tech · Harvard Business Publishing Education', date: 'May 2023', url: 'assets/certificates/entrepreneurship-2023.jpg' },
    { title: 'The Complete Web Developer: Zero to Mastery', org: 'Udemy · 35 hours',                                date: 'Aug 2020', url: 'assets/certificates/web-developer-2020.jpg' },
  ],
},

/* ═══════════════════════════════════════════════════════════════════════════
   [6] CONTACT  —  the closing screen
   ═══════════════════════════════════════════════════════════════════════════ */
contact: {
  line: 'Available for internships and collaborations.',
  note: '',                                 // optional small line under the email
},

footer: {
  note: '  ',
},

};
