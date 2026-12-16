/**
 * ============================================================
 *  ZORVEX AURA — SITE CONFIGURATION
 * ============================================================
 *  Everything editable lives in this one file:
 *  social links, email, biography, profile image, projects
 *  and gallery images.
 *
 *  Replace the placeholder values below (nothing else needs
 *  to be touched — the whole site updates automatically).
 * ============================================================
 */
export const siteConfig = {
  brand: 'ZORVEX AURA',
  brandImage: '/file_0000000003d48211b4c715661ee06910.png',
  tagline: 'BEYOND LIMITS. BEYOND IMAGINATION.',
  heroTitleLines: ['ZORVEX', 'AURA'],
  heroSubtitle: 'GAMER • DEVELOPER • VIDEO EDITOR',
  heroTagline: '"Creating Beyond Ordinary."',

  /**
   * Social links — replace each URL with the real one.
   * Every card, button and footer link reads from here.
   */
  socials: [
    {
      id: 'youtube',
      label: 'YOUTUBE',
      handle: '@zorvex__aura',
      url: 'https://youtube.com/@zorvex_aura?si=jOV0dNRxZWGtOjPs',
      action: 'SUBSCRIBE',
      blurb: 'Cinematic edits, gameplay and creator content.',
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      handle: '@zorvex__aura',
      url: 'https://www.instagram.com/zorvex__aura?lqvp=MWx0ZnJmdXQxM2Zsdg==',
      action: 'FOLLOW',
      blurb: 'Behind the scenes, stories and daily posts.',
    },
    {
      id: 'telegram',
      label: 'TELEGRAM',
      handle: 'ZORVEX AURA',
      url: 'https://t.me/hrex007',
      action: 'JOIN CHANNEL',
      blurb: 'The community hub — updates, drops and more.',
    },
    {
      id: 'github',
      label: 'GITHUB',
      handle: 'zorvexaura',
      url: 'https://github.com/zorvexaura',
      action: 'EXPLORE PROJECTS',
      blurb: 'Open-source code, tools and experiments.',
    },
  ],

  /** Background song (plays from this link — replace the URL to change the song) */
  song: {
    title: 'ZORVEX AURA THEME',
    url: 'https://files.catbox.moe/l7wfwx.mp3',
  },

  /** Only this account can add / delete videos (also enforced in the database). */
  adminEmail: 'd89862403@gmail.com',

  /** Contact */
  email: 'd89862403@gmail.com',

  /** About */
  about: {
    title: 'WHO IS ZORVEX?',
    bio: 'ZORVEX AURA is a digital creator focused on gaming, cinematic editing, technology and creative development.',
    bioLong:
      'From high-impact Free Fire edits to clean web experiences, every project is built with one obsession: craft. ZORVEX blends gaming culture with cinematic pacing and modern technology to create work that feels alive — sharp, dark and unmistakably premium.',
    image: '/file_0000000003d48211b4c715661ee06910.png',
    stats: [
      { value: 'GAMING', label: 'Gameplay & Community' },
      { value: 'EDITING', label: 'Cinematic Storytelling' },
      { value: 'CODE', label: 'Apps & Web Development' },
      { value: 'AI', label: 'Tech Experiments' },
    ],
  },

  /** My Work — replace image URLs and descriptions freely */
  projects: [
    {
      title: 'Free Fire Cinematic Edits',
      description:
        'High-energy cinematic montages with custom sound design, color grading and rhythmic pacing.',
      image:
        'https://images.pexels.com/photos/8102677/pexels-photo-8102677.jpeg?auto=compress&cs=tinysrgb&w=940',
      tag: 'VIDEO EDITING',
    },
    {
      title: 'Gaming Content',
      description:
        'Gameplay series, highlights and community-driven content built around a distinct visual identity.',
      image:
        'https://images.pexels.com/photos/9072376/pexels-photo-9072376.jpeg?auto=compress&cs=tinysrgb&w=940',
      tag: 'CONTENT',
    },
    {
      title: 'AI & Technology Projects',
      description:
        'Experiments with AI tooling, automation and emerging tech applied to creative workflows.',
      image:
        'https://images.pexels.com/photos/5380603/pexels-photo-5380603.jpeg?auto=compress&cs=tinysrgb&w=940',
      tag: 'AI & TECH',
    },
    {
      title: 'Android Applications',
      description:
        'Utility and gaming-focused Android apps designed with performance and clean UX in mind.',
      image:
        'https://images.pexels.com/photos/6489045/pexels-photo-6489045.jpeg?auto=compress&cs=tinysrgb&w=940',
      tag: 'MOBILE',
    },
    {
      title: 'Web Development',
      description:
        'Fast, modern web experiences — landing pages, portfolios and interactive builds.',
      image:
        'https://images.pexels.com/photos/14553704/pexels-photo-14553704.jpeg?auto=compress&cs=tinysrgb&w=940',
      tag: 'WEB',
    },
  ],

  /** Creator Gallery — swap in any image URLs */
  gallery: [
    {
      src: 'https://images.pexels.com/photos/9072216/pexels-photo-9072216.jpeg?auto=compress&cs=tinysrgb&w=940',
      alt: 'Neon-lit gaming arena',
    },
    {
      src: 'https://images.pexels.com/photos/6253568/pexels-photo-6253568.jpeg?auto=compress&cs=tinysrgb&w=940',
      alt: 'Video editing timeline',
    },
    {
      src: 'https://images.pexels.com/photos/30469973/pexels-photo-30469973.jpeg?auto=compress&cs=tinysrgb&w=940',
      alt: 'Gaming desk with RGB lighting',
    },
    {
      src: 'https://images.pexels.com/photos/1188751/pexels-photo-1188751.jpeg?auto=compress&cs=tinysrgb&w=940',
      alt: 'Editing timeline close-up',
    },
    {
      src: 'https://images.pexels.com/photos/7862505/pexels-photo-7862505.jpeg?auto=compress&cs=tinysrgb&w=940',
      alt: 'Headset on a neon gaming setup',
    },
    {
      src: 'https://images.pexels.com/photos/6424583/pexels-photo-6424583.jpeg?auto=compress&cs=tinysrgb&w=940',
      alt: 'Code on a dark monitor',
    },
    {
      src: 'https://images.pexels.com/photos/13071304/pexels-photo-13071304.jpeg?auto=compress&cs=tinysrgb&w=940',
      alt: 'Minimalist gaming setup',
    },
    {
      src: 'https://images.pexels.com/photos/9128853/pexels-photo-9128853.jpeg?auto=compress&cs=tinysrgb&w=940',
      alt: 'Stylish neon gaming desk',
    },
  ],

  footer: {
    quote: '"Built Different. Designed to Inspire."',
    copyright: '© 2026 ZORVEX AURA. All Rights Reserved.',
  },
};
