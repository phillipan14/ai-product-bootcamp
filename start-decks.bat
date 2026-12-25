@echo off
rem Windows: double-click this to open the decks so that films play inside the slides.
cd /d "%~dp0"
echo Leave this window open while you teach.
start "" http://localhost:8765/index.html
py -m http.server 8765 --bind 127.0.0.1
