#!/bin/bash
#
# momenTUM - start the website.
#
# Double click this file in Finder, or run ./start.command in a terminal.
# It installs what is missing, starts the development server and opens the
# site in your browser. Stop it with Ctrl+C.
#
# Pass "clean" to throw away the build cache first: ./start.command clean

# Always work in the folder this script lives in, not wherever Finder started.
cd "$(dirname "$0")" || exit 1

# Finder does not always pass on the PATH, so make sure Homebrew is in it.
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

echo "momenTUM"
echo "========"
echo

if ! command -v npm > /dev/null 2>&1; then
  echo "Node.js is missing. Install it once with:"
  echo
  echo "    brew install node"
  echo
  read -r -p "Press return to close."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "First start: installing the packages, this takes a moment..."
  npm install || exit 1
  echo
fi

if [ "$1" = "clean" ]; then
  echo "Removing the build cache..."
  rm -rf .next
fi

# A cloud sync (iCloud, OneDrive) leaves copies like "CURRENT 3" in the build
# cache, and Turbopack then refuses to start. The project is outside such a
# folder now, but we clean up anyway in case it ever ends up in one again.
if [ -d .next ]; then
  find .next -name "* [0-9]" -print -delete 2> /dev/null
fi

# Maybe the site is already running, for example because this script was
# started twice. Next.js allows only one server per project, so in that case
# we just open the browser again.
for TRY in $(seq 3000 3010); do
  if curl -sf "http://localhost:$TRY" 2> /dev/null | grep -q momenTUM; then
    echo "momenTUM is already running at http://localhost:$TRY"
    echo "Opening your browser."
    open "http://localhost:$TRY"
    exit 0
  fi
done

# Next.js uses port 3000, but another program may have taken it.
PORT=3000
while lsof -ti:$PORT > /dev/null 2>&1; do
  PORT=$((PORT + 1))
  if [ $PORT -gt 3010 ]; then
    echo "No free port between 3000 and 3010. Close your other servers first."
    read -r -p "Press return to close."
    exit 1
  fi
done

URL="http://localhost:$PORT"
DEV_PID=""

# Make sure the server stops when this window is closed or Ctrl+C is pressed.
stop_server() {
  if [ -n "$DEV_PID" ]; then
    kill "$DEV_PID" 2> /dev/null
  fi
}
trap stop_server EXIT INT TERM

# Starts the server and waits until it answers. Returns 1 if it never does.
start_server() {
  npm run dev -- --port "$PORT" &
  DEV_PID=$!
  for _ in $(seq 1 60); do
    if curl -sf -o /dev/null "$URL"; then
      return 0
    fi
    if ! kill -0 "$DEV_PID" 2> /dev/null; then
      return 1
    fi
    sleep 1
  done
  return 1
}

echo "Starting the server on $URL ..."
echo

if ! start_server; then
  # Almost always a stale build cache in .next, so clear it and try once more.
  echo
  echo "That did not work. Clearing the build cache and trying again..."
  stop_server
  rm -rf .next
  if ! start_server; then
    echo
    echo "The server still does not start. The error is above this line."
    read -r -p "Press return to close."
    exit 1
  fi
fi

echo
echo "momenTUM is running at $URL"
echo "Opening your browser. Stop the server with Ctrl+C."
echo
open "$URL"

# Keep this window alive for as long as the server runs.
wait "$DEV_PID"
