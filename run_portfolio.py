import functools
import http.server
import socket
import sys
import threading
import webbrowser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


def find_free_port(start=3000):
    for port in range(start, start + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            if s.connect_ex(("127.0.0.1", port)) != 0:
                return port
    return 0


def main():
    port = find_free_port(3000)
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(BASE_DIR))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    actual_port = server.server_address[1]
    url = f"http://127.0.0.1:{actual_port}/index.html"

    print(f"Portfolio website running at {url}")
    print("Close this window or press Ctrl+C to stop.")

    if "--no-browser" not in sys.argv:
        threading.Timer(0.5, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nPortfolio server stopped.")
        server.server_close()


if __name__ == "__main__":
    main()
