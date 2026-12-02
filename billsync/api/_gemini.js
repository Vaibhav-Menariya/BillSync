const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
module.exports = async function gemini(parts, json) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY is not set on the server.');
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: json ? { responseMimeType: 'application/json', temperature: 0 } : { temperature: 0.2 }
    })
  });
  const d = await r.json();
  if (!r.ok) throw new Error(d.error?.message || 'Gemini request failed');
  const text = d.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
  if (!text) throw new Error('Gemini returned an empty response.');
  return text;
};
