// A tiny dependency-free mock of the app under test, so the example runs with no backend.
// Serves a /deposit page whose form accepts 10.00–5000.00 with up to two decimals.
const http = require('http');

const PORT = Number(process.env.PORT) || 3100;

const PAGE = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Deposit</title></head>
<body>
  <h1>Deposit</h1>
  <label for="amount">Amount</label>
  <input id="amount" name="amount" autocomplete="off">
  <button id="submit" type="button">Deposit</button>
  <p id="message"></p>
  <script>
    document.getElementById('submit').addEventListener('click', function () {
      var raw = document.getElementById('amount').value.trim();
      var msg = document.getElementById('message');
      var n = Number(raw);
      // valid: a number with up to two decimals, within [10, 5000]
      var ok = /^\\d+(\\.\\d{1,2})?$/.test(raw) && n >= 10 && n <= 5000;
      if (ok) {
        msg.removeAttribute('role');
        msg.textContent = 'Deposit accepted';
      } else {
        msg.setAttribute('role', 'alert');
        msg.textContent = 'Invalid amount';
      }
    });
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const path = (req.url || '/').split('?')[0];
  if (path === '/deposit' || path === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(PAGE);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('not found');
  }
});

server.listen(PORT, '127.0.0.1', () => {
  // eslint-disable-next-line no-console
  console.log(`mock server on http://127.0.0.1:${PORT}`);
});
