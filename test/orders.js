// Order test: runs the <script> from the page as written and prints, for each order,
// whether it went through or was refused.
// Usage: node test/orders.js site/index.html test/orders.json   (orders.json is [{label, items, note}])
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const orders = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
for (const o of orders) {
  let handler, sent = null;
  const msg = { style: {}, textContent: '' };
  const form = { addEventListener: (_, h) => { handler = h; } };
  const document = { getElementById: id => (id === 'orderForm' ? form : msg) };
  const location = { set href(v) { sent = v; } };
  const values = { name: 'Rail', email: 'rail@example.com', phone: '', date: '2026-12-19', items: o.items, note: o.note };
  class FormData { constructor() {} get(k) { return values[k]; } }
  new Function('document', 'location', 'FormData', code)(document, location, FormData);
  handler({ preventDefault() {}, target: {} });
  console.log(JSON.stringify({ label: o.label, items: o.items, note: o.note, passed: sent !== null, message: sent ? '' : msg.textContent }));
}
