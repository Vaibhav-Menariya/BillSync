const gemini = require('./_gemini');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  try {
    const { data, mime } = req.body || {};
    if (!data || !mime) return res.status(400).json({ error: 'Missing file data.' });
    const prompt = `Read this invoice and return JSON only with these keys:
vendor (string), invoice_number (string), invoice_date (YYYY-MM-DD), due_date (YYYY-MM-DD or null),
total_amount (number, final payable amount), tax_amount (number or null, GST/VAT total),
category (one of: Rent, Supplies, Electricity, Equipment, Operations, Travel, Other).
Use null for anything not visible on the invoice. Do not guess.`;
    const text = await gemini([{ inline_data: { mime_type: mime, data } }, { text: prompt }], true);
    res.status(200).json(JSON.parse(text.replace(/```json|```/g, '').trim()));
  } catch (e) { res.status(500).json({ error: e.message }); }
};
