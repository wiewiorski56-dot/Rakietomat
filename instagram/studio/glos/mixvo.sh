#!/bin/bash
# mixvo.sh <framesdir> <vodir> <out.mp4>
set -e;D=$1;V=$2;O=$3;A=/home/user/rakietomat/instagram/studio/audio.py;T=$(mktemp -d)
python3 $A $D $T/sfx.wav vo
mkdir $T/m && python3 -c "import json;e=json.load(open('$D/events.json'));e['ev']=[];json.dump(e,open('$T/m/events.json','w'))" && python3 $A $T/m $T/mus.wav music
read -a ST < <(python3 -c "import json;v=json.load(open('$D/vo.json'));print(*[round((s+v['lead'])/30*1000) for s in v['starts']])")
IN="";F="";n=${#ST[@]}
for i in $(seq 1 $n); do IN="$IN -i $V/l$i.wav"; F="$F[$((i-1))]aresample=48000,aformat=channel_layouts=mono,adelay=${ST[$((i-1))]}[v$i];"; done
L="";for i in $(seq 1 $n); do L="$L[v$i]"; done
ffmpeg -v error -y $IN -filter_complex "${F}${L}amix=inputs=$n:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,loudnorm=I=-16:TP=-1.5[vo]" -map "[vo]" -ar 48000 $T/vo.wav
ffmpeg -v error -y -i $T/vo.wav -i $T/mus.wav -i $T/sfx.wav -filter_complex "[1]aresample=48000,volume=0.30[m];[0]asplit[a][sc];[m][sc]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=350[md];[2]aresample=48000,volume=0.55[s];[a][md][s]amix=inputs=3:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ac 2 -ar 48000 $T/mix.wav
ffmpeg -y -loglevel error -framerate 30 -i $D/%05d.jpg -i $T/mix.wav -vf "scale=1080:1920,format=yuv420p" -c:v libx264 -crf 19 -preset medium -c:a aac -b:a 192k -shortest -movflags +faststart $O
echo done $O
