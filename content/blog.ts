// Blog posts. Markup: lines starting "## " are H2, "- " are list items, [text](url) are links. Written for buyers; no invented statistics.
import type { BlogPost } from '@/config/site';
import { EXTRA_POSTS } from '@/content/blog-extra';
import { MORE } from '@/content/blog-more';
import { MORE2 } from '@/content/blog-more2';
import { MORE3 } from '@/content/blog-more3';
import { MORE4 } from '@/content/blog-more4';
import { MORE5 } from '@/content/blog-more5';
import { MORE6 } from '@/content/blog-more6';
import { MORE7 } from '@/content/blog-more7';
import { EXTRA_POSTS2 } from '@/content/blog-extra2';
import { EXTRA_POSTS3 } from '@/content/blog-extra3';
import { EXTRA_POSTS4 } from '@/content/blog-extra4';
import { EXTRA_POSTS5 } from '@/content/blog-extra5';
import { EXTRA_POSTS6 } from '@/content/blog-extra6';
import { EXTRA_POSTS7 } from '@/content/blog-extra7';
import { EXTRA_POSTS8 } from '@/content/blog-extra8';
import { EXTRA_POSTS9 } from '@/content/blog-extra9';
import { EXTRA_POSTS10 } from '@/content/blog-extra10';
import { EXTRA_POSTS11 } from '@/content/blog-extra11';
import { EXTRA_POSTS12 } from '@/content/blog-extra12';
import { EXTRA_POSTS13 } from '@/content/blog-extra13';
import { EXTRA_POSTS14 } from '@/content/blog-extra14';
import { EXTRA_POSTS15 } from '@/content/blog-extra15';
import { EXTRA_POSTS16 } from '@/content/blog-extra16';

const L = {
  carts: '/golf-carts/', cartsSale: '/golf-carts/for-sale/', electricCarts: '/golf-carts/electric/', used: '/golf-carts/used/', utility: '/golf-carts/utility-4-seater/',
  buggies: '/golf-buggies/', buggiesSale: '/golf-buggies/for-sale/', electric: '/golf-buggies/motorised-electric/', remote: '/golf-buggies/remote-control/', push: '/golf-buggies/push-pull-trolleys/',
  batteries: '/parts-accessories/golf-buggy-parts/lithium-batteries/', chargers: '/parts-accessories/golf-buggy-parts/chargers-conversion-kits/', acc: '/parts-accessories/golf-cart-accessories/',
  offroad: '/off-road-buggies/', ssv: '/off-road-buggies/side-by-sides-utvs/', dune: '/off-road-buggies/dune-buggies/', kids: '/off-road-buggies/kids-buggies/', gokarts: '/off-road-buggies/go-karts/',
};

