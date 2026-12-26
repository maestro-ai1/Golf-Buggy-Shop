// Usage: node scripts/make-invoice.mjs invoices/<order>.json
// Builds a branded PDF invoice (HTML -> headless Chrome). Input JSON example: invoices/example.json
// Customer data stays in invoices/ which is git-ignored. No ABN is shown (owner rule).
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';

const file = process.argv[2];
if (!file) { console.error('usage: node scripts/make-invoice.mjs invoices/<order>.json'); process.exit(1); }
const o = JSON.parse(fs.readFileSync(file, 'utf8'));

const money = (n) => '$' + n.toLocaleString('en-AU', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wallets = fs.readFileSync('config/public.ts', 'utf8');
const btc = (wallets.match(/bitcoinAddress:\s*'([^']+)'/) || [])[1];

const lines = o.items.map((i) => ({ ...i, total: Math.round(i.unitPrice * i.qty * 100) / 100 }));
const subtotal = lines.reduce((s, l) => s + l.total, 0);
const freight = o.freight ?? 0;
const gross = Math.round((subtotal + freight) * 100) / 100;
const grossBtc = Math.round(gross * (o.btcShare ?? 0.5) * 100) / 100;
const shareEft = Math.round((gross - grossBtc) * 100) / 100;
const discount = Math.round(grossBtc * ((o.btcDiscountPct ?? 0) / 100) * 100) / 100; // crypto discount on the Bitcoin half only
const shareBtc = Math.round((grossBtc - discount) * 100) / 100;
const total = Math.round((gross - discount) * 100) / 100;
const gst = Math.round((total / 11) * 100) / 100; // prices include 10% GST
const ref = o.orderRef;
const due = o.dueDate || '';

const html = `<!doctype html><html lang="en-AU"><meta charset="utf-8"><title>Invoice ${esc(o.invoiceNo)}</title>
<style>
@page{size:A4;margin:14mm}
*{box-sizing:border-box}body{font-family:Arial,Helvetica,sans-serif;color:#1b2a24;font-size:11.5px;line-height:1.45;margin:0}
.top{background:#0F3D2E;color:#fff;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;border-radius:6px}
.top h1{margin:0;font-size:26px;letter-spacing:1px}.top .co{text-align:right;font-size:11px}
.bar{height:4px;background:#F07A1F;border-radius:2px;margin:6px 0 16px}
.grid{display:flex;gap:24px;margin-bottom:14px}.grid>div{flex:1}
h3{margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:.8px;color:#0F3D2E}
table{width:100%;border-collapse:collapse;margin:8px 0}
th{background:#0F3D2E;color:#fff;text-align:left;padding:7px 8px;font-size:11px}th.r,td.r{text-align:right}
td{padding:7px 8px;border-bottom:1px solid #dde5e1}
.tot{width:46%;margin-left:auto}.tot td{border:0;padding:4px 8px}.tot tr.g td{font-weight:700;font-size:14px;border-top:2px solid #0F3D2E}
.pay{display:flex;gap:14px;margin-top:12px}.box{flex:1;border:1.5px solid #0F3D2E;border-radius:6px;padding:10px 12px}
.box h4{margin:0 0 6px;font-size:12px;color:#0F3D2E}.amt{font-size:17px;font-weight:700;color:#F07A1F;margin:2px 0 6px}
.mono{font-family:Consolas,monospace;word-break:break-all;font-size:10.5px;background:#f2f6f4;padding:4px 6px;border-radius:3px;display:block;margin:3px 0}
.note{margin-top:12px;font-size:10.5px;color:#4b5b54}.foot{margin-top:16px;border-top:1px solid #dde5e1;padding-top:8px;font-size:10.5px;color:#4b5b54;text-align:center}
</style>
<div class="top"><div><h1>TAX INVOICE</h1><div>Invoice ${esc(o.invoiceNo)}</div></div>
<div class="co"><b>Buggies For Sale Australia Pty Ltd</b><br>Sydney NSW, Australia<br>+61420128746<br>sales@buggiesforsale.com.au<br>buggiesforsale.com.au</div></div>
<div class="bar"></div>
<div class="grid">
<div><h3>Billed to</h3><b>${esc(o.customer.name)}</b><br>${esc(o.customer.company || '')}${o.customer.company ? '<br>' : ''}${esc(o.customer.address).replace(/\n/g, '<br>')}<br>${esc(o.customer.email || '')}${o.customer.phone ? '<br>' + esc(o.customer.phone) : ''}</div>
<div><h3>Invoice details</h3>Invoice date: <b>${esc(o.invoiceDate)}</b><br>Order reference: <b>${esc(ref)}</b>${due ? '<br>Payment due: <b>' + esc(due) + '</b>' : ''}<br>Currency: AUD, GST included</div>
</div>
<table><tr><th>Item</th><th class="r">Qty</th><th class="r">Unit price (inc GST)</th><th class="r">Amount</th></tr>
${lines.map((l) => `<tr><td>${esc(l.name)}${l.sku ? '<br><span style="color:#6b7a73;font-size:10px">SKU ' + esc(l.sku) + '</span>' : ''}${l.desc ? '<br><span style="color:#4b5b54;font-size:10.5px">' + esc(l.desc) + '</span>' : ''}</td><td class="r">${l.qty}</td><td class="r">${money(l.unitPrice)}</td><td class="r">${money(l.total)}</td></tr>`).join('')}
</table>
<table class="tot">
<tr><td>Subtotal</td><td class="r">${money(subtotal)}</td></tr>
<tr><td>Freight${freight === 0 ? ' (free delivery)' : ''}</td><td class="r">${money(freight)}</td></tr>
${discount ? `<tr><td>Bitcoin discount (${o.btcDiscountPct}% of ${money(grossBtc)})</td><td class="r" style="color:#0a7a3d">-${money(discount)}</td></tr>` : ''}
<tr class="g"><td>Total payable (AUD)</td><td class="r">${money(total)}</td></tr>
<tr><td style="color:#4b5b54">Includes GST of</td><td class="r" style="color:#4b5b54">${money(gst)}</td></tr>
</table>
${o.notes?.length ? '<h3 style="margin-top:8px">Order details</h3><ul style="margin:2px 0 0 16px;padding:0">' + o.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul>' : ''}
<h3 style="margin-top:10px">Payment for this invoice (${o.mode === 'btc' ? 'part 1 of 2, Bitcoin' : 'part 2 of 2, bank transfer'})</h3>
<div class="pay">
${o.mode === 'btc' ? `<div class="box"><h4>Pay by Bitcoin (BTC)</h4><div class="amt">${money(shareBtc)} AUD${o.btcAmount ? '' : ' equivalent'}</div>
${o.btcAmount ? 'Amount: <b>' + esc(o.btcAmount) + ' BTC</b><br>' : ''}Send to this Bitcoin address:<span class="mono">${esc(btc)}</span>
Reference: <b>${esc(ref)}-BTC</b><br>${o.btcRateNote ? esc(o.btcRateNote) : 'The BTC amount is confirmed on the day of payment. Send exactly the amount we confirm.'}</div>`
: `<div class="box"><h4>Pay by bank transfer (EFT / Osko)</h4><div class="amt">${money(shareEft)} AUD</div>
${o.bank.bankName ? 'Bank: <b>' + esc(o.bank.bankName) + '</b><br>' : ''}Account name: <b>${esc(o.bank.accountName)}</b><br>BSB: <b>${esc(o.bank.bsb)}</b><br>Account number: <b>${esc(o.bank.accountNumber)}</b>${o.bank.payid ? '<br>PayID: <b>' + esc(o.bank.payid) + '</b>' : ''}<br>Reference: <b>${esc(o.eftRef || ref + '-EFT')}</b>${o.bank.description ? '<br>Payment description: <b>' + esc(o.bank.description) + '</b>' : ''}</div>`}
<div class="box" style="border-style:dashed"><h4>Order payment summary</h4>Order total: <b>${money(total)}</b><br>This invoice (${o.mode === 'btc' ? 'Bitcoin' : 'EFT'}): <b>${money(o.mode === 'btc' ? shareBtc : shareEft)}</b><br>Other half (${o.mode === 'btc' ? 'EFT' : 'Bitcoin'}): <b>${money(o.mode === 'btc' ? shareEft : shareBtc)}</b>${o.otherInvoiceNo ? '<br>See invoice <b>' + esc(o.otherInvoiceNo) + '</b>' : '<br>Issued on a separate invoice'}</div>
</div>
<div class="note">Please send ${o.mode === 'btc' ? 'the Bitcoin transaction ID' : 'the transfer receipt'} to sales@buggiesforsale.com.au quoting ${esc(ref)}. Your order is booked for freight once both invoices are paid${o.mode === 'btc' ? ' and the Bitcoin payment has blockchain confirmation. Double-check the address before sending: Bitcoin transfers cannot be reversed' : ''}.</div>
<div class="foot">Buggies For Sale Australia Pty Ltd · +61420128746 · sales@buggiesforsale.com.au · Thank you for your order.</div>
</html>`;

const base = process.env.USERPROFILE + '/AppData/Local/npm-cache/_npx/';
const dir = fs.readdirSync(base).map((d) => base + d + '/node_modules').find((d) => fs.existsSync(d + '/puppeteer-core') && fs.existsSync(d + '/chrome-launcher'));
const req = createRequire(dir + '/x.js');
const puppeteer = req('puppeteer-core');
const exe = req('chrome-launcher').Launcher.getFirstInstallation();
const out = file.replace(/\.json$/, '.pdf');
const b = await puppeteer.launch({ executablePath: exe, headless: 'new' });
const p = await b.newPage();
await p.setContent(html, { waitUntil: 'load' });
await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
await b.close();
console.log(`${out} | subtotal ${money(subtotal)} freight ${money(freight)} total ${money(total)} | EFT ${money(shareEft)} + BTC ${money(shareBtc)}`);
