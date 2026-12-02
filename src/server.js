import http from 'node:http';
import { listItems, resolveFilter } from './items.js';

const port = Number(process.env.PORT ?? 4100);

http
  .createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (url.pathname === '/items') {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(listItems(resolveFilter(url.searchParams))));
      return;
    }
    res.statusCode = 404;
    res.end('not found');
  })
  .listen(port, () => console.log(`items API on http://localhost:${port}`));