const CORE_POSTS: BlogPost[] = [
  {
    slug: 'can-you-drive-a-golf-cart-on-the-road-in-australia',
    title: 'Can You Drive a Golf Cart on the Road in Australia?',
    seoTitle: 'Can You Drive a Golf Cart on the Road in Australia? | Buggies For Sale',
    excerpt: 'Can you drive a golf cart on the road? Usually not, but it depends on your state, the vehicle and where you drive. Here is how the rules work.',
    category: 'Buying guides', date: '2026-10-18', readTime: '7 min read', targetKeyword: 'can you drive a golf cart on the road',
    image: '/blog/road-rules-v2.webp',
    content: [
      'If you own a golf cart, or you are thinking of buying one, you have probably asked whether you can take it down the street. It is one of the most common questions we hear, and the honest answer is that it depends on where you live and how the vehicle is classified.',
      'This guide explains the general picture across Australia, the questions to ask, and where to get a firm answer for your situation. It is general information and not legal advice, so always confirm with your state or territory transport authority before driving on a public road.',
      '## The short answer',
      'In most of Australia, a standard golf cart is built for the course, private property and similar closed environments. It is not designed or certified as a road vehicle, so using it on a public road is generally not allowed unless it has been approved and registered for that purpose.',
      'That does not mean carts never appear on roads. Some estates, resorts, islands and council-managed areas have specific arrangements. Those arrangements are local, and they come with conditions.',
      '## Why golf carts are treated differently',
      'Road vehicles in Australia must meet design standards for lighting, braking, seat belts, mirrors, speed and crash protection. A typical golf cart is designed for low speed on private land and does not meet those standards by default.',
      'Because rules are set by each state and territory, there is no single national answer. Transport agencies such as [Transport for NSW](https://www.transport.nsw.gov.au/), [VicRoads](https://www.vicroads.vic.gov.au/) and the [Queensland Department of Transport and Main Roads](https://www.tmr.qld.gov.au/) publish their own guidance on low-speed vehicles and registration.',
      '## Questions to ask before you drive one on a road',
      '- Is the cart approved or registrable for road use in my state, and by whom?',
      '- Does it have the required lights, indicators, mirrors, seat belts and horn?',
      '- Do I need a licence, registration and compulsory third party insurance?',
      '- Does my council, estate or resort allow carts on its streets or paths?',
      '- Does my own insurance cover use outside private property?',
      '## Private property, estates and clubs',
      'On your own land, on a golf course, or inside a gated resort or estate, you can generally use a cart under the rules of the landowner or operator. Even there, sensible safety applies: seat belts if fitted, no overloading, and drivers who are competent and, where required, licensed.',
      'If you are buying a cart for a farm, a resort or an estate, tell us the use case. We can help you choose a model with the right seating, battery and options, and our [golf carts](' + L.carts + ') range includes electric carts for [utility and multi-seat use](' + L.utility + ').',
      '## Can you make a golf cart road legal?',
      'Some owners add lights, indicators, mirrors and seat belts, but that is rarely enough on its own. In many cases a cart would need to be assessed, modified to meet standards and registered as a particular type of vehicle. That process can be complicated and costly, and it is not always possible.',
      'If road use is important to you, speak to your state transport authority first. They can tell you whether your intended vehicle can be registered and what it would take.',
      '## Safe use on the course and on private property',
      '- Follow the speed and path rules set by your club or property.',
      '- Keep to marked paths where required and avoid steep slopes with a full load.',
      '- Use seat belts and grab rails where fitted. We stock [seat belt kits, grab rails and floor mats](' + L.acc + ') for popular carts.',
      '- Do not carry more passengers than the number of seats.',
      '- Keep batteries charged and maintained. See our guide on [lithium vs lead-acid batteries](/blog/lithium-vs-lead-acid-golf-cart-batteries/).',
      '## What about golf buggies?',
      'A golf buggy that you push or that follows you across the course is a different category again. These are for use on the course and similar areas, not roads. Our range of [golf buggies for sale](' + L.buggiesSale + ') is made for walking golfers.',
      '## Bottom line',
      'Treat a golf cart as a private-property vehicle unless your state authority confirms otherwise in writing. If you are unsure, ask before you buy, because rules and enforcement can change. We are happy to talk through your use case. Call +61420128746 or message us on WhatsApp.',
    ],
    faqs: [
      ['Can I drive my golf cart on the road in NSW, Victoria or Queensland?', 'Generally no, unless the vehicle has been approved and registered for road use. Check Transport for NSW, VicRoads or Transport and Main Roads for your state.'],
      ['Do I need a licence to drive a golf cart?', 'On private property the rules are set by the owner or operator, but a licence may be required. On a public road you would need to meet road licensing rules for the vehicle class.'],
      ['Do I need insurance for a golf cart?', 'Check your own policy and the venue rules. Road use would require the appropriate registration and compulsory insurance.'],
      ['Can I add lights and mirrors to make it road legal?', 'Rarely on their own. A road vehicle must meet design standards and be registered. Ask your transport authority.'],
      ['Are there places where golf carts are allowed on streets?', 'Some estates, resorts and local areas have specific arrangements with conditions. Always check locally.'],
    ],
  },
  {
    slug: 'how-much-does-a-golf-cart-cost-in-australia',
    title: 'How Much Is a Golf Cart in Australia? Price Guide',
    seoTitle: 'How Much Is a Golf Cart in Australia? | Buggies For Sale',
    excerpt: 'How much is a golf cart? New electric golf carts typically start around $10,000 and climb with seats, battery and specification. Here is what to budget for.',
    category: 'Price guides', date: '2026-10-17', readTime: '8 min read', targetKeyword: 'how much is a golf cart',
    image: '/blog/cart-price-v2.webp',
    content: [
      'Golf cart prices vary widely, and online listings can leave you guessing what the real total will be. This guide breaks down what a golf cart costs in Australia, what affects the price and what extras to plan for.',
      'The figures below reflect new electric carts we list at the time of writing, with GST included. Prices change, so always check the current listing.',
      '## Typical price ranges',
      'New electric golf carts in Australia generally start at around $10,000 for a basic two-seat model and rise past $20,000 for large, six or eight seat and heavy-duty carts. Premium trims, special colours and commercial specifications sit at the top of the range.',
      'Used carts can cost considerably less, but their value depends heavily on battery age and overall condition.',
      '## What affects the price',
      '- **Seat count.** Two-seat carts cost less than four, six or eight seat models.',
      '- **Battery type.** Lithium packs cost more up front than lead-acid but last longer and weigh less.',
      '- **Specification level.** Suspension, lighting, touchscreens, tyres and finishes all add cost.',
      '- **Use.** Commercial and utility versions are built tougher and priced accordingly.',
      '- **Brand and support.** Established brands with local parts support cost more than unbranded imports.',
      '## Two seaters vs four seaters',
      'A two-seat cart suits golf, small properties and light utility use. A four-seat cart fits families, small groups and estate shuttles. Our [golf carts for sale](' + L.cartsSale + ') range covers both, including four-seat models listed under [utility and 4-seater carts](' + L.utility + ').',
      '## New vs used',
      'New carts bring a full warranty, fresh batteries and the latest features. Used carts can be a bargain, but replacing a worn battery pack can erase the savings. If you are considering used, read our [used golf cart checklist](' + L.used + ') and budget for a lithium upgrade, which you can price on our [lithium battery page](' + L.batteries + ').',
      '## Costs beyond the sticker price',
      '- **Freight.** Heavy items need freight. We offer free delivery over $1,000 to major metro and depot corridors, with a flat $95 fee below that.',
      '- **Accessories.** Seat belts, lights, mats, bag racks and covers add comfort and safety. See [golf cart accessories](' + L.acc + ').',
      '- **Charging.** Most carts charge from a standard outlet, and running costs are low compared with petrol.',
      '- **Servicing.** Electric carts have fewer moving parts, but tyres, brakes and suspension still need attention.',
      '## How to get the best price',
      'Compare the delivered price, not just the sticker price. Check what is included, whether warranty applies and what parts support exists.',
      'Pay by bank transfer (Osko or EFT) or PayID, or use Bitcoin or USDT for an extra 10% discount.',
      '## Frequently asked budget questions',
      'Most first-time buyers want to know whether to go for lithium. In most cases, yes. A lithium cart costs more now but typically saves on battery replacement and weight later.',
      'If you are unsure what you need, call us on +61420128746. We can recommend a model by seat count, use and budget.',
    ],
    faqs: [
      ['How much is a new golf cart in Australia?', 'New electric carts typically start around $10,000 and can exceed $20,000 for large or premium models. Prices include GST on our site.'],
      ['Is a lithium golf cart worth it?', 'For most buyers, yes. Lithium costs more up front but is lighter, needs less maintenance and typically lasts longer than lead-acid.'],
      ['Why are some carts much cheaper?', 'Lower prices can reflect used condition, older battery tech, fewer seats or unbranded models with limited support.'],
      ['Do golf cart prices include delivery?', 'Orders over $1,000 ship free to major metro and depot corridors. Otherwise a flat $95 freight fee applies.'],
      ['Can I pay with crypto?', 'Yes. Bitcoin and USDT payments receive an extra 10% discount at checkout.'],
    ],
  },
  {
    slug: 'electric-vs-push-golf-buggy-which-should-you-buy',
    title: 'Electric Golf Buggy vs Push Buggy: Which Should You Buy?',
    seoTitle: 'Electric Golf Buggy vs Push Buggy | Buggies For Sale',
    excerpt: 'A push buggy costs a few hundred dollars and needs no charging. An electric golf buggy adds a motor and a bigger price. Here is how to choose between them.',
    category: 'Buying guides', date: '2026-10-16', readTime: '7 min read', targetKeyword: 'electric golf buggy',
    image: '/blog/electric-vs-push-v2.webp',
    content: [
      'Most golfers who stop carrying their bag end up choosing between a push buggy and an electric buggy. Both save your back, but they suit different golfers and budgets. This guide helps you decide, and you can browse our [electric golf buggies](/golf-buggies/motorised-electric/) and [push and pull trolleys](/golf-buggies/push-pull-trolleys/) as you read.',
      '## Push buggies in a nutshell',
      'A push (or pull) buggy is a light, foldable frame with wheels. You push it, steer it and pull it up slopes. There is no motor and no battery. Models like the Stinger SG-1 and SG-5 fold quickly and include handy storage.',
      'Push buggies are the lowest cost way to stop carrying your clubs, and they never run out of power. Browse our [push golf buggies](' + L.push + ') to compare.',
      '## Electric buggies in a nutshell',
      'An electric buggy adds a motor and a rechargeable battery. You steer and the buggy does the work, including up hills. Models like the MGI Zip X3, PowerBug NX and QOD Q1 fold compact and use lithium batteries. See our [electric golf buggies](' + L.electric + ').',
      '## Side-by-side comparison',
      '- **Price.** Push buggies are the cheapest. Electric buggies cost several times more.',
      '- **Effort.** Push buggies need effort on hills. Electric buggies take the load.',
      '- **Weight.** Push buggies are lighter to lift into the car. Electric buggies weigh more because of the motor and battery.',
      '- **Maintenance.** Push buggies need almost none. Electric buggies need battery care and charging.',
      '- **Features.** Electric buggies can add GPS, downhill control and parking brakes.',
      '## Who should buy a push buggy?',
      'A push buggy suits golfers on flat or gently rolling courses, golfers who want the lowest cost and golfers who like to keep things simple.',
      '## Who should buy an electric buggy?',
      'An electric buggy suits golfers on hilly courses, golfers who want to save energy for the round and golfers who play often enough to justify the cost.',
      '## What about remote control?',
      'Remote buggies take electric buggies one step further, following your commands so you walk hands-free. They cost more and suit golfers who value speed and convenience. Read our [remote control golf buggy guide](/blog/remote-control-golf-buggy-buyers-guide/) for more.',
      '## Check before you buy',
      '- Will it fold small enough for your boot?',
      '- Does your golf bag suit the bag holder?',
      '- Is the battery lithium and what is the range?',
      '- What accessories do you want? See our [accessories](' + L.acc + ') for umbrella and phone holders.',
      '## Our advice',
      'If you are unsure, start with the course. A flat course suits a push buggy. A hilly course suits an electric buggy. Ask us if you want a hand: +61420128746.',
    ],
    faqs: [
      ['Is an electric golf buggy worth the extra cost?', 'If your course has hills or you want to save energy, yes. For flat courses a push buggy may be enough.'],
      ['How long does an electric buggy battery last?', 'Range depends on the battery size and terrain. Lithium batteries typically last longer than lead-acid.'],
      ['Can I convert a push buggy to electric?', 'Conversion kits exist but a purpose-built electric buggy is usually simpler.'],
      ['Which is lighter to lift into the car?', 'Push buggies, since they have no motor or battery.'],
      ['Do electric buggies fit all golf bags?', 'Most fit cart and stand bags, but check bag compatibility.'],
    ],
  },
  {
    slug: 'lithium-vs-lead-acid-golf-cart-batteries',
    title: 'Lithium Golf Cart Batteries vs Lead-Acid: Costs, Lifespan and Fit',
    seoTitle: 'Lithium Golf Cart Batteries vs Lead-Acid | Buggies For Sale',
    excerpt: 'Lithium golf cart batteries cost more up front but weigh less, need no watering and typically last longer. Here is how to decide and what to check before upgrading.',
    category: 'Maintenance', date: '2026-10-15', readTime: '8 min read', targetKeyword: 'lithium golf cart batteries',
    image: '/blog/lithium-batteries-v2.webp',
    content: [
      'If your golf cart is slowing down or running short of range, it may be time for new batteries. The big decision is whether to replace lead-acid with lead-acid or move to lithium. This guide compares both.',
      '## How lead-acid batteries work',
      'Lead-acid golf cart packs use several heavy 6V, 8V or 12V batteries in series. They are the traditional choice. They need regular watering (for flooded types), careful charging and periodic replacement.',
      '## How lithium batteries work',
      'Lithium packs use a sealed battery management system and lighter cells. They hold voltage steadier through the round and need no watering. Many carts now ship with lithium as standard.',
      '## Key differences',
      '- **Upfront cost.** Lithium costs more.',
      '- **Weight.** Lithium is much lighter, which can improve handling.',
      '- **Maintenance.** Lithium needs no watering.',
      '- **Lifespan.** Lithium typically lasts for many more cycles than lead-acid.',
      '- **Charging.** Lithium can usually be topped up at any time without harm.',
      '## What lithium packages do we stock?',
      'We stock PRO-Li lithium packages for Club Car Precedent, EZGO RXV, Yamaha G22 and ECAR 627 carts in Core 105Ah and Plus 150Ah options, plus MGI lithium batteries for buggies. See our [lithium golf cart batteries](' + L.batteries + ').',
      '## Core or Plus?',
      'The Core 105Ah package suits personal use with around two to three rounds per charge. The Plus 150Ah package is built for heavier use and longer days.',
      '## Do I need a new charger?',
      'Often yes. Lithium needs a compatible charger and some packages come with one. Browse [chargers](' + L.chargers + ') or ask us.',
      '## Installation and warranty',
      'Lithium conversions should be installed by a qualified person. Keep installation photos, because they may be required for warranty registration.',
      '## Safety',
      'Charge in a ventilated space and avoid damaged cells. A [fireproof charging box](/products/mgi-fireproof-charging-box/) adds an extra layer of protection for indoor charging.',
      '## Which should you choose?',
      'If you use your cart regularly, lithium usually pays back through lower maintenance and longer life. If you rarely use it and want the lowest cost, lead-acid can be fine. Ask us for help choosing the right package for your cart.',
    ],
    faqs: [
      ['How long do lithium golf cart batteries last?', 'They are designed for many years and thousands of charge cycles. Care and use matter.'],
      ['Can I use any battery in my golf cart?', 'No. Match voltage, connectors and charger, and confirm compatibility with your model.'],
      ['Is lithium worth the extra cost?', 'For regular use, usually yes because of lower weight and maintenance.'],
      ['Can I mix lithium and lead-acid?', 'No. Use a complete, compatible system.'],
      ['Do lithium batteries need watering?', 'No. They are sealed and maintenance-free.'],
    ],
  },
  {
    slug: 'what-is-a-utv-side-by-side-vs-atv-vs-dune-buggy',
    title: 'What Is a UTV? Side by Side vs ATV vs Dune Buggy Explained',
    seoTitle: 'What Is a UTV? Side by Side vs ATV vs Dune Buggy | Buggies For Sale',
    excerpt: 'What is a UTV? UTV, side by side, ATV, quad, dune buggy: the names overlap. This guide explains the differences so you can pick the right off-road vehicle.',
    category: 'Off-road guides', date: '2026-10-14', readTime: '7 min read', targetKeyword: 'what is a utv',
    image: '/blog/utv-guide-v2.webp',
    content: [
      'Off-road vehicles come with a confusing set of names. Is a UTV a buggy? What is a side by side? How is an ATV different? This guide sorts it out.',
      '## What is a UTV?',
      'A UTV (utility task vehicle) is an off-road vehicle with seats, a steering wheel and a load bed. It is often called a side by side because the driver and passenger sit next to each other. UTVs are built for work and play on farms, properties and trails.',
      '## What is an ATV or quad bike?',
      'An ATV (all-terrain vehicle), also called a quad bike, is ridden like a motorbike: you straddle it and steer with handlebars. ATVs are lighter and more agile than UTVs but carry fewer people and less load.',
      '## What is a dune buggy?',
      'A dune buggy is a light, open off-road vehicle with a tubular frame, built mainly for sand and recreation. Some buggies are single seat, others have two seats. Browse our [dune buggies](' + L.dune + ') such as the Trailmaster Cheetah.',
      '## What is a go kart?',
      'A go kart is a small, low-slung vehicle built for fun and racing on tracks or private land. See our [go karts](' + L.gokarts + ').',
      '## Quick comparison',
      '- **UTV / side by side:** two or more seats, steering wheel, load bed, good for work and trails.',
      '- **ATV / quad:** straddle seat, handlebars, agile, good for farm tracks.',
      '- **Dune buggy:** light, open frame, good for sand and recreation.',
      '- **Go kart:** small, low, good for tracks and private land.',
      '## Which should you buy?',
      'Choose a UTV or side by side if you need to carry people or loads. Choose a quad for agility and light work. Choose a dune buggy or go kart for recreation. For children, see our [kids buggies](' + L.kids + ') and follow manufacturer age guidance.',
      '## Rules and safety',
      'Rules for registration and use differ by state, and off-road vehicles are generally for private land or permitted areas. Always wear a helmet and appropriate gear. Check with your state authority before using one on public land.',
      '## See our range',
      'Browse our [side by side buggies and UTVs](' + L.ssv + ') and the wider [off-road buggy range](' + L.offroad + ').',
    ],
    faqs: [
      ['What does UTV stand for?', 'Utility task vehicle.'],
      ['What is the difference between a UTV and an ATV?', 'A UTV has seats and a steering wheel. An ATV is ridden with handlebars.'],
      ['Is a side by side the same as a UTV?', 'Yes, the terms are often used interchangeably.'],
      ['Can I use a UTV on the road?', 'Generally not. Check your state rules.'],
      ['Are kids allowed to drive UTVs?', 'Follow manufacturer age guidance and local rules, always with supervision.'],
    ],
  },
  {
    slug: 'remote-control-golf-buggy-buyers-guide',
    title: 'Best Remote Golf Buggy: Buyer’s Guide to MGI, QOD and Concourse',
    seoTitle: 'Best Remote Golf Buggy: Buyer’s Guide | Buggies For Sale',
    excerpt: 'Looking for the best remote golf buggy? Remote models follow your commands so you can walk hands-free. Here is how they work and what to compare.',
    category: 'Buying guides', date: '2026-10-13', readTime: '8 min read', targetKeyword: 'best remote golf buggy',
    image: '/blog/remote-buggy-v2.webp',
    content: [
      'The best remote golf buggy is the most hands-free way to play. Instead of pushing or steering, you walk the course while the buggy follows your commands. This guide explains how remote control buggies work and what to compare.',
      '## How remote golf buggies work',
      'A remote buggy has electric motors and a control system. You use a handheld remote with buttons to send the buggy ahead, stop it or bring it back. Some models also follow you automatically.',
      '## What to compare',
      '- **Remote range and reliability.** How far does the remote work, and what happens if the signal drops?',
      '- **Battery.** Lithium capacity determines how many holes you can play.',
      '- **Weight and fold.** A lighter buggy is easier to load into the car.',
      '- **Terrain.** All-terrain tyres and good motors help on hills.',
      '- **GPS.** Some models show yardages on a screen.',
      '- **Safety.** Look for downhill control and an electronic park brake.',
      '## Models to look at',
      'Our [remote control golf buggy](' + L.remote + ') range includes the MGI Zip Navigator and Zip Navigator AT, the MGI Ai 500, Ai Navigator GPS+ and Ai Navigator Halo, the QOD Q2 and the Concourse Vogue.',
      '- **MGI Zip Navigator:** a well-known remote buggy with distance functions.',
      '- **MGI Ai series:** adds GPS and a touchscreen on selected models.',
      '- **QOD Q2:** an all-terrain remote buggy with dual motors.',
      '- **Concourse Vogue:** a compact, fold-up remote buggy.',
      '## Remote or standard electric?',
      'A standard [electric golf buggy](' + L.electric + ') is cheaper and still saves effort. A remote buggy costs more but removes the need to push at all. If you are weighing the two, read our guide on [electric vs push buggies](/blog/electric-vs-push-golf-buggy-which-should-you-buy/).',
      '## Do remote buggies fit my bag?',
      'Most fit cart bags and many stand bags, but not all. Check bag-fit notes on each listing.',
      '## Maintenance and batteries',
      'Charge after play and store in a dry place. If your battery loses capacity, see [replacement lithium batteries](' + L.batteries + ').',
      '## Check club rules',
      'Some clubs have rules about powered buggies. Ask before you buy.',
      '## Ready to buy?',
      'We offer free delivery on orders over $1,000. Call +61420128746 if you would like help choosing.',
    ],
    faqs: [
      ['How does a remote golf buggy work?', 'A handheld remote tells the motors to move ahead, stop or return to you.'],
      ['How much is a remote control golf buggy?', 'Prices typically run from about $1,900 to over $3,000 depending on the model.'],
      ['Are remote buggies allowed on all courses?', 'Most allow them, but check with your club.'],
      ['Do remote buggies include GPS?', 'Some models do, such as the MGI Ai series.'],
      ['Can I use a remote buggy on hills?', 'Yes, but check motor power and downhill control.'],
    ],
  },
];

