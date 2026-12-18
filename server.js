const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };

function sendJson(res, code, data) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

function app(req, res) {
  const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (requestUrl.pathname === '/health') {
    return sendJson(res, 200, { status: 'ok', service: 'CloudWise ABES', timestamp: new Date().toISOString(), uptimeSeconds: Math.round(process.uptime()) });
  }
  if (requestUrl.pathname === '/api/rate-card') {
    return sendJson(res, 200, { currency: 'INR', rateCardVersion: 'ABES-2026.1', rates: { computePerVcpuHour: 1.2, memoryPerGbHour: 0.35, storagePerGbMonth: 1.5, databasePerGbMonth: 3.5, bandwidthPerGb: 2.0, paasBaseMonthly: 850, saasPerUserMonthly: 220 } });
  }
  const safePath = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname;
  const filePath = path.resolve(PUBLIC_DIR, `.${safePath}`);
  if (!filePath.startsWith(PUBLIC_DIR + path.sep) && filePath !== path.join(PUBLIC_DIR, 'index.html')) return sendJson(res, 403, { error: 'Forbidden' });
  fs.readFile(filePath, (error, content) => {
    if (error) return sendJson(res, 404, { error: 'Not found' });
    res.writeHead(200, { 'Content-Type': types[path.extname(filePath)] || 'application/octet-stream' });
    res.end(content);
  });
}

if (require.main === module) http.createServer(app).listen(PORT, () => console.log(`CloudWise is running at http://localhost:${PORT}`));
module.exports = { app };
