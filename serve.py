import http.server
import socketserver
import os
import sys

PORT = 8092
DIRECTORY = r"c:\Users\m\Documents\iceymods"

class RobustHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        # Clean logging
        sys.stdout.write(f"[{self.log_date_time_string()}] {format % args}\n")
        sys.stdout.flush()

    def end_headers(self):
        # Enable CORS for locker and font fetching
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache, must-revalidate')
        super().end_headers()

class ThreadingServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True

if __name__ == '__main__':
    print(f"Starting robust multi-threaded server on port {PORT} for {DIRECTORY}...")
    server = ThreadingServer(('', PORT), RobustHTTPRequestHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("Server stopped.")