// Expansions for the first six guides: more depth, an inline product card, internal links and a high-authority outbound link each.
const ADD: Record<string, { products: string[]; add: string[] }> = {
  'can-you-drive-a-golf-cart-on-the-road-in-australia': {
    products: ['ecar-lithium-magnum-2s-2-seat-golf-cart', 'ecar-compass-2s-2-seat-golf-cart', 'club-car-tempo-petrol-golf-cart'],
    add: [
      '## A quick checklist before you buy a cart for private use',
      '- Write down where the cart will be used: a farm, an estate, a resort, a club or a workshop.',
      '- Ask the landowner or body corporate for their written rules on carts, speed and licences.',
      '- Choose seating, battery type and options to match the job. See our guide to [what a golf cart costs](/blog/how-much-does-a-golf-cart-cost-in-australia/).',
      '- Check that your insurer covers the use you have in mind.',
      '{{product:ecar-lithium-magnum-2s-2-seat-golf-cart}}',
      '## Buying new or used',
      'A new cart comes with a warranty and modern lithium batteries. A used cart can be good value if the battery and frame are sound. Read our [used golf carts buyer guide](/blog/used-golf-carts-on-sale/) and browse [used golf carts](' + L.used + ') and [petrol golf carts](/golf-carts/petrol/).',
      'For general background on what a golf cart is and how the category developed, the [golf cart overview on Wikipedia](https://en.wikipedia.org/wiki/Golf_cart) is a useful reference.',
    ],
  },
  'how-much-does-a-golf-cart-cost-in-australia': {
    products: ['ecar-lithium-a2-2-seat-golf-cart', 'club-car-tempo-petrol-golf-cart', 'ecar-lithium-magnum-4s-4-seat-golf-cart'],
    add: [
      '## What drives the price of a golf cart',
      '- **Seating:** a four-seater costs more than a two-seater, and a six or eight-seater costs more again.',
      '- **Battery type:** lithium adds to the purchase price but saves weight, maintenance and replacement costs over time.',
      '- **Brand and support:** well-known brands have better parts supply and resale value.',
      '- **Roof, windscreen, lights and accessories:** each option adds cost.',
      '- **Freight:** delivery to your postcode is a real cost, so ask for a delivered price.',
      '{{product:ecar-lithium-a2-2-seat-golf-cart}}',
      '## Running costs after you buy',
      'Electric carts cost little to run, as the main costs are charging, tyres and eventually the battery. Petrol carts need fuel, oil and servicing. If you plan to use a cart every day, running cost may matter more than the price difference at purchase. Our guide to [lithium vs lead-acid batteries](/blog/lithium-vs-lead-acid-golf-cart-batteries/) explains the biggest long-term cost.',
      '{{product:club-car-tempo-petrol-golf-cart}}',
      '## New, used or refurbished',
      'If your budget is tight, compare a refurbished or used cart. Our [used golf cart checklist](/blog/used-golf-carts-on-sale/) lists what to inspect, and our [used golf carts](/golf-carts/used/) page shows what we have listed. All prices include 10% GST, as explained on the [Australian Taxation Office website](https://www.ato.gov.au/).',
      '## How to compare quotes',
      '- Ask for the delivered price including GST and freight.',
      '- Check what is included: charger, roof, windscreen, seat belts and lights.',
      '- Confirm the warranty terms and who services the cart.',
      '- Ask about the battery type and capacity, not only the headline price.',
    ],
  },
  'electric-vs-push-golf-buggy-which-should-you-buy': {
    products: ['powakaddy-ct6-electric-golf-buggy', 'stinger-sg-5-v2-golf-push-buggy', 'mgi-zip-x3-electric-golf-buggy'],
    add: [
      '## Cost of ownership',
      'A push buggy has no battery, charger or motor to replace, so ownership cost is mostly tyres and the odd repair. An electric buggy costs more up front and has a battery that will eventually need replacing, but it saves effort every round. Think about how often you play and how hilly your course is.',
      '{{product:stinger-sg-5-v2-golf-push-buggy}}',
      '## Hills, fitness and age',
      'On a flat course a push buggy is easy and keeps the cost low. On a hilly course, or if you want to save energy for your swing, an electric buggy takes the strain. Many golfers move from push to electric as courses or fitness change.',
      '{{product:powakaddy-ct6-electric-golf-buggy}}',
      '## Course rules and etiquette',
      'Most courses allow both push and electric buggies, but some have restrictions on certain models or on wet days. Check with your club, and use [Golf Australia](https://www.golf.org.au/) as a starting point for the sport and its clubs. Read our guide to [golf e-scooters](/blog/golf-e-scooter/) if you are considering a ride-on instead.',
      '## Quick decision guide',
      '- **Walk flat courses, tight budget:** push buggy.',
      '- **Hilly course or limited energy:** electric buggy.',
      '- **Want the least effort:** a [remote control golf buggy](' + L.remote + ').',
      'Browse [electric golf buggies](' + L.electric + ') and [push and pull buggies](' + L.push + ') to compare models and prices.',
    ],
  },
  'lithium-vs-lead-acid-golf-cart-batteries': {
    products: ['pro-li-core-48v-105ah-lithium-battery-package-for-club-car-precedent', 'pro-li-plus-48v-150ah-lithium-battery-package-for-ezgo-rxv', 'mgi-zip-24v-299wh-lithium-battery'],
    add: [
      '## Weight, charging and performance',
      'A lithium pack is much lighter than a set of lead-acid batteries, which reduces the load on the motor, tyres and suspension. Lithium also holds a steady voltage through the discharge, so the cart does not feel sluggish as the battery runs down. Charging is quicker and you do not need to top up water. For the chemistry behind most modern golf cart packs, read the [lithium iron phosphate battery article](https://en.wikipedia.org/wiki/Lithium_iron_phosphate_battery).',
      '{{product:pro-li-core-48v-105ah-lithium-battery-package-for-club-car-precedent}}',
      '## Safety, storage and installation',
      '- Choose a pack with a built-in battery management system.',
      '- Use the charger supplied or specified for the pack.',
      '- Have the conversion fitted by a qualified person and keep installation photos for warranty records.',
      '- Store carts with a partial charge if they will sit for long periods.',
      '## Total cost over time',
      'Lead-acid costs less to buy but needs watering, cleaning and replacement sooner. Lithium costs more up front but can work out cheaper over the life of the cart. If you drive daily, lithium is usually the better long-term choice. If you drive rarely, a good lead-acid set may be enough.',
      'Check our [chargers and conversion kits](' + L.chargers + ') and our [lithium batteries](' + L.batteries + ') for matched packages. If you are buying a cart rather than a battery, read our [used golf cart guide](/blog/used-golf-carts-on-sale/) for what to check.',
    ],
  },
  'what-is-a-utv-side-by-side-vs-atv-vs-dune-buggy': {
    products: ['kayo-s150-side-by-side-buggy', 'trailmaster-cheetah-175cc-dune-buggy', 'kayo-bull-125-farm-quad-atv'],
    add: [
      '## Safety differences you should know about',
      'A quad bike is ridden like a motorbike, while a side-by-side has seats, seat belts and usually a roll cage. These differences change how each vehicle behaves and how riders are protected. Safe Work Australia publishes practical guidance on [quad bike safety](https://www.safeworkaustralia.gov.au/safety-topic/hazards/quad-bikes), including training, helmets and choosing the right vehicle for the job.',
      '{{product:kayo-bull-125-farm-quad-atv}}',
      '## Which one suits a farm?',
      'For small jobs, a quad can be quick and economical. For carrying people, tools or feed, a side-by-side is more stable and practical. Compare cargo capacity, seating and towing capacity before you choose.',
      '{{product:kayo-s150-side-by-side-buggy}}',
      '## Which one suits recreation?',
      'Dune buggies are light and fun on sand and tracks. Side-by-sides suit families who want seat belts and a cage. Youth quads and kids buggies suit younger riders under supervision.',
      '{{product:trailmaster-cheetah-175cc-dune-buggy}}',
      'Read more in our [off-road buggy guide](/blog/offroad-buggy/) and [ATV buggy comparison](/blog/atv-buggy/), or see the [dune buggy overview](https://en.wikipedia.org/wiki/Dune_buggy) for background.',
    ],
  },
  'remote-control-golf-buggy-buyers-guide': {
    products: ['mgi-ai-navigator-gps-remote-control-golf-buggy', 'motocaddy-m7-gps-remote-electric-golf-buggy', 'qod-q2-remote-control-all-terrain-electric-golf-buggy'],
    add: [
      '## How a remote control golf buggy works',
      'A remote buggy uses a handheld remote or a follow-me system to move forward, stop and turn. Some models include GPS, a screen and distance readouts. You walk the course and send the buggy ahead or call it back, so you carry nothing and stay close to your ball.',
      '{{product:motocaddy-m7-gps-remote-electric-golf-buggy}}',
      '## Battery, charging and range',
      'Check battery capacity against your course length, and whether the battery is lithium. A full charge should cover 18 holes with some to spare. Keep the charger in your bag for long days, and see our [lithium batteries](' + L.batteries + ') for compatible packs.',
      '## Course rules and etiquette',
      'Most clubs allow remote buggies, but some set rules on where they can go. Check with your club first, and use [Golf Australia](https://www.golf.org.au/) for general information on clubs and the game. Keep the buggy off greens and tee boxes and follow signage.',
      '{{product:mgi-ai-navigator-gps-remote-control-golf-buggy}}',
      '## Remote buggy or motorised trolley?',
      'A motorised trolley is simpler and cheaper, while a remote buggy gives hands-free control. Compare both in our guide to [electric vs push golf buggies](/blog/electric-vs-push-golf-buggy-which-should-you-buy/) and our [electric golf buggy](' + L.electric + ') range.',
    ],
  },
};

