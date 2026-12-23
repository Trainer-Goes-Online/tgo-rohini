/**
 * Every landing string, verbatim and in page order, from the live source:
 * nutracylifestylebydrrohinipatil.com/best-diabetes-dietitian-india/
 * Do not re-voice. Flag a concern instead.
 */

/* ⚠️ The source shows "Last 40 Seats Left" and its script ticks the number
   down to 32 and back to 40 forever. Only the static figure is carried; it
   must be a real, current capacity before launch. */
export const SEATS_LEFT = 40;

export const HERO = {
  top: ['6000+ CLIENTS SERVED', "INDIA'S TOP DIABETES EXPERT"],
  stars: '★★★★☆',
  rating: '4.4',
  ratingOn: 'on Amazon',
  trust: ['FSSAI awardee nutritionist', 'HarperCollins author'],
  tag: '● FOR TYPE 2 DIABETES AND PREDIABETES',
  h1: {
    a: 'I help Indians with high blood sugar lose ',
    m1: 'up to 15 kg',
    b: ' in 3 months and aim for ',
    m2: 'HbA1c below 6.5%',
    c: ', while still eating roti, rice and home food',
  },
  sub: {
    a: 'Using the method from my Amazon bestseller ',
    b: 'Reversing Diabetes',
    c: ", even if diets, apps and medicines haven't worked for you before.",
  },
  chips: ['Type 2 diabetes', 'Prediabetes', 'Insulin resistance', 'Belly fat', 'Sugar cravings'],
  stats: [
    { strong: '6000+', small: 'Happy Clients' },
    { strong: '850k+', small: 'Social Community' },
    { strong: 'Amazon', small: 'Bestseller' },
  ],
  name: 'Dr. Rohini Patil',
  role: 'Founder, Nutracy · Author, Reversing Diabetes',
  cta: 'Book Your Diabetes Strategy Call',
  meta: ['30-min Zoom', 'Pick your own slot', 'Get personalised guidance'],
} as const;

export const RESULTS = {
  eyebrow: 'Real Results',
  h2Accent: 'See The Change In ',
  h2Rest: 'The Numbers',
  sub: 'What the numbers say after 90 days with Nutracy.',
  images: [1, 2, 3, 4, 5, 6, 7].map((n) => `/results/result-${String(n).padStart(2, '0')}.webp`),
} as const;

export const TESTIMONIALS_TITLE = 'Testimonials';

export const TESTIMONIALS: { name: string; tag: string; quote: string }[] = [
  { name: 'Sohan Choudhary', tag: '· Weight loss', quote: "Over the years, I've tried several diets, but this is the first one that has truly changed my eating habits and relationship with food. Those changes have naturally resulted in consistent weight loss without feeling deprived." },
  { name: 'Baba Borade', tag: '· Diabetes', quote: 'I was diabetic earlier, and with the right diet and guidance my condition has improved to pre-diabetic. The diet plans are easy to follow, and the staff is very supportive.' },
  { name: 'Manya Wadhwa', tag: '· PCOS', quote: 'Being someone who has PCOS, diet is very important for me. My diet plan worked and I got incredible results. She was so kind and understanding about my dietary preferences.' },
  { name: 'Meghna Lampi', tag: '· Weight loss', quote: 'Although I live outside India, I felt their support throughout. Delicious recipes and gentle workouts. I never felt I was missing out on any food group. I lost over 7 kgs, which I thought would never be possible at my age.' },
  { name: 'Dipali Kharade', tag: '· Weight gain', quote: 'I gained healthy weight and, more importantly, I got my confidence back.' },
  { name: 'Mihika Sawant', tag: '· Gut health', quote: 'I booked an online consultation after reading books by Dr. Rohini Patil. She has guided me very well with my gut health issues. Easy to follow guidelines and plans.' },
  { name: 'Naila Jafferey', tag: '· PMS', quote: 'Within a short span of starting my plan, I started to notice changes in my body. My PMS symptoms changed drastically, making my body feel calmer.' },
  { name: 'Anushree Goswami', tag: '· Weight management', quote: 'Diet need not be bad in taste. It can be a good and smart choice.' },
  { name: 'Vaishnave Pattrikar', tag: '· Lifestyle', quote: "She doesn't believe in extreme diets or unrealistic restrictions. She focuses on understanding your body, lifestyle and individual needs, then creates a plan that actually feels sustainable." },
  { name: 'Dipti Panda', tag: '· Blood pressure', quote: 'Your weekly diet plans were healthy and easy to follow. It kept me full and energetic the whole day.' },
  { name: 'Shruthi S', tag: '· Skin, hair and weight gain', quote: 'Her specialised diet plan has not only helped me gain weight, but has also made me confident, with improvements in my skin and hair health.' },
  { name: 'Annie S R', tag: '· Lifestyle', quote: 'More than a doctor, you will feel like connecting with a friend who actually assists you in keeping you healthy.' },
  { name: 'Sujit Kalbhor', tag: '· Wellness', quote: "She explains everything in detail and makes sure I understand why I'm following each step. I have noticed great improvements in my health, energy, and overall well-being." },
  { name: 'Chaitali Patil', tag: '· Weight loss', quote: 'Nutracy Lifestyle was the best decision I made.' },
  { name: 'Vaishnavi Shekhar', tag: '· Wellness', quote: "I'm healthier, more energetic, and happier than ever!" },
];

