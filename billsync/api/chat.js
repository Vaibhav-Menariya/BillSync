const gemini = require('./_gemini');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  try {
    const { question, records, today } = req.body || {};
    if (!question) return res.status(400).json({ error: 'Missing question.' });
    const prompt = `You are the BillSync assistant for a small business. Answer ONLY from the invoice records below (amounts in INR).
If the records cannot answer, say so. Be concise and show the numbers you used. Today is ${today}.
Records (JSON): ${JSON.stringify((records || []).slice(0, 300))}

Question: ${question}`;
    res.status(200).json({ answer: await gemini([{ text: prompt }], false) });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
