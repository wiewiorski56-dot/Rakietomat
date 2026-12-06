#!/bin/bash
# mk.sh <framesdir> <out.mp4>
python3 /tmp/studio/audio.py $1 /tmp/studio/a.wav && python3 /tmp/studio/audio.py $1 /tmp/studio/b.wav nomusic && \
ffmpeg -y -loglevel error -framerate 30 -i $1/%05d.jpg -i /tmp/studio/a.wav -vf "scale=1080:1920,format=yuv420p" -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 160k -shortest -movflags +faststart $2 && \
ffmpeg -y -loglevel error -framerate 30 -i $1/%05d.jpg -i /tmp/studio/b.wav -vf "scale=1080:1920,format=yuv420p" -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 160k -shortest -movflags +faststart ${2%.mp4}-bez-muzyki.mp4
