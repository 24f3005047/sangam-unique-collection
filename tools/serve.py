"""Shows the website on your computer the way Vercel shows it online: with the
headers from vercel.json, with the "Page not found" page, and never an old copy.

    python tools/serve.py            then open http://localhost:8000
    python tools/serve.py 8080       on another port
"""
import http.server, json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONFIG = json.loads((ROOT / 'vercel.json').read_text(encoding='utf8'))
PUBLIC = ROOT / CONFIG['outputDirectory']
RULES = [(re.compile(rule['source'] + '$'), rule['headers']) for rule in CONFIG['headers']]


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.webmanifest': 'application/manifest+json',
                      '.js': 'text/javascript', '.woff2': 'font/woff2'}

    def __init__(self, *args):
        super().__init__(*args, directory=str(PUBLIC))

    def end_headers(self):
        path, headers = self.path.split('?')[0], {}
        for rule, pairs in RULES:
            if rule.match(path):
                headers.update({h['key']: h['value'] for h in pairs})
        headers.pop('Content-Type', None)                    # already sent
        headers['Cache-Control'] = 'no-cache'                # online the files are kept; here you want your last change
        for key, value in headers.items():
            self.send_header(key, value)
        super().end_headers()

    def send_error(self, code, message=None, explain=None):
        page = PUBLIC / '404.html'
        if code != 404 or not page.exists():
            return super().send_error(code, message, explain)
        body = page.read_bytes()
        self.send_response(404)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(body)

    def log_message(self, form, *args):
        if len(args) > 1 and str(args[1]).startswith(('4', '5')):
            super().log_message(form, *args)                 # only what went wrong


class Server(http.server.ThreadingHTTPServer):
    allow_reuse_address = sys.platform != 'win32'            # or Windows lets two servers share a port

    def handle_error(self, request, client_address):
        if not isinstance(sys.exc_info()[1], ConnectionError):   # the browser left before the file was sent: fine
            super().handle_error(request, client_address)


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    try:
        with Server(('localhost', port), Handler) as server:
            print(f'The website is at http://localhost:{port}  (press Ctrl+C to stop)', flush=True)
            server.serve_forever()
    except KeyboardInterrupt:
        pass
    except OSError as e:
        sys.exit(f'Port {port} is busy, try another one: python tools/serve.py {port + 1}   ({e})')
