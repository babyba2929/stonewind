"""깃 페이지를 흉내 내는 시험 서버 (dev/tests/sw_launch.js 가 켠다). python3 ghserve.py <폴더> [포트=8795]
/stonewind/ 아래로 폴더를 내보낸다. 새로 올리면 모든 파일의 ETag 가 바뀌는 것(/__set?dep=2), 옛 파일이 아직 나오는 것(/__set?stale=data/a.js=/tmp/old.js, 풀 때는 stale=x=x),
끊긴 것(/__set?off=1)을 흉내 낸다. /__log 는 그동안 무엇을 물었는지 [200|304|404|HEAD, 파일, 크기] 로 알려 주고 비운다"""
import gzip, http.server, json, mimetypes, os, sys
from urllib.parse import parse_qs, urlparse
R = sys.argv[1]; PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 8795; LOG = []; ST = {'dep': '1', 'stale': {}, 'off': 0}
class H(http.server.BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def log_message(self, *a): pass
    def out(self, code, body=b'', **h):
        self.send_response(code)
        for k, v in h.items(): self.send_header(k.replace('_', '-'), v)
        if code != 304: self.send_header('content-length', str(len(body)))
        self.end_headers()
        if body and self.command != 'HEAD': self.wfile.write(body)
    def do_GET(self):
        p = urlparse(self.path); head = self.command == 'HEAD'
        if p.path == '/__log': b = json.dumps(LOG).encode(); LOG.clear(); return self.out(200, b)
        if p.path == '/__set':
            q = parse_qs(p.query); ST['dep'] = q.get('dep', [ST['dep']])[0]; ST['off'] = int(q.get('off', [ST['off']])[0])
            if 'stale' in q: ST['stale'] = dict(x.split('=') for x in q['stale'][0].split(','))
            return self.out(200)
        if ST['off']: self.close_connection = True; self.connection.close(); return
        f = p.path[len('/stonewind/'):] or 'index.html'; fp = ST['stale'].get(f) or os.path.join(R, f)
        if not p.path.startswith('/stonewind/') or not os.path.isfile(fp): LOG.append([404, f, 0]); return self.out(404)
        et = '"%s-%x"' % (ST['dep'], os.path.getsize(fp))
        if self.headers.get('if-none-match') == et: LOG.append(['HEAD' if head else 304, f, 0]); return self.out(304, etag=et, cache_control='max-age=600')
        b = open(fp, 'rb').read(); h = {'content_type': mimetypes.guess_type(f)[0] or 'application/octet-stream', 'etag': et, 'cache_control': 'max-age=600', 'vary': 'Accept-Encoding'}
        if f.rsplit('.', 1)[-1] in ('html', 'js', 'json', 'txt', 'webmanifest'): b = gzip.compress(b, 1); h['content_encoding'] = 'gzip'; h['content_type'] += '; charset=utf-8'
        LOG.append(['HEAD' if head else 200, f, 0 if head else len(b)]); self.out(200, b, **h)
    do_HEAD = do_GET
http.server.ThreadingHTTPServer(('', PORT), H).serve_forever()
