import { First, Second, Third, Fourth, Fifth } from '@/icons/ApproachIcons';

export const NAV_ITEMS = [
  {
    title: 'Main',
    href: 'main',
  },
  {
    title: 'About',
    href: 'about',
  },
  {
    title: 'Services',
    href: 'services',
  },
  {
    title: 'Approach',
    href: 'approach',
  },
  {
    title: 'Experience',
    href: 'experience',
  },
  {
    title: 'Contact',
    href: 'contact',
  },
];

export const CARDS = [
  {
    title: 'Design',
    description:
      'User-centered interfaces for web and mobile apps, shaped around usability and clarity. From wireframes and prototypes to consistent design systems, every screen is built to feel intuitive.',
    services: [
      ['Web app', 'Branding'],
      ['Mobile app', 'Logo'],
    ],
    number: '01.',
    classes: '',
  },
  {
    title: 'Fullstack development',
    description:
      'Modern, responsive websites and web applications written with clean, maintainable code. Focused on smooth functionality, solid architecture, and optimizing performance end to end.',
    services: [
      ['Online shop', 'Web application'],
      ['CMS', 'API Development'],
    ],
    number: '02.',
    classes: 'border-t border-gray-1/50',
  },
  {
    title: 'Mobile development',
    description:
      'Mobile applications built for everyday reliability across Android and modern devices. Every flow is tested manually and refined so the app feels fast, responsive, and dependable.',
    services: [['Android', 'IOS']],
    number: '03.',
    classes: 'border-t border-gray-1/50',
  },
];

export const EXPERIENCE_CARDS = [
  {
    title: 'Upwork Freelancing',
    description:
      'On Upwork, I help clients build responsive websites and mobile apps while making sure everything works reliably. From clean code to thorough testing, my focus is turning ideas into solid digital products.',
    services: [
      ['₹4,17,238 Earned', 'Rising Talent'],
      ['Full-Stack Dev', 'QA Testing'],
    ],
    number: '01.',
    classes: '',
  },
  {
    title: '[CCC] Test Suite Management',
    description:
      'I partnered with this client long-term to organize and automate their testing workflow. By keeping their test suites structured and catching issues early, we made every release smoother and more dependable.',
    services: [
      ['₹3,98,228 Earned', '5.0★ Rating'],
      ['QA Management', 'Test Automation'],
    ],
    number: '02.',
    classes: 'border-t border-gray-1/50',
  },
  {
    title: 'QA Testing Training',
    description:
      'I worked closely with the client to teach practical manual testing and quality assurance from the ground up. We focused on real-world test cases, bug reporting, and building confidence in everyday QA work.',
    services: [
      ['₹19,010 Earned', '5.0★ Rating'],
      ['Manual Testing', 'QA Engineering'],
    ],
    number: '03.',
    classes: 'border-t border-gray-1/50',
  },
  {
    title: 'Upwork Portfolio Projects',
    description:
      'Alongside client contracts, I built Pico to make personal finance tracking simple and a custom portfolio site to showcase my work. Both projects reflect my care for clean interfaces and everyday usability.',
    services: [
      ['Pico Finance App', 'Portfolio Website'],
      ['App Design', 'Web Development'],
    ],
    number: '04.',
    classes: 'border-t border-gray-1/50',
  },
];

export const APPROACH_CARDS = [
  {
    icon: First,
    title: 'Consultation',
    description:
      "We listen carefully to the customer's wishes and ideas about the project. Then we share our vision and, based on this exchange, come to a common agreement.",
  },
  {
    icon: Second,
    title: 'Joint review',
    description:
      'Then we start creating the design. After completion, we conduct a joint review, where the customer, if desired, can make changes.',
  },
  {
    icon: Third,
    title: 'Development',
    description: 'After the design is approved, we proceed to the actual development of the product.',
  },
  {
    icon: Fourth,
    title: 'Testing',
    description:
      'Once the development is complete, we thoroughly test each component of the product. Then we invite the customer for user testing.',
  },
  {
    icon: Fifth,
    title: 'Final result',
    description:
      'After testing and your feedback are complete, we deliver a polished, reliable product ready for real users—with clean code and ongoing support whenever you need updates.',
  },
];

export const RADIO_FIELDS = [
  {
    title: 'What type of services you want?',
    classes: 'mr-[2.25vw]',
    radioArray: [
      { name: 'Design/Branding', value: 'design/branding' },
      { name: 'Web Development', value: 'web-dev' },
      { name: 'Mobile Development', value: 'mobile-dev' },
      { name: 'All of the above', value: 'all-types' },
      { name: 'Other', value: 'other-service' },
    ],
    formKey: '_service',
  },
  {
    title: 'What is your budget category?',
    classes: '',
    radioArray: [
      { name: 'Under ₹25,000', value: '<25k-inr' },
      { name: '₹25,000 – ₹75,000', value: '25k-75k-inr' },
      { name: '₹75,000 – ₹1,50,000', value: '75k-1.5l-inr' },
      { name: '₹1,50,000+', value: '1.5l+-inr' },
    ],
    formKey: '_budget',
  },
  {
    title: 'Approximately how many pages will your project have?',
    classes: 'mr-[2.25vw]',
    radioArray: [
      { name: 'Less than 5', value: '<5' },
      { name: '6-10', value: '6-10' },
      { name: '11-20', value: '11-20' },
      { name: '20+', value: '20+' },
    ],
    formKey: '_pages',
  },
  {
    title: 'How quickly do you need the project?',
    classes: '',
    radioArray: [
      { name: 'As fast as possible', value: 'max-fast' },
      { name: 'High priority', value: 'high-prio' },
      { name: 'Regular time', value: 'regular' },
      { name: 'Take your time', value: 'take-your-time' },
    ],
    formKey: '_quickness',
  },
];

export const INPUT_FIELDS = [
  { label: 'Your name', name: 'first', classes: 'inline-block !w-[calc(50%-2vw)] mr-[4vw]', required: true },
  { label: 'Phone', name: 'phone', classes: 'inline-block !w-[calc(50%-2vw)]', type: 'tel', required: true },
  { label: 'Email', name: 'email', classes: '', type: 'email' },
  { label: 'Company name', name: 'company', classes: '', required: true },
  { label: 'Company website', name: 'websiteUrl', classes: '' },
];

export const BOOK_FORM_DEFAULT_STATE = {
  _service: null,
  _budget: null,
  _pages: null,
  _quickness: null,

  first: '',
  phone: '',
  email: '',
  company: '',
  websiteUrl: '',
  message: '',
  _trap: '',
};