function extend(p: BlogPost): BlogPost {
  const a = ADD[p.slug];
  const m = MORE[p.slug];
  const content = [...p.content];
  const bottom = () => content.findIndex((l) => /^## (Bottom line|Final|Summary|Conclusion)/i.test(l));
  const put = (lines: string[]) => { const i = bottom(); if (i > -1) content.splice(i, 0, ...lines); else content.push(...lines); };
  if (a) put(a.add);
  if (m) put(m.add);
  if (MORE2[p.slug]) put(MORE2[p.slug]);
  if (MORE3[p.slug]) put(MORE3[p.slug]);
  if (MORE4[p.slug]) put(MORE4[p.slug]);
  if (MORE5[p.slug]) put(MORE5[p.slug]);
  if (MORE6[p.slug]) put(MORE6[p.slug]);
  if (MORE7[p.slug]) put(MORE7[p.slug]);
  return { ...p, content, products: a?.products || p.products, tags: m?.tags || p.tags };
}

export const BLOG_POSTS: BlogPost[] = [...CORE_POSTS, ...EXTRA_POSTS, ...EXTRA_POSTS2, ...EXTRA_POSTS3, ...EXTRA_POSTS4, ...EXTRA_POSTS5, ...EXTRA_POSTS6, ...EXTRA_POSTS7, ...EXTRA_POSTS8, ...EXTRA_POSTS9, ...EXTRA_POSTS10, ...EXTRA_POSTS11, ...EXTRA_POSTS12, ...EXTRA_POSTS13, ...EXTRA_POSTS14, ...EXTRA_POSTS15, ...EXTRA_POSTS16].map(extend);
