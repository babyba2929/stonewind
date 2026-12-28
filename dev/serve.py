"""시험용 서버. python3 dev/serve.py [포트=8790] [폴더=저장소]
저장소를 그대로 내보내되 index.html 자리에는 방금 만든 dev/index.html 을 준다 (올리기 전의 판을 본다).
폴더를 따로 주면(예: 올라간 판을 꺼낸 곳) 그 폴더의 index.html 을 그대로 준다."""
import functools, http.server, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8790
root = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else R
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, p):
        q = p.split('?')[0].split('#')[0]
        if root == R and q in ('/', '/index.html'): return os.path.join(R, 'dev', 'index.html')
        return super().translate_path(p)
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('', port), functools.partial(H, directory=root)).serve_forever()
