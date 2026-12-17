export const config = { api: { bodyParser: false } };
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'POST') return res.status(405).end();
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > 4e6) return res.status(413).json({ success: false }); chunks.push(c); }
  const r = await fetch('https://api.imgbb.com/1/upload?key=' + process.env.IMGBB_KEY, {
    method: 'POST', headers: { 'content-type': req.headers['content-type'] }, body: Buffer.concat(chunks) });
  res.status(r.status).json(await r.json());
}
