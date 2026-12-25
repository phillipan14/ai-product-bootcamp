#!/bin/bash
# Mac: double-click this to open the decks so that films play inside the slides.
cd "$(dirname "$0")" || exit 1
P=8765
echo "Leave this window open while you teach. Close it when you've finished."
(sleep 1; open "http://localhost:$P/index.html") &
exec python3 -m http.server $P --bind 127.0.0.1
