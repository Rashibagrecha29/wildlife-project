import http.server
import socketserver
import socket
import sys

PORTS = [5500, 5501, 5502]
Handler = http.server.SimpleHTTPRequestHandler

for port in PORTS:
    try:
        with socketserver.TCPServer(("", port), Handler) as httpd:
            print(f"Serving on port {port}")
            sys.stdout.flush()
            httpd.serve_forever()
    except OSError:
        print(f"port {port} in use, trying next")
        sys.stdout.flush()
        continue

print("No available ports in range.")
