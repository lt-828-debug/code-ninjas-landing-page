const themes = {
  'Coding classes': ['<>', '#2874dc', '#eaf3ff', '#154b92'],
  'Robotics & teams': ['◎', '#07a5a3', '#e1f7f4', '#08716c'],
  'Camps': ['✦', '#df7645', '#fff1e7', '#94431e'],
  'Workshops & enrichment': ['+', '#8662ce', '#f2edff', '#6243a1'],
  'Events': ['✧', '#d05574', '#fcecf1', '#9a3453'],
  'Parties': ['✧', '#d05574', '#fcecf1', '#9a3453']
};
const programs = [
  {
    name: 'Code Ninjas JR', type: 'Coding classes', ages: [5, 7],
    summary: 'A playful first step into coding, sequencing, and problem-solving.',
    description: 'Young Ninjas explore coding through visual activities, games, and creative challenges with our Code Senseis. No reading is required.',
    availability: 'Ask about a free trial and current class times.'
  },
  {
    name: 'Code Ninjas CREATE', type: 'Coding classes', ages: [8, 14],
    summary: 'Make video games and level up from white belt to black belt.',
    description: 'Students build and debug their own games using real programming concepts. They progress at their own pace through a belt-based curriculum with guidance from a Code Sensei.',
    availability: 'Ask about a free trial, enrollment, and class times.'
  },
  {
    name: 'School Break Camps', type: 'Camps', ages: [5, 14],
    summary: 'Spend school breaks building games, robots, and creative tech projects.',
    description: 'Project-based camps run during school breaks. Past themes include Minecraft, Roblox, and Secret Agent Academy. Each camp has its own age range and schedule.',
    availability: 'Ask for the current camp schedule and openings.'
  },
  {
    id: 'jr-robotics', name: 'JR LEGO® Robotics', type: 'Robotics & teams',
    summary: 'Build with LEGO and see what happens when your creation can move.',
    description: 'Younger builders work through hands-on robotics challenges that introduce basic programming and engineering.',
    availability: 'Ask about the next intro session, eligible ages, and availability.'
  },
  {
    name: 'JR Robotics Competition', type: 'Robotics & teams', ageLabel: 'Kindergarten–2nd grade focus',
    summary: 'Practice with Sphero indi and solve challenges as a team.',
    description: 'This planned team program gives young learners a chance to use color tiles to guide a robot through a course. Practices focus on sequencing, testing, and teamwork.',
    availability: 'Ask about the interest list, competition eligibility, and practice dates.'
  },
  {
    name: 'FIRST® LEGO® League Challenge', type: 'Robotics & teams',
    summary: 'Design and program a robot for team missions.',
    description: 'Team members build, code, and refine a LEGO robot, work through shared challenges, and prepare for a FIRST LEGO League event.',
    availability: 'Ask about team eligibility, tryouts, and the next season.'
  },
  {
    name: 'ACSL Competition Prep', type: 'Robotics & teams', ageLabel: 'Elementary and Junior divisions',
    summary: 'Practice computer science and problem-solving for the American Computer Science League.',
    description: 'Students learn contest concepts and work through practice problems and mock contests. Division placement and preparation vary according to student experience.',
    availability: 'Ask about placement, current team openings, and the contest schedule.'
  },
  {
    id: 'stem-clubs', name: 'Coding & STEM Clubs', type: 'Workshops & enrichment',
    summary: 'Create something together in a small, project-focused group.',
    description: 'Club members plan projects, share ideas, and work through coding challenges together. Themes vary by session.',
    availability: 'Ask which clubs are meeting and who can join.'
  },
  {
    id: 'ai-learning', name: 'Build It with AI', type: 'Workshops & enrichment', ageLabel: 'Grades 5–8',
    summary: 'Use AI tools to create and refine your own projects.',
    description: 'A guided series for students to explore what AI can do through hands-on building, testing, and iteration.',
    availability: 'Ask about a future session.'
  },
  {
    name: 'After-School Programs', type: 'Workshops & enrichment',
    summary: 'Make time after school for hands-on technology projects.',
    description: 'Students explore coding and STEM activities with guidance from our local team. Program format and schedules may vary.',
    availability: 'Ask about current after-school options.'
  },
  {
    name: 'Homeschool Enrichment', type: 'Workshops & enrichment',
    summary: 'Explore group coding or STEM sessions for homeschool learners.',
    description: 'Contact the center to discuss hands-on options for individual homeschool learners or groups.',
    availability: 'Ask about group size, topics, and available times.'
  },
  {
    name: 'Custom Sessions', type: 'Workshops & enrichment',
    summary: 'Get focused support on a coding topic or project.',
    description: 'Tell us what your child wants to learn. We can discuss a session built around their experience and interests.',
    availability: 'Ask about instructor availability and pricing.'
  },
  {
    name: 'Coding & STEM Birthday Parties', type: 'Parties',
    summary: 'Celebrate with friends over game building and hands-on STEM challenges.',
    description: 'We can help plan a birthday celebration where kids build, experiment, and play together at the dojo.',
    availability: 'Ask about party formats, dates, and group size.'
  },
  {
    name: 'The Lost Island STEM IQ Room', type: 'Parties',
    ageLabel: 'Designed for ages 7–9', ages: [7, 9],
    summary: 'Work together to crack codes, unlock clues, and recover the island’s treasures.',
    description: 'Escape For Kids runs this facilitator-led puzzle adventure. Teams tackle tabletop STEM challenges and collect key cards that help them solve the final code.',
    availability: 'Ask about private parties and available dates.'
  },
  {
    name: 'Parents’ Night Out', type: 'Events',
    summary: 'An evening of games, coding, and supervised STEM activities.',
    description: 'Drop your child off for a special evening at the dojo. Activities vary by event.',
    availability: 'Ask when the next event is scheduled.'
  }
];

