export interface NavigationItem {
  id: string;
  numeral: string;
  label: string;
  path: string;
  description: string;
  placement: 'none' | 'primary' | 'more';
}

export const NAVIGATION: NavigationItem[] = [
  {
    id: 'home',
    numeral: '00',
    label: 'Home',
    path: '/',
    description: 'The Opening — identity, flow, and overview of the archive.',
    placement: 'none',
  },
  {
    id: 'about',
    numeral: '01',
    label: 'About',
    path: '/about',
    description: 'English and Bengali biographies, education, and intellectual coordinates.',
    placement: 'primary',
  },
  {
    id: 'engineering',
    numeral: '02',
    label: 'Engineering',
    path: '/engineering',
    description: 'Fluid mechanics, thermodynamics, heat transfer, classical physics, and application work.',
    placement: 'primary',
  },
  {
    id: 'writing',
    numeral: '03',
    label: 'Writing & Publications',
    path: '/writing',
    description: 'Published Bengali books, unpublished manuscripts, essays, and literary fragments.',
    placement: 'primary',
  },
  {
    id: 'atelier',
    numeral: '04',
    label: 'O⁶ Atelier',
    path: '/atelier',
    description: 'Independent perfumery project, origin story, and HUSH.',
    placement: 'primary',
  },
  {
    id: 'beyond-the-syllabus',
    numeral: '05',
    label: 'Beyond the Syllabus',
    path: '/beyond-the-syllabus',
    description: 'Astronomy, quantum measurement, and open philosophical questions.',
    placement: 'more',
  },
  {
    id: 'mind-meaning-absurd',
    numeral: '06',
    label: 'Mind, Meaning & the Absurd',
    path: '/mind-meaning-absurd',
    description: 'Psychology, absurdism, scepticism, ethics, and belief.',
    placement: 'more',
  },
  {
    id: 'interests-journal',
    numeral: '07',
    label: 'Interests & Journal',
    path: '/interests-journal',
    description: 'Literature, music, audio, psychology, philosophy, coffee, and journal notes.',
    placement: 'more',
  },
  {
    id: 'contact',
    numeral: '08',
    label: 'Contact',
    path: '/contact',
    description: 'Direct correspondence, social profiles, and published author links.',
    placement: 'more',
  },
];

export const PRIMARY_NAV = NAVIGATION.filter((item) => item.placement === 'primary');
export const MORE_NAV = NAVIGATION.filter((item) => item.placement === 'more');
export const SECTION_NAV = NAVIGATION.filter((item) => item.id !== 'home');