export const PROFILE = {
  captionStrong: 'Science-backed wellness',
  captionSmall: 'Nutrition · Health · Lifestyle',
  eyebrow: 'THE EXPERT BEHIND NUTRACY',
  h2a: 'Meet ',
  h2b: 'Dr. Rohini Patil',
  titleA: 'Clinical Nutritionist',
  titleB: 'Founder, Nutracy Lifestyle',
  statNum: '1200',
  statPlus: '+',
  statLabel: 'Happy Clients',
  authorStrong: 'Published Author',
  authorSmall: 'Reversing Diabetes',
  paras: [
    'Dr. Rohini Patil is a renowned doctor, nutritionist, wellness entrepreneur, and thought leader dedicated to revolutionizing the way people approach health and lifestyle.',
    "With an MBBS degree, Master's in Dietetics, Diploma in Health and Education (DDHN), Sports and Exercise Nutrition (DDSEN), and certifications in Weight Management, Anti-Aging, and Ovarian Disease Management, she has devoted her career to promoting sustainable well-being through personalised nutrition and fitness strategies.",
    'She also serves as the Chief Operating Officer at Dnyaan Prasad Global University by Dr. D. Y. Patil Group, Pune, and Executive Director at Dr. D. Y. Patil Public School.',
  ],
  bookLabel: 'FEATURED PUBLICATION',
  bookTitle: 'Reversing Diabetes',
  bookSub: "A Doctor's Science-Backed Guide to Diabetes Management",
} as const;

export const HELPS = {
  h2Accent: 'How Nutracy Helps',
  h2Rest: ' You Manage High Blood Sugar, Step by Step',
  sub: 'Your sugar is shaped by what you eat, when you eat, how you sleep and how you move. That is where Nutracy works with you.',
  steps: [
    'Designed by Dr. Rohini Patil after reviewing your reports, medicines, meals and routine.',
    'A diabetes weight loss diet built around roti, rice and home food, your work hours and travel. No crash diets.',
    'Regular check-ins, sugar tracking and plan changes as your numbers move.',
    '500+ recipes, a diabetic meal plan Indian families actually enjoy, and daily tracking in the Nutracy app.',
  ],
} as const;

export const FIT = {
  h2Accent: ' This Isn’t Another',
  h2Rest: ' Diet Plan',
  sub: 'This Isn’t Another Diet Plan. It’s a Complete Blood-Sugar Management System.',
  yesTitle: 'This is for you if',
  yes: [
    'You have Type 2 diabetes or prediabetes and want better HbA1c numbers.',
    'You’re on medicines, but your sugar still swings.',
    'You’re carrying extra weight and need a weight loss program for insulin resistance that you can actually follow.',
    'You want a vegetarian diabetic diet plan Indian kitchens can cook every day.',
    'You’ve tried diets, apps or online advice without lasting results.',
    'You want a structured plan built around your reports and routine.',
  ],
  noTitle: 'This is NOT for you if',
  no: [
    'You want overnight results.',
    'You want crash diets or extreme fasting.',
    'You’re unwilling to follow a structured process.',
    'You’re looking for another generic diet chart.',
  ],
  cta: 'Book My Strategy Call',
  meta: ['30-min Zoom', 'Nutracy team', 'Self-selected time slot'],
} as const;

