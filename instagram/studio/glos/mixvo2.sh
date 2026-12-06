#!/bin/bash
# mixvo2.sh <framesdir> <vodir> <out.mp4>  (glos juz oczyszczony; muzyka z music.py)
set -e;D=$1;V=$2;O=$3;A=/home/user/rakietomat/instagram/studio/audio.py;T=$(mktemp -d)
python3 $A $D $T/sfx.wav vo
DUR=$(python3 -c "import json;print(json.load(open('$D/events.json'))['frames']/30)")
python3 /tmp/music.py $T/mus.wav $DUR
read -a ST < <(python3 -c "import json;v=json.load(open('$D/vo.json'));print(*[round((s+v['lead'])/30*1000) for s in v['starts']])")
IN="";F="";L="";n=${#ST[@]}
for i in $(seq 1 $n); do IN="$IN -i $V/l$i.wav"; F="$F[$((i-1))]aresample=48000,aformat=channel_layouts=mono,adelay=${ST[$((i-1))]}[v$i];"; L="$L[v$i]"; done
ffmpeg -v error -y $IN -filter_complex "${F}${L}amix=inputs=$n:normalize=0,loudnorm=I=-14:TP=-1.2:LRA=6[vo]" -map "[vo]" -ar 48000 -ac 2 $T/vo.wav
ffmpeg -v error -y -i $T/vo.wav -i $T/mus.wav -i $T/sfx.wav -filter_complex "[1]volume=0.24[m];[0]asplit[a][sc];[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=30:release=400[md];[2]aresample=48000,aformat=channel_layouts=stereo,volume=0.4[s];[a][md][s]amix=inputs=3:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ar 48000 $T/mix.wav
ffmpeg -y -loglevel error -framerate 30 -i $D/%05d.jpg -i $T/mix.wav -vf "scale=1080:1920,format=yuv420p" -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 192k -shortest -movflags +faststart $O
echo done $O
