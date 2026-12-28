/* Central project data: cards on the home page + full case study content. */

function Cover({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover object-top"
      loading="lazy"
    />
  );
}

export const projects = [
  {
    slug: 'traders-hub',
    name: 'Traders Mentors Hub',
    category: 'web2',
    description:
      'We connect retail traders to verified mentors in Forex, Crypto, brokers, and give mentors the tools to grow.',
    tags: ['React', 'TypeScript', 'Stripe',  'YouTube'],
    cover: <Cover src="/projects/traders-mentors-hub.jpg" alt="Traders Mentors Hub landing page" />,
    liveUrl: 'https://tradersmentorshub.com/',
    githubUrl: '',
    meta: {
      role: 'Frontend Lead (Contract)',
      duration: '2025 to 2026',
      year: '2025',
      stack: 'Next.js · TypeScript · Tailwindcss ',
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'Traders Mentors Hub is a platform that connects retail traders to verified trading mentors across Forex, Crypto, Stocks, and Futures. Traders come to find the right mentor. Mentors come for tools that help them grow: courses, communities, live sessions, and reach.',
          'The product sits between education and marketplace: discovery on one side, real-time learning and commerce on the other. Live site: tradersmentorshub.com.',
        ],
      },
      {
        title: 'What I built',
        text: [
          'As Frontend Lead I owned the interfaces that make the platform usable day to day for traders, mentors, brokers, and admins.',
        ],
        list: [
          'Landing page that explains the value clearly and converts visitors into traders or mentors',
          'Real-time chat so mentors and traders and student  can communicate without leaving the product',
          'Traders view for reviewing live  trades in context',
          'YouTube and Zoom integrations so learners can watch lessons and join live sessions inside the platform',
          'Financial surfaces for subscriptions and transactions, with Stripe / Paystack checkout from the frontend',
          'Brokers dashboard where brokers can advertise and manage their presence on the platform',
          'Admin page so operators can see what is happening across the platform: users, activity, and health at a glance',
          'API integrations for advertisement placement and live pricing data',
        ],
      },
      {
        title: 'Challenges',
        text: [
          'Two hard problems defined this build: media and realtime.',
          'YouTube integration was not a simple embed. Embedding, playback control, and keeping the learning flow intact took careful reading of the docs and several iteration passes before video felt native to the product.',
          'WebSockets were another constraint: keeping chat and live status reliable under reconnects and edge cases. I worked through the documentation until the connection model was clear, then wired the UI around solid open, message, and recovery states so realtime communication stayed trustworthy.',
          'On payments, I learned how to drive Stripe and Paystack checkout from the frontend, then implemented a checkout system for brokers so advertising and subscriptions could settle without a clunky handoff. Several advertisement and pricing APIs were integrated so brokers and traders always saw current offers.',
        ],
      },
      {
        title: 'Outcome',
        text: [
          'The interfaces I shipped let traders do more without leaving the platform: chat with mentors, watch video, join sessions, track trades, and pay, while brokers can advertise and admins can monitor the system in real time.',
          'Realtime communication and in-product media turned the hub from a brochure into a place people actually work inside: end-to-end frontend ownership across marketplace UI, dashboards, payments, and live systems.',
        ],
      },
    ],
  },
  {
    slug: 'gyara',
    name: 'Gyara',
    category: 'web2',
    description:
      'A mobile app that connects customers with trusted artisans. Customers book someone to come and fix things at home; artisans get jobs and get paid.',
    tags: ['Flutter', 'Dart', 'Riverpod', 'Paystack'],
    cover: <Cover src="/projects/gyara.jpg" alt="Gyara website: verified electricians, plumbers and artisans near you" />,
    liveUrl: 'https://gyara.app/',
    githubUrl: '',
    meta: {
      role: 'Technical Lead (Zug)',
      duration: 'Product build',
      year: '2026',
      stack: 'Flutter · Riverpod · Firebase · Django · Paystack',
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'Finding a good electrician, plumber or AC technician often means asking around and hoping for the best. Gyara makes it simple: open the app, pick a service, and book a verified artisan near you.',
          'There are two apps: one for customers and one for artisans. I led the work at Zug, covering the front end, the UI and the mobile apps. The website is taking early sign-ups ahead of launch.',
        ],
      },
      {
        title: 'What I built',
        list: [
          'Customer app: choose a service, book an artisan, and follow the job from start to finish',
          'Artisan app: receive jobs, get directions, send photos of finished work, and track earnings',
          'Payments that hold the customer’s money until the job is confirmed, then release it to the artisan',
          'Identity checks for artisans when they register',
          'In-app chat, maps, live job status and push notifications',
        ],
      },
      {
        title: 'Challenges',
        text: [
          'Trust was the main problem. A customer does not want to pay before the work is done, and an artisan does not want to work without knowing the money is there. Holding the payment until the job is confirmed protects both sides.',
          'As technical lead I also coordinated the team, so the customer app, the artisan app and the backend moved forward together.',
        ],
      },
      {
        title: 'Outcome',
        text: [
          'Both apps reached test releases on iOS. Customers can book and pay in one place, and artisans can manage their jobs and earnings from their phone.',
        ],
      },
    ],
  },
  {
    slug: 'ilabs',
    name: 'iLabs',
    category: 'web2',
    description:
      'Company website for an innovation Labs : services, EdTech programs, and a payment flow for student enrollment.',
    tags: ['React', 'TypeScript', 'Payments', 'Tailwind'],
    cover: <Cover src="/projects/ilabs.jpg" alt="iLabs company website" />,
    liveUrl: 'https://ilabs.world/',
    githubUrl: '',
    meta: { role: 'Frontend Engineer', duration: 'Ongoing', year: '2024 to 2025', stack: 'React · TypeScript · Tailwind · Payments' },
    sections: [
      {
        title: 'Overview',
        text: [
          'iLabs is a full-stack innovation Labs. The website presents services, products, and an EdTech initiative that trains students, with clear information and a payment gateway for enrollment.',
        ],
      },
      {
        title: 'What I built',
        list: [
          'The company website from design to production',
          'EdTech program pages that explain courses and cohorts',
          'Payment gateway flow for student enrollment',
          'Clear service and product sections for global audiences',
        ],
      },
      {
        title: 'Outcome',
        text: [
          'The site became the main channel for attracting students into quarterly EdTech programs and explaining what iLabs offers to clients.',
        ],
      },
    ],
  },
  {
    slug: 'nurtura-africa',
    name: 'Nurtura Africa',
    category: 'web2',
    description:
      'A clean mental wellness landing page for African enterprises, shaped with AI-assisted prompts and simple motion.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Motion'],
    cover: <Cover src="/projects/nurtura-africa.jpg" alt="Nurtura Africa landing page" />,
    liveUrl: '',
    githubUrl: '',
    meta: { role: 'Frontend Developer', duration: 'Contract', year: '2025', stack: 'React · TypeScript · Tailwind' },
    sections: [
      {
        title: 'Overview',
        text: [
          'Nurtura Africa designs intelligent mental wellness systems for modern African enterprises. The brand needed a calm, credible landing page that elevates psychological resilience at work, reduces burnout, and points visitors toward the right next step.',
        ],
      },
      {
        title: 'What I built',
        text: [
          'I used AI to craft prompts and explore layout directions until I could clearly envision the page, then built a clean landing experience with smooth scrolling and simple animations. A contact page sits alongside it so enquiry feels natural, not bolted on.',
        ],
        list: [
          'Clean landing page from concept to production',
          'AI-assisted prompting to shape the visual direction and page structure before coding',
          'Smooth scrolling and light animations that keep the story calm and readable',
          'Contact page with a clear path for enterprises to reach out',
        ],
      },
      {
        title: 'Outcome',
        text: [
          'The result is a polished first impression: visitors understand the brand quickly, move through the page without friction, and can contact Nurtura without hunting for a form.',
        ],
      },
    ],
  },
  {
    slug: 'solana-trading-bot',
    name: 'Solana Trading Bot',
    category: 'web3',
    description:
      'A fast trading bot for Solana that works inside a chat app. Users look up a token, see its details, and buy or sell without leaving the chat.',
    tags: ['Rust', 'Solana', 'Data Streaming', 'TypeScript'],
    cover: <Cover src="/projects/solana-trading-bot.svg" alt="Illustration of a rising candlestick chart" />,
    liveUrl: '',
    githubUrl: '',
    meta: {
      role: 'Software Engineer',
      duration: 'Ongoing',
      year: '2026',
      stack: 'Rust · Solana · TypeScript',
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'This is private client work, so I do not name the company or the product here. I can talk about my role and the engineering behind it.',
          'The product lets people trade Solana tokens from a chat. I work on it with a team of senior engineers.',
        ],
      },
      {
        title: 'What I built',
        list: [
          'The website and visual design of the product',
          'The bot’s screens and flows: token details, buying and selling, limit orders, take-profit and stop-loss, and wallets',
          'Work on the trading bot in Rust together with the senior engineers',
          'Help on the infrastructure that streams live Solana token data and stores it on our servers',
        ],
      },
      {
        title: 'How it works',
        text: [
          'Solana moves fast, so the system is built around speed. Token activity is streamed from the network as it happens, decoded, and stored. When a user asks about a token, the data is already there and the bot can answer quickly.',
          'Rust is a good fit here because it is fast, uses little memory, and catches many mistakes before the code runs. That matters when real money is involved.',
        ],
      },
      {
        title: 'Challenges',
        text: [
          'The hard part of the interface was fitting a full trading screen into a chat message. Every button and line had to earn its place, and a user should always know if a trade is pending, done or failed.',
        ],
      },
    ],
  },
  {
    slug: 'melo-off-ramp',
    name: 'MELO Off-Ramp',
    category: 'web3',
    description:
      'Turn USDC into naira in your bank account. The USDC stays in a smart contract and is only released after the bank payout is confirmed.',
    tags: ['Solidity', 'USDC', 'Next.js', 'Arc'],
    cover: <Cover src="/projects/melo.jpg" alt="MELO app: send USDC, your bank gets naira" />,
    liveUrl: 'https://melo.usevince.xyz/',
    githubUrl: 'https://github.com/0xGp/off-ramp',
    contractUrl: 'https://explorer.arc.io/address/0x52e991BeAbEB2DBF9D7090Dcba8AC943D6Ce1A30',
    meta: {
      role: 'Full-Stack Blockchain Engineer',
      duration: 'Product build',
      year: '2026',
      stack: 'Solidity · Arc · Next.js · Fastify · Postgres · Privy',
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'Many Nigerians now get paid in USDC. Receiving it is easy, but turning it into naira often means trusting a stranger to send the money. MELO replaces that stranger with a smart contract.',
        ],
      },
      {
        title: 'What I built',
        list: [
          'An escrow smart contract on Arc mainnet that holds the USDC until the payout is confirmed',
          'Google sign-in that creates a wallet for the user, with no seed phrase to write down',
          'A cash-out flow: add a bank account, lock a rate, send USDC, and track the payout',
          'A backend that creates the payout order, checks its status, and tells the contract to release or refund',
        ],
      },
      {
        title: 'Challenges',
        text: [
          'An off-ramp has two sides that do not know about each other: the blockchain and the bank. If the bank payout fails, the user must get their USDC back. The contract handles this with a refund, and after a deadline the refund can be made without needing MELO at all.',
        ],
      },
      {
        title: 'Outcome',
        text: [
          'MELO is live on Arc mainnet. Every deposit, release and refund can be checked on the public explorer.',
        ],
      },
    ],
  },
  {
    slug: 'volpay',
    name: 'VolPay',
    category: 'web3',
    description:
      'A task board that pays event volunteers and DAO contributors. Organisers list tasks, workers send proof, and payment goes out on-chain.',
    tags: ['Next.js', 'TypeScript', 'ENS', 'Sepolia'],
    cover: <Cover src="/projects/volpay.jpg" alt="VolPay organiser task board" />,
    liveUrl: 'https://volpay-one.vercel.app/',
    githubUrl: 'https://github.com/0xGp/volpay',
    meta: {
      role: 'Full-Stack Blockchain Engineer',
      duration: 'Hackathon build',
      year: '2026',
      stack: 'Next.js · TypeScript · Postgres · ENS · Bloxchain',
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'Volunteers and open-source contributors often finish the work and then wait a long time to be paid. VolPay puts the task, the proof and the payment in one place.',
        ],
      },
      {
        title: 'What I built',
        list: [
          'A task board where organisers list work with a reward and skill tags',
          'A worker side for claiming tasks and sending proof of work',
          'ENS names for workers, so payments go to a readable name instead of a long address',
          'GitHub checks that confirm the work before a payout is requested',
          'Payouts through an account with on-chain rules, so the AI agent can ask for a payment but never holds the money',
        ],
      },
      {
        title: 'Challenges',
        text: [
          'The main question was how much to trust an AI agent with money. The answer was: very little. The agent can only make a request. Code checks the facts, and the on-chain account decides if the payment is allowed.',
        ],
      },
      {
        title: 'Outcome',
        text: [
          'A working demo on the Sepolia test network that covers the full path: list a task, claim it, prove it, and request the payout.',
        ],
      },
    ],
  },
  {
    slug: 'mdao',
    name: 'MDAO',
    category: 'web3',
    description:
      'BEP-20 governance token on BNB Smart Chain. I built the partnership and presale smart contracts, deployed to mainnet, and onboarded 12 companies.',
    tags: ['Solidity', 'BNB Chain', 'OpenZeppelin', 'Presale'],
    cover: <Cover src="/projects/mdao.jpg" alt="MDAO presale and partnership platform" />,
    liveUrl: 'https://www.mleedao.com/presale',
    githubUrl: '',
    contractUrl: 'https://bscscan.com/address/0xb5E33474E4FC6D2521C57Bb40C62622E49Dd9d4A#readContract',
    meta: {
      role: 'Blockchain Engineer (Contract)',
      duration: '2024 to 2025',
      year: '2025',
      stack: 'Solidity · OpenZeppelin · BNB Smart Chain · Ethers.js',
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'MDAO is a community-owned BEP-20 governance token on BNB Smart Chain. I built the on-chain systems behind company and individual onboarding, presale allocation, vesting, and treasury logic that powers the partnership program and presale claim dashboard.',
          'Contract verified on BNB Smart Chain. Independent audit returned no vulnerabilities. Deployed to mainnet and used in production.',
        ],
      },
      {
        title: 'What I built',
        list: [
          'MDAOPartnership contract: company and individual onboarding with lock tiers, bonus MDAO, and linear vesting',
          'Presale allocation and claim flows tied to wallet records and whitelist controls',
          'On-chain fee split (LP, community, investment wallets) and burn mechanism on each payment',
          'Admin controls: pausable contract, timelocked price and wallet updates, partner reward allocation',
          'Presale website and wallet connection so buyers can connect, contribute, and claim MDAO',
        ],
      },
      {
        title: 'Challenges',
        text: [
          'Partnership logic had to handle free slots for early companies, paid onboarding after, minimum payment rules, and vesting schedules across five lock tiers without double-claims or reentrancy risk. OpenZeppelin patterns (Ownable, ReentrancyGuard, Pausable, SafeERC20) and custom errors kept the contract auditable and safe.',
          'Wallet UX had to stay clear through pending, failed, and edge-case transaction states so contributors always knew where their funds and allocation stood.',
        ],
      },
      {
        title: 'Outcome',
        text: [
          '12 companies onboarded on mainnet with $20k+ raised on-chain through the partnership contract. Every participant gets a verifiable path from payment to vested claim.',
          'Independent audit: no vulnerabilities found. Deployed to BNB Smart Chain mainnet. End-to-end ownership from Solidity through the presale frontend.',
        ],
      },
    ],
  },
  {
    slug: 'gas-flare-copd',
    name: 'Gas Flaring and COPD',
    category: 'ml',
    description:
      'A linear regression model that studies the link between gas flaring and COPD, a long-term lung disease, in the Niger Delta. The study was published in 2026.',
    tags: ['Machine Learning', 'Linear Regression', 'Health Data'],
    cover: <Cover src="/projects/gas-flare-copd.svg" alt="Gas flaring and COPD model results: R squared 0.25, p-value 0.14, mean absolute error 72.25 cases" />,
    liveUrl: '',
    githubUrl: '',
    paperUrl: 'https://www.researchgate.net/publication/418486838',
    meta: {
      role: 'Model Developer',
      duration: 'Research project',
      year: '2026',
      stack: 'Machine Learning · Linear Regression (OLS)',
    },
    sections: [
      {
        title: 'Overview',
        text: [
          'Gas flaring is the burning of extra gas at oil sites. It is common in the Niger Delta, close to where many people live. This project asks a simple question: when gas flaring goes up, do COPD cases go up too?',
          'COPD means chronic obstructive pulmonary disease. It is a long-term illness that narrows the airways and damages the lungs, so breathing gets harder over time.',
          'I contributed to the model and built it. The study was written by Anietie Ekong and Blessing Ekong of Akwa Ibom State University, and published in the International Journal of Engineering and Artificial Intelligence, Vol 7 No 3 (2026).',
        ],
      },
      {
        title: 'How flaring can affect the lungs',
        list: [
          'Flares release soot, fine particles and harmful gases into the air',
          'People living nearby breathe these in, often for many years',
          'The particles irritate the airways and cause swelling in the lungs',
          'Over a long time, this can raise the risk of COPD or make it worse',
        ],
      },
      {
        title: 'How the model works',
        list: [
          'Input: yearly gas flare volume, taken from World Bank data',
          'Output: COPD cases recorded at health facilities near flare sites in the Niger Delta',
          'Period: 2016 to 2025. Earlier years were left out because the records were not complete',
          'Method: linear regression with ordinary least squares, and an 80:20 split for training and testing',
        ],
      },
      {
        title: 'What we found',
        text: [
          'In most of the years studied, gas flaring and COPD cases rose and fell together. But the link was weak. Gas flaring explained about 25% of the change in COPD cases (R² of 0.25), and the result was not statistically significant (p-value of 0.14).',
          'On average, the model was off by about 72 cases (MAE of 72.25). This tells us that gas flaring is not the only cause to look at.',
        ],
      },
      {
        title: 'What I learned',
        text: [
          'Ten years of yearly data is a small dataset. People who smoke were left out of the data, but work conditions and other air pollution also affect the lungs, and the data did not fully cover them. A stronger study would add these factors and collect data directly from the communities.',
          'It also taught me to report what the data says, even when the answer is not a simple yes.',
        ],
      },
    ],
  },
];