export const CALL = {
  topLabel: 'DIABETES STRATEGY SESSION',
  eyebrow: 'YOUR NEXT STEP STARTS HERE',
  h2: ['Don’t Wait for', 'Your Next Report'],
  h2Em: 'to Act.',
  desc: 'Book a 30-minute Diabetes Strategy Call with the Nutracy team to understand what may be holding you back and whether Nutracy’s structured program is the right next step.',
  cta: 'Book My Strategy Call',
  note: '30-MINUTE PERSONAL STRATEGY SESSION',
  /* Verbatim from the source, em dash included. */
  sectionNumber: 'YOUR SESSION   /   01—03',
  h3: 'On the call,',
  h3Em: 'we will',
  detailsP: 'A thoughtful conversation focused on understanding your needs and identifying the right next step.',
  benefits: [
    { n: '01', t: 'Review Your Reports', d: 'Look at your latest reports and current medicines.' },
    { n: '02', t: 'Understand What May Be Holding You Back', d: 'Explore food, timing, sleep or stress as possible factors affecting your progress.' },
    { n: '03', t: 'Get an Honest Recommendation', d: 'We’ll tell you honestly whether Nutracy is the right fit. If it isn’t, we’ll say so.' },
  ],
  footer: 'PERSONALISED GUIDANCE. CLEAR NEXT STEPS.',
  bottom: ['NUTRACY', 'YOUR HEALTH. YOUR NEXT CHAPTER.'],
} as const;

export const FAQ = {
  h2Accent: ' Frequently ',
  h2Rest: 'Asked Questions',
  items: [
    {
      q: 'Do I have to stop eating roti or rice on this program?',
      /* Verbatim from the source, em dashes included. */
      a: 'Not at all. The program focuses on sustainable, practical nutrition. You will learn how to balance your regular home-cooked meals—including roti and rice—so you can manage blood sugar levels without giving up staple Indian foods.',
    },
    {
      q: 'How is this different from standard restrictive diet plans?',
      a: 'Unlike generic crash diets or extreme food eliminations, this approach is tailored to Indian eating habits, lifestyles, and health goals. It focuses on long-term metabolic health and sustainable habits rather than short-term restriction.',
    },
    {
      q: 'Can this help if I have PCOS, prediabetes, or insulin resistance?',
      a: 'Yes. The methodology addresses underlying insulin resistance, making it effective for prediabetes, Type 2 diabetes management, weight loss, and PCOS management.',
    },
    {
      q: 'How soon can I expect to see results in my blood sugar levels and weight?',
      a: 'Most clients notice improvements in energy levels and daily blood sugar readings within the first few weeks. Sustainable weight reduction (up to 15 kg over 3 months) and improvements in HbA1c levels typically develop progressively over the full 90-day period.',
    },
    {
      q: 'Will I need to buy expensive supplements or special health foods?',
      a: 'No. The guidance is built around natural, whole, everyday Indian home food. You won’t need to rely on exotic ingredients or costly supplements.',
    },
    {
      q: 'What happens during the strategy call?',
      a: 'During the call, we will analyze your current health status, diet habits, blood sugar trends, and challenges. You will get clarity on what is holding back your progress and a clear outline of how the program can help you reach your HbA1c and weight goals.',
    },
    {
      q: 'Is this program suitable if I am already taking diabetes medication?',
      a: 'Yes. The program works alongside your current routines. As your nutrition improves and blood sugar levels stabilize, many clients work with their prescribing doctor to monitor and evaluate their medication needs over time.',
    },
  ],
} as const;

export const STICKY = {
  text: 'Seats Left - Booking Closes Once Full',
  cta: 'Book Your Diabetes Strategy Call',
} as const;
