// Client-safe config: imported by client components. Must NOT import the catalogue or pricing strategy (keeps the JS bundle small and private).
export const REPLY = {
  brand: { primary: '#0F3D2E', headerDark: '#0B2E22' },
  currency: { code: 'AUD', symbol: '$' },
  orderPrefix: 'BFS',
  headerTagline: "Australia's Buggy Superstore · Sydney, Brisbane, Melbourne Depots",
  dispatchLine: 'Depot dispatch within 24-48 business hours via insured heavy freight carrier.',
  channels: { email: 'sales@buggiesforsale.com.au', whatsapp: '+61420128746', whatsappCountryCode: '61' },
  deadlineHours: 48,
  paymentMethods: [
    { id: 'eft', label: 'Bank Transfer (Osko / EFT)', opening: 'Please transfer {amount} using order reference {ref}.', closing: 'Payment confirmed same business day. Delivery allocated immediately upon receipt.' },
    { id: 'payid', label: 'PayID', opening: 'Please pay {amount} by PayID using order reference {ref}.', closing: 'PayID payments settle instantly. Delivery allocated immediately upon receipt.', instantRailNote: 'PayID: sales@buggiesforsale.com.au (Instant settlement)' },
    { id: 'crypto', label: 'Cryptocurrency (10% Discount applied)', opening: 'Transfer {amount} in Bitcoin or USDT (TRC20 or ERC20). Your 10% crypto discount is already included in this amount.', closing: 'Blockchain confirmation required before freight booking.', discount: { percent: 10, label: '10% Crypto Discount' } },
  ],
};

// Owner crypto wallets (paste the addresses here). Shown to the customer only in the payment-details email after an order is placed.
export const CRYPTO = {
  bitcoinAddress: 'bc1q26x7nc3r2vjzyzjvv2mzg56sudtwum4xteg3hd',
  usdtTrc20Address: 'TXsafxfWLDFPdU8aNNec7fTZH4jkKfWYDP',
  usdtErc20Address: '0xaF80aa1ca688A1318e1F39E273cAf5895bE12749',
};

export const CHAT = {
  channels: [
    { type: 'whatsapp', label: 'WhatsApp Live Support', value: '61420128746', url: 'https://wa.me/61420128746?text=' + encodeURIComponent('Hi Buggies For Sale, ') },
    { type: 'phone', label: 'Call +61420128746', value: '+61420128746', url: 'tel:+61420128746' },
    { type: 'email', label: 'Email Sales & Support', value: 'sales@buggiesforsale.com.au', url: 'mailto:sales@buggiesforsale.com.au' },
    { type: 'sms', label: 'SMS Text Message', value: '+61420128746', url: 'sms:+61420128746' },
  ],
};

export const SHOP = {
  minOrder: 250,
  freeShippingThreshold: 1000,
  shippingFee: 95,
  returnDays: 5,
  transitDays: { min: 3, max: 7 },
  cryptoDiscount: 10,
  paymentMethods: [
    'Bank Transfer (Osko / EFT)',
    'PayID',
    'Cryptocurrency (Bitcoin / USDT) - 10% Discount',
  ],
};
