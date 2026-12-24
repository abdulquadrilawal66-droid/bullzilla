export const CONTRACT_ADDRESS = '0xd1B01903975C607E912a4c9b22cAf0b80D997777';

export const SOCIAL_LINKS = {
  xHandle: '@Bullzillabnb',
  xUrl: 'https://x.com/Bullzillabnb',
  telegramUrl: 'https://t.me/BullZillaBNB',
  pancakeSwapUrl: `https://pancakeswap.finance/swap?outputCurrency=${CONTRACT_ADDRESS}&chain=bsc`,
  bscScanUrl: `https://bscscan.com/token/${CONTRACT_ADDRESS}`,
  dexScreenerUrl: `https://dexscreener.com/bsc/${CONTRACT_ADDRESS}`,
} as const;

export const NAV_LINKS = [
  { label: 'The Beast', href: '#about' },
  { label: 'Token', href: '#tokenomics' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Community', href: '#community' },
] as const;

export const TOKEN_RECORD_ROWS = [
  { label: 'Ticker', value: '$BULLZILLA' },
  { label: 'Network', value: 'BNB Chain' },
  { label: 'Tax', value: '0 / 0' },
  { label: 'Liquidity', value: 'Locked at launch' },
  { label: 'Team allocation', value: 'Minimal / vested' },
  { label: 'Supply', value: 'Standard fair launch structure' },
] as const;

export interface HowToBuyStep {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const HOW_TO_BUY_STEPS: HowToBuyStep[] = [
  {
    number: '01',
    title: 'Get a Wallet',
    description: 'Trust Wallet or MetaMask. Enable BNB Chain.',
    image: '/assets/bullzilla/step_01_wallet.jpg',
    alt: 'Crypto wallet illustration secured for BNB Chain',
  },
  {
    number: '02',
    title: 'Load BNB',
    description: 'Buy BNB and send it to your wallet.',
    image: '/assets/bullzilla/step_02_bnb.jpg',
    alt: 'BNB vault transferring coins into wallet illustration',
  },
  {
    number: '03',
    title: 'Find the Token',
    description: 'Open PancakeSwap and paste the official CA.',
    image: '/assets/bullzilla/step_03_token.jpg',
    alt: 'PancakeSwap token lookup interface showing official contract',
  },
  {
    number: '04',
    title: 'Make the Swap',
    description: 'BNB to $BULLZILLA.',
    image: '/assets/bullzilla/step_04_swap.jpg',
    alt: 'Swapping BNB coin into Bullzilla token illustration',
  },
];

export interface RoadmapRound {
  round: string;
  title: string;
  description: string;
  active: boolean;
}

export const ROADMAP_ROUNDS: RoadmapRound[] = [
  {
    round: 'ROUND 01',
    title: 'The Awakening',
    description: 'Community growing strong. Memes dropping. Partnerships forming.',
    active: true,
  },
  {
    round: 'ROUND 02',
    title: 'The Charge',
    description: 'Website fully live. Meme contests and rewards. Increased visibility and listings.',
    active: false,
  },
  {
    round: 'ROUND 03',
    title: 'The Takeover',
    description: 'Stronger partnerships. Holder utilities. The herd expands.',
    active: false,
  },
  {
    round: 'ROUND 04',
    title: 'The Legacy',
    description: 'More utility drops. Long-term building. BullZilla universe grows.',
    active: false,
  },
];

export interface GalleryItem {
  id: string;
  code: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  span: 'top' | 'bottom';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'champion-pose',
    code: '01',
    title: 'Champion Pose',
    caption: 'Bullzilla raises the heavyweight championship belt under the arena spotlights.',
    image: '/assets/bullzilla/gallery_01_champion.jpg',
    alt: 'Bullzilla lifting the championship belt in the wrestling ring',
    span: 'top',
  },
  {
    id: 'bear-smash',
    code: '02',
    title: 'The Bear Smash',
    caption: 'Zero hesitation. Heavy right hook straight through the resistance.',
    image: '/assets/bullzilla/gallery_02_bear_smash.jpg',
    alt: 'Bullzilla striking a bear through red shards',
    span: 'top',
  },
  {
    id: 'green-horns',
    code: '03',
    title: 'Green Horns',
    caption: 'Charged emerald horns locked forward. Pure conviction in close-up.',
    image: '/assets/bullzilla/gallery_03_green_horns.jpg',
    alt: 'Close-up of Bullzilla with glowing green crystal horns',
    span: 'top',
  },
  {
    id: 'red-candle-crush',
    code: '04',
    title: 'Red Candle Crush',
    caption: 'Shattering red candles bare-handed while green momentum climbs.',
    image: '/assets/bullzilla/gallery_04_red_candle.jpg',
    alt: 'Bullzilla snapping a red market candle in half',
    span: 'bottom',
  },
  {
    id: 'the-herd',
    code: '05',
    title: 'The Herd',
    caption: 'One arena. One mission. Thousands standing shoulder to shoulder.',
    image: '/assets/bullzilla/gallery_05_the_herd.jpg',
    alt: 'Bullzilla standing in the center of a cheering arena filled with the herd',
    span: 'bottom',
  },
];
