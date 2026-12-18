"""Serve the local field log on loopback for browser preview."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Preview the offline agricultural field log."
    )
    parser.add_argument(
        "--port",
        type=int,
        default=8000,
        help="Local preview port (default: 8000).",
    )
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error("--port must be between 1 and 65535.")

    repository_directory = Path(__file__).resolve().parents[1]
    handler = partial(SimpleHTTPRequestHandler, directory=str(repository_directory))
    server = ThreadingHTTPServer(("127.0.0.1", args.port), handler)
    print(
        f"Preview: http://127.0.0.1:{args.port}/examples/journal-parcelles/ "
        "(Ctrl+C to stop)"
    )
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nPreview stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