const regularPrograms = programs.filter(program => program.type !== 'Parties');
const categories = document.querySelector('#categories');
const age = document.querySelector('#age');
const cards = document.querySelector('#cards');
const count = document.querySelector('#count');
const dialog = document.querySelector('#details');
const allPrograms = 'All programs';
let category = allPrograms;

function ageLabel(program) {
  if (program.ageLabel) return program.ageLabel;
  if (program.ages) return 'Ages ' + program.ages.join('–');
  return 'Ask about eligible ages';
}

function makeElement(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

function showDetails(program) {
  document.querySelector('#detail-category').textContent = program.type;
  document.querySelector('#detail-title').textContent = program.name;
  document.querySelector('#detail-age').textContent = ageLabel(program);
  document.querySelector('#detail-copy').textContent = program.description;
  document.querySelector('#detail-availability').textContent = program.availability;
  document.querySelector('#detail-contact').href =
    'mailto:northsanjoseca@codeninjas.com?subject=' + encodeURIComponent(program.name + ' inquiry');
  dialog.showModal();
}

function makeCard(program) {
  const [symbol, accent, tint, glyph] = themes[program.type];
  const card = makeElement('article', 'card', '');
  card.style.setProperty('--accent', accent);
  card.style.setProperty('--tint', tint);
  card.style.setProperty('--glyph', glyph);
  const icon = makeElement('span', 'icon', symbol);
  icon.setAttribute('aria-hidden', 'true');
  const head = makeElement('div', 'card-head', '');
  head.append(icon, makeElement('span', 'kicker', program.type));
  const details = makeElement('button', 'details', 'View details');
  details.type = 'button';
  details.setAttribute('aria-label', 'View details for ' + program.name);
  details.addEventListener('click', () => showDetails(program));
  card.append(head, makeElement('h3', '', program.name), makeElement('p', 'age-line', ageLabel(program)),
    makeElement('p', '', program.summary), details);
  return card;
}

function render() {
  const minimum = Number(age.value);
  const maximum = minimum === 11 ? 14 : minimum + 2;
  const results = regularPrograms.filter(program => {
    const matchesCategory = category === allPrograms || category === program.type;
    const matchesAge = !minimum || (program.ages && program.ages[0] <= maximum && program.ages[1] >= minimum);
    return matchesCategory && matchesAge;
  });
  count.textContent = results.length + (results.length === 1 ? ' program' : ' programs') +
    (minimum ? ' with a listed age range' : '');
  if (results.length) {
    cards.replaceChildren(...results.map(makeCard));
    return;
  }
  const reset = makeElement('button', 'filter', 'Show any age');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    age.value = '';
    render();
    age.focus();
  });
  const empty = makeElement('div', 'empty', '');
  empty.append(makeElement('p', '', 'No programs in this category list a matching age range.'), reset);
  cards.replaceChildren(empty);
}

function selectCategory(next) {
  category = next;
  categories.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.textContent === category));
  });
  render();
}

if (categories) {
  for (const name of [allPrograms, ...Object.keys(themes).filter(type => type !== 'Parties')]) {
    const button = makeElement('button', 'filter', name);
    button.type = 'button';
    button.addEventListener('click', () => selectCategory(name));
    categories.append(button);
  }
  document.querySelectorAll('[data-category]').forEach(link => {
    link.addEventListener('click', () => {
      age.value = '';
      selectCategory(link.dataset.category);
    });
  });
  document.querySelectorAll('[data-program]').forEach(button => {
    const program = regularPrograms.find(program => program.id === button.dataset.program);
    button.addEventListener('click', () => showDetails(program));
  });
  age.addEventListener('change', render);
  selectCategory(allPrograms);
} else {
  const parties = programs.filter(program => program.type === 'Parties');
  cards.replaceChildren(...parties.map(makeCard));
}
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
