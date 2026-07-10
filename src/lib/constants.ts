export const SITE_CONFIG = {
  name: 'Razin Rayees',
  title: 'Razin Rayees - CS Student & Developer',
  description: 'CS student passionate about putting my skills to use. Explore my projects, certificates, and get in touch.',
  url: 'https://razin.in',
  author: {
    name: 'Razin Rayees',
    email: 'razin.rayeesk@gmail.com',
    linkedin: 'https://linkedin.com/in/razinrayees',
    github: 'https://github.com/razinrayees'
  }
};

export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' }
];

export const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';
