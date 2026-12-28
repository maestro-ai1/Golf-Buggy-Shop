// Blog cover images 1600x900 (16:9): brand gradient + 1-3 product cards (white, rounded). Local, no API.
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'public/blog'); fs.mkdirSync(OUT, { recursive: true });
const cat = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));
const find = (rx) => cat.find((p) => rx.test(p.name) && p.images.length);
const POSTS = {
  'road-rules': [/Magnum 2S 2 Seat/],
  'cart-price': [/IKON HD 4S/, /Magnum 2S Platinum/],
  'electric-vs-push': [/MGI ZIP X3/, /Stinger SG-5/],
  'lithium-batteries': [/PRO-Li Plus 48V 150Ah Lithium Battery Package for Club Car/, /MGI Zip 24V 299Wh/],
  'utv-guide': [/Kayo S150/, /Cheetah 175/],
  'remote-buggy': [/Ai Navigator GPS/, /QOD Q2/],
  'go-kart-electric-go-karts': [/Drifta/, /GMX Drift/],
  'electric-buggy': [/MGI ZIP X3/, /Segway Villain/],
  'offroad-buggy': [/Cheetah 175/, /Kayo S150/],
  'golf-e-scooter': [/Golf Skate Caddy/, /IM4/],
  'beach-buggy-for-sale-au': [/Cheetah 300/],
  'trailering-a-golf-cart': [/Loading Ramps 2.4m/, /ATV Folding Ramp/],
  'atv-buggy': [/Kayo Bull 125/, /Apollo Commander 110/],
  'trailmaster-dune-buggies': [/Cheetah 175/, /Challenger 200/],
  'kids-ride-on-buggy': [/Can-Am Maverick 24V/, /John Deere 12V/],
  'ninebot-go-kart': [/Segway Ninebot GoKart Pro 2/, /Drifta/],
  'golf-cars-vs-carts': [/IKON HD 4S/, /MGI ZIP X3/],
  'trailmaster-cheetah-australia': [/Cheetah 175/, /Cheetah 300/],
  'single-seat-golf-cart': [/IM4/, /Parmaker Spirit/],
  '150cc-buggy': [/Kayo S150/],
  'polaris-rzr-170': [/RZR 200 EFI Youth Buggy/],
  'push-trolley': [/Stinger SG-5 V2 Golf Push Buggy$/, /Tri-Lite Deluxe/],
  'caddies-for-golf': [/PowaKaddy CT6/, /Motocaddy M7/],
  '2nd-hand-golf-carts': [/2018 EZGO RXV/, /2023 ECAR 627/],
  'electric-carts': [/Compass 2S 2 Seat/, /Tempo 2\+2/],
  'what-is-the-best-electric-golf-buggy-australia': [/MGI ZIP X3/, /PowaKaddy CT6/],
  'how-much-is-a-go-kart': [/HelmetKarts HA-270X/, /Segway Ninebot GoKart Pro 2/],
  'electric-go-kart-for-adults-australia': [/Segway Ninebot GoKart Pro 2/, /Crazy Kart/],
  'off-road-dune-buggy': [/Cheetah 175/, /Cheetah 300/],
  'childs-off-road-buggy': [/Kayo S70/, /Can-Am Maverick 24V/],
  'atv-vs-utv': [/Apollo RFZ Falcon/, /Kayo S150/],
  'lithium-batteries-for-golf-carts': [/PRO-Li Plus 48V 150Ah Lithium Battery Package for EZGO RXV/, /Lester Summit/],
  'golf-buggy-size': [/PowerBug NX Lithium Electric Golf Buggy$/, /Thomson E5000/],
  '12v-golf-buggy-battery': [/MGI Lithium 12V 20Ah/, /MGI Lithium 12V 299Wh/],
  'utv-accessories': [/Polaris RZR Youth Full Windshield/, /Polaris RZR 170 Front Brushguard/],
  'electric-drifting-go-kart': [/Drifta/, /GMX Drift/],
  'inexpensive-go-karts': [/HelmetKarts/, /GMX Drift/],
  'dirt-buggy': [/Mudhead/, /Kayo S150/],
  'ride-on-buggy': [/Can-Am Maverick 24V/, /John Deere 12V/],
  'beach-buggies-for-sale-in-australia': [/Cheetah 175/, /Challenger 200/],
  'electric-buggy-for-adults': [/Ninebot GoKart Pro 2/, /Crossfire E5/],
  '4x4-buggy': [/600GT/, /400GT/],
  'lithium-battery-for-golf-buggy': [/MGI Zip 24V 299Wh/, /Ai GPS+ 24V 380Wh/],
  'remote-control-golf-trolley': [/MGI Ai 500/, /QOD Q2/],
  'best-golf-push-buggy-australia': [/Clicgear Model 4/, /Rovic RV1S/],
  'used-golf-carts-on-sale': [/Tempo Refurbished/, /2015 Club Car Precedent/],
  'dune-buggies-australia': [/Cheetah 300/, /Mudhead/],
  'go-kart-purchase': [/HA-270X/, /Kayo S125/],
  'e-go-kart': [/Ninebot GoKart Pro 2/, /Drifta/],
  'cheap-buggy': [/CaddyTek 11.5/, /Kids 24V Electric Golf Cart/],
  '4x4-farm-buggy': [/Kubota RTV520/, /Polaris Ranger 500/],
  '12-volt-golf-cart-batteries': [/MGI Lithium 12V 20Ah/, /Pro-Li Core 48V 105Ah Lithium Battery Package for Club Car Precedent/],
  'push-buggy': [/Big Max IQ2/, /Stinger SG-1 Golf Push/],
  'childrens-side-by-side': [/Torpedo/, /R1 Kids Buggy/],
  'used-electric-golf-buggy-for-sale': [/PowerBug NX Lithium Electric Golf Buggy$/, /Motocaddy S1 DHC/],
  'atv-buggies-for-sale-australia': [/Apollo Commander 110/, /Crossfire X400/],
  'drifter-electric-go-kart': [/Drifta/, /GMX Drift/],
  'farm-utv': [/Kubota RTV520/, /Kayo S150/],
  'pull-buggy': [/Rovic RV1S/, /Stinger SG-5 V2 Golf Push Buggy$/],
  'buggy-cart': [/2017 EZGO RXV/, /Tempo Refurbished/],
  'shuttle-buggy': [/Magnum 6S 6 Seat/, /IKON HD 4S/],
  'golf-buggy-insurance-australia': [/PowerBug NX Lithium Electric Golf Buggy$/, /IKON HD 4S/],
  'distilled-water-golf-cart-battery': [/PRO-Li Core 48V 105Ah Lithium Battery Package for Club Car Precedent/, /Lester Summit/],
  'dune-buggy-sand': [/Cheetah 300/, /Mudhead/],
  'rzr-1000': [/RZR Trail S 1000/, /Ranger XP 1000 HD/],
  'hunting-buggy': [/Polaris Ranger 500/, /Kayo Bull 125/],
  'golf-carts-for-sale-sydney': [/IKON HD 4S 4 Seat/, /2017 EZGO RXV/],
  'golf-carts-for-sale-gold-coast': [/Magnum 6S 6 Seat/, /Magnum 4S 4 Seat/],
  'golf-carts-for-sale-victoria': [/S-Series 2 Seat Utility/, /Lithium A4 4 Seat/],
  'atv-for-sale-nsw': [/Kayo Bull 125/, /Apollo RFZ Commander 200/],
  'atv-sales-melbourne': [/Apollo RFZ Commander 125/, /Crossfire Rover 125/],
  'quad-bikes-for-sale-qld': [/Apollo RFZ Falcon 140/, /Crossfire X400/],
  'quad-bikes-adelaide-for-sale': [/Apollo Blazer 125cc/, /50cc 2 Stroke Mini Quad/],
  'utv-for-sale-qld': [/Kubota RTV520/, /Polaris Ranger 500/],
  'utv-for-sale-sydney': [/CFMOTO UFORCE 800/, /Yamaha Viking SE/],
  'utv-for-sale-victoria': [/Ranger XP 1000 HD/, /Crossfire 600GT/],
  'buggy-driving': [/Cheetah 175/, /Kayo S150/],
  'off-road-buggy-build-plans': [/Mudhead SE/, /Challenger 200/],
  'atv-mechanical': [/Kayo Bull 125/, /Apollo Commander 110/],
  'atv-sales-victoria': [/Crossfire X600/, /Kayo Bull 125/],
  'atv-gold-coast': [/Apollo RFZ Falcon/, /Crossfire Rover 125/],
  'atv-in-australia': [/Crossfire X400/, /Kayo Storm 70/],
  'childrens-petrol-buggy': [/Kayo S70/, /R1 Kids Buggy/],
  'childrens-play-buggies': [/Can-Am Maverick 24V/, /John Deere 12V/],
  '2-seater-electric-buggy': [/Lithium A2 2 Seat Golf Cart/, /Crossfire E5/],
  'polaris-rzr-utv': [/RZR XP 1000 Sport/, /RZR 200 EFI Youth Buggy/],
  'quad-bikes-perth': [/Apollo Commander 110/, /Crossfire X600/],
  'quad-bike-newcastle': [/Apollo Blazer 125cc/, /Crossfire X400/],
  'quad-bike-melbourne': [/Kayo Bull 125/, /Apollo RFZ Commander 125/],
  'quad-bikes-for-sale-tasmania': [/Apollo RFZ Falcon 140/, /Kayo Bull 125/],
  'quad-bikes-sydney-for-sale': [/Kayo Predator 125/, /Apollo RFZ Commander 200/],
  'go-karts-for-sale-perth': [/HelmetKarts HA-270X/, /GMX Drift/],
  'go-kart-dealers-melbourne': [/Kayo S125/, /Drifta/],
  'go-kart-brisbane': [/GMX Drift/, /Ninebot GoKart Pro 2/],
  'go-karts-in-sydney': [/Ninebot GoKart Pro 2/, /HelmetKarts/],
  'electric-go-karts-melbourne': [/Drifta/, /Ninebot GoKart Pro 2/],
  'electric-go-karts-adelaide': [/Drifta/, /HelmetKarts/],
  'utv-for-sale-brisbane': [/RTV-XG850/, /Polaris Ranger 500/],
  'drift-go-kart': [/Drifta/, /GMX Drift/],
  'club-tempo': [/Tempo 2\+2/, /Club Car Tempo Petrol Golf Cart$/],
  'remote-control-buggy': [/MGI ZIP Navigator Remote/, /QOD Q2/],
  'trailmaster-cheetah-for-sale': [/Cheetah 175/, /Cheetah 300/],
  'electric-go-kart-for-adults': [/Ninebot GoKart Pro 2/, /Drifta/],
  'lithium-ion-golf-cart-batteries': [/PRO-Li Core 48V 105Ah Lithium Battery Package for Club Car/, /PRO-Li Plus 48V 150Ah Lithium Battery Package for EZGO/],
  'polaris-rzr-200': [/RZR 200 EFI Youth Buggy/],
  'polaris-ranger-utv': [/Ranger 500/, /Ranger XP 1000 HD/],
  'offroad-go-kart': [/Kayo S125/, /Crossfire Blazer 200R/],
  '48v-lithium-golf-cart-battery': [/PRO-Li Plus 48V 150Ah Lithium Battery Package for Club Car/, /Lester Summit2/],
  'trailmaster-buggy-for-sale': [/Trailmaster Cheetah 300cc/, /Trailmaster Challenger 200/],
  'electric-drift-go-kart': [/Crazy Kart Electric Drift/, /GMX Drift 200cc/],
  'qod-golf-buggy': [/QOD Q2 Remote/, /QOD Q1/],
  'mgi-golf-buggy-battery': [/MGI Zip 24V 299Wh Lithium Battery/, /MGI Ai GPS\+ 24V 380Wh/],
  'mgi-golf-buggy-accessories': [/MGI Buggy Seat/, /MGI XL Cooler Bag/],
  'dune-buggy-go-kart': [/Crossfire Blazer 200R/, /Trailmaster Cheetah 175cc/],
  'sand-buggy': [/Trailmaster Cheetah 300cc/, /Hammerhead Mudhead/],
  'golf-cart-with-remote-control': [/MGI Ai 500 Remote/, /Concourse Vogue/],
  'used-buggy-for-sale': [/Used 2017 EZGO RXV/, /Used 2015 Club Car Precedent/],
  'golf-carts-for-sale-wa': [/ECAR Lithium A2 2 Seat/, /Club Car Tempo Petrol/],
};
const W = 1600, H = 900;
const bg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b2e22"/><stop offset="1" stop-color="#1c7a55"/></linearGradient><pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#ffffff" fill-opacity=".10"/></pattern></defs><rect width="100%" height="100%" fill="url(#g)"/><rect width="100%" height="100%" fill="url(#d)"/><circle cx="1420" cy="120" r="260" fill="#f07a1f" fill-opacity=".16"/><path d="M0 760 C 400 700 900 820 1600 700 V900 H0Z" fill="#082418" fill-opacity=".55"/><path d="M110 120v150" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M110 120l86 42-86 42z" fill="#f07a1f"/></svg>`);
const ONLY = process.argv.slice(2);
for (const [name, rxs] of Object.entries(POSTS).filter(([n]) => !ONLY.length || ONLY.includes(n))) {
  const items = rxs.map(find).filter(Boolean);
  const size = items.length === 1 ? 640 : 520;
  const layers = [];
  for (let i = 0; i < items.length; i++) {
    const src = path.join(ROOT, 'public' + items[i].images[0] + '.webp');
    const img = await sharp(src).resize(size - 40, size - 40).toBuffer();
    const card = await sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
      .composite([{ input: img, left: 20, top: 20 }, { input: Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="34" fill="none"/></svg>`), left: 0, top: 0 }])
      .png().toBuffer();
    const rounded = await sharp(card).composite([{ input: Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="34"/></svg>`), blend: 'dest-in' }]).png().toBuffer();
    const x = items.length === 1 ? 760 : 560 + i * 430, y = items.length === 1 ? 130 : 120 + i * 90;
    layers.push({ input: Buffer.from(`<svg width="${size + 80}" height="${size + 80}"><defs><filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#000" flood-opacity=".38"/></filter></defs><rect x="40" y="40" width="${size}" height="${size}" rx="34" fill="#fff" filter="url(#s)"/></svg>`), left: x - 40, top: y - 40 });
    layers.push({ input: rounded, left: x, top: y });
  }
  await sharp(bg).composite(layers).webp({ quality: 82 }).toFile(path.join(OUT, name + '-v2.webp'));
  console.log(name, items.map((p) => p.name).join(' + '));
}
