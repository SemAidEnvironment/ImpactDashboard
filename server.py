from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from mimetypes import guess_type
from pathlib import Path
from urllib.error import URLError
from urllib.parse import parse_qs, unquote, urlparse
from urllib.request import Request, urlopen


HOST = "127.0.0.1"
PORT = 5000
ROOT = Path(__file__).resolve().parent
ALLOWED_IMAGE_HOST = "earth.usercontent.google.com"


def proxy_image_response(query):
    params = parse_qs(query)
    source = params.get("url", [""])[0]
    if not source:
        return 400, [("Content-Type", "text/plain; charset=utf-8")], b"Missing image URL"

    source = unquote(source)
    source_url = urlparse(source)
    if source_url.scheme != "https" or source_url.netloc != ALLOWED_IMAGE_HOST:
        return 403, [("Content-Type", "text/plain; charset=utf-8")], b"Blocked image host"

    request = Request(
        source,
        headers={"User-Agent": "Mozilla/5.0 Impact Dashboard"},
    )

    try:
        with urlopen(request, timeout=30) as response:
            content = response.read()
            content_type = response.headers.get("content-type", "image/png")
    except URLError:
        return 502, [("Content-Type", "text/plain; charset=utf-8")], b"Proxy request failed"

    return (
        200,
        [
            ("Content-Type", content_type),
            ("Cache-Control", "public, max-age=3600"),
            ("Content-Length", str(len(content))),
        ],
        content,
    )


def status_text(status_code):
    return {
        200: "OK",
        400: "Bad Request",
        403: "Forbidden",
        404: "Not Found",
        502: "Bad Gateway",
    }.get(status_code, "Error")


def serve_file_response(path_info):
    safe_path = unquote(path_info).lstrip("/") or "index.html"
    target = (ROOT / safe_path).resolve()

    if ROOT not in target.parents and target != ROOT:
        return 403, [("Content-Type", "text/plain; charset=utf-8")], b"Forbidden"

    if target.is_dir():
        target = target / "index.html"

    if not target.is_file():
        return 404, [("Content-Type", "text/plain; charset=utf-8")], b"Not found"

    content = target.read_bytes()
    content_type = guess_type(str(target))[0] or "application/octet-stream"
    return (
        200,
        [
            ("Content-Type", content_type),
            ("Cache-Control", "public, max-age=300"),
            ("Content-Length", str(len(content))),
        ],
        content,
    )


def application(environ, start_response):
    path_info = environ.get("PATH_INFO", "/")
    query_string = environ.get("QUERY_STRING", "")

    if path_info == "/proxy-image":
        status, headers, body = proxy_image_response(query_string)
    else:
        status, headers, body = serve_file_response(path_info)

    start_response(f"{status} {status_text(status)}", headers)
    return [body]


class DashboardHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/proxy-image":
            self.proxy_image(parsed.query)
            return

        super().do_GET()

    def proxy_image(self, query):
        status, headers, content = proxy_image_response(query)
        if status != 200:
            self.send_error(status, status_text(status))
            return

        self.send_response(status)
        for key, value in headers:
            self.send_header(key, value)
        self.end_headers()
        self.wfile.write(content)


def main():
    server = ThreadingHTTPServer((HOST, PORT), DashboardHandler)
    print(f"Dashboard running at http://{HOST}:{PORT}")
    print("Keep this window open while viewing the site.")
    server.serve_forever()


if __name__ == "__main__":
    main()
