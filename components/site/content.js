// Single source of truth for facts shown across the site.
// Everything here is taken from the Terms, Refund and Privacy policies.

export const STORE_LINKS = {
  appStore: 'https://apps.apple.com/us/app/hatly-ship-with-travelers/id6762470359',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.hatly.hatly_user',
};

export const CONTACT = {
  email: 'support@hatly.tech',
  phone: '+201552622553',
  whatsapp: 'https://wa.me/201552622553',
  city: 'Alexandria, Egypt',
  taxNumber: '779-128-761',
};

export const SOCIAL = {
  facebook: 'https://web.facebook.com/profile.php?id=61561175183049',
  x: 'https://x.com/Hatly_1',
  instagram: 'https://www.instagram.com/hatly_2025/profilecard/?igsh=NHdieXB4aDk1NG4=',
};

export const STEPS = {
  sender: [
    {
      title: 'Post what you need',
      body: 'Add the item, where it is coming from, where you are, its weight, and the reward you will pay the traveler.',
    },
    {
      title: 'Travelers on that route offer to carry it',
      body: 'Verified travelers flying your route see the request and send offers. You choose who carries it.',
    },
    {
      title: 'Pay once, and the money waits',
      body: 'When you accept, you pay the full amount. Stripe holds it. The traveler is not paid yet.',
    },
    {
      title: 'Meet and get your PIN',
      body: 'When the traveler marks that they are meeting you, the app sends you a delivery PIN.',
    },
    {
      title: 'Check the item, then enter the PIN',
      body: 'Enter the PIN only once the item is in your hands. That releases the payment to the traveler.',
    },
  ],
  traveler: [
    {
      title: 'Add your trip',
      body: 'Tell Hatly where and when you are flying, and verify with your passport and flight ticket.',
    },
    {
      title: 'Find shipments on your route',
      body: 'Browse requests going your way. Each one shows the item, its weight, the deadline and the reward.',
    },
    {
      title: 'Offer to carry one',
      body: 'Send an offer. When the shopper accepts, the deal is created and their payment is held.',
    },
    {
      title: 'Fly and meet the shopper',
      body: 'Update your trip status to “Meets the Shopper” when you arrive. The shopper receives their PIN.',
    },
    {
      title: 'Get paid at handover',
      body: 'The shopper enters the PIN after receiving the item, and your reward is released to you.',
    },
  ],
};

export const SAFETY = [
  {
    title: 'Travelers are verified',
    body: 'Every traveler confirms who they are with a passport photo and proves the trip with a flight ticket. These documents are seen only by Hatly staff.',
  },
  {
    title: 'Your money is held, not handed over',
    body: 'Payments are held by Stripe and released only when you confirm delivery. Nobody gets paid for a delivery that did not happen.',
  },
  {
    title: 'A PIN closes every deal',
    body: 'The traveler is paid only when you enter your PIN, so the handover is always in your control.',
  },
  {
    title: 'Support on every shipment',
    body: 'Either side can open a support request or report a problem from inside the deal. Our team reviews every case.',
  },
];

export const COST_LINES = [
  { label: 'Item price', note: 'If you are asking the traveler to buy it for you' },
  { label: 'Traveler reward', note: 'The amount you set when you post the request' },
  { label: 'Hatly service fee', note: 'Shown before you pay' },
  { label: 'Payment processing fee', note: 'Charged by Stripe, where it applies' },
];

export const REFUND_FULL = [
  'The traveler does not deliver',
  'The traveler cancels the trip or the delivery',
  'No traveler accepts your request',
  'The delivery misses the agreed timeframe',
];

export const PROHIBITED = [
  'Illegal drugs',
  'Weapons or explosives',
  'Hazardous materials',
  'Counterfeit goods',
  'Anything banned by customs or local law',
];

export const FAQS = [
  {
    q: 'What is Hatly?',
    a: 'Hatly connects people who need something brought from another country with travelers who are already flying that route. The traveler carries the item in their luggage and earns a reward for it.',
  },
  {
    q: 'How much does it cost to send something?',
    a: 'You pay the item price (if the traveler is buying it for you), the reward you offer the traveler, a Hatly service fee, and a payment processing fee where it applies. You see the full total before you pay.',
  },
  {
    q: 'When does the traveler get paid?',
    a: 'Only after you receive the item and enter your delivery PIN. Until then, your payment is held securely by Stripe.',
  },
  {
    q: 'How are travelers verified?',
    a: 'Travelers upload a passport photo to confirm their identity and a flight ticket to confirm their trip. Hatly staff check these documents, and they are never shown to other users.',
  },
  {
    q: 'What if my item never arrives?',
    a: 'You get a full refund if the traveler does not deliver, cancels, misses the agreed timeframe, or if no traveler accepts your request. Approved refunds are processed within 5–10 business days.',
  },
  {
    q: 'What is the delivery PIN?',
    a: 'When the traveler marks that they are meeting you, the app sends you a PIN. Entering it confirms you received the item and releases the payment, so only enter it once the item is in your hands. It cannot be reversed.',
  },
  {
    q: 'Can I earn money as a traveler?',
    a: 'Yes. Add your upcoming trip, verify it, and offer to carry shipments going your way. You set nothing up front and are paid the reward when the shopper confirms delivery.',
  },
  {
    q: 'What can’t be sent with Hatly?',
    a: 'Illegal drugs, weapons or explosives, hazardous materials, counterfeit goods, and anything prohibited by customs or local law. Accounts that break this rule are suspended.',
  },
  {
    q: 'What happens if something goes wrong?',
    a: 'Open a support request from the deal in the app, or use the report option on the shipment. Our team reviews the case and may ask both sides for photos, receipts or messages before deciding.',
  },
  {
    q: 'Who can use Hatly?',
    a: 'Anyone aged 18 or over who can enter into a legal agreement and follows the laws that apply to them.',
  },
];
