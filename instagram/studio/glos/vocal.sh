#!/bin/bash
# Preset „studio, suchy i blisko” dla głosu Michała (v2, 6.12 wieczór: Michał – „za duże echo”).
# Użycie: vocal.sh <nagranie 48 kHz wav> <start s> <koniec s> <wyjście.wav>
# Kolejność: kompresja PRZED dereverbem (inaczej kompresor podbija ogon pokoju).
# 1) filtr dołu + odszumienie, 2) dereverb.py (tłumienie pogłosu pokoju, ok. 5–6 dB mniej ogona),
# 3) EQ: mniej „pudła” 300/520 Hz, obecność 3,2 kHz, powietrze 10 kHz, 4) de-esser, 5) 2 kompresory,
# 6) harmoniczne, 7) ekspander po kompresji (ucina resztę ogona), 8) skrócenie pauz, limiter.
# BEZ sztucznego pogłosu (aecho) – Michał chce suchy, bliski głos.
D=$(dirname "$0"); IN=$1; S=$2; E=$3; OUT=$4; T=$(mktemp -d)
PRE="highpass=f=95:p=2,highpass=f=95:p=2,lowpass=f=17000,afftdn=nr=18:nf=-45:tn=1,\
equalizer=f=160:t=q:w=1:g=1,equalizer=f=300:t=q:w=1:g=-5,equalizer=f=520:t=q:w=1.2:g=-3,\
equalizer=f=3200:t=q:w=1.2:g=4,equalizer=f=10000:t=h:w=0.7:g=4,deesser=i=0.7:m=0.6:f=0.5,\
acompressor=threshold=-22dB:ratio=2.5:attack=5:release=80:makeup=3:knee=6,\
aexciter=amount=1.5:drive=5:freq=3000:blend=0"
ffmpeg -v error -y -ss $S -to $E -i "$IN" -af "$PRE" -ar 48000 -ac 1 $T/a.wav
python3 "$D/dereverb.py" $T/a.wav $T/b.wav 0.8 ${SILA:-3.0}
POST="agate=threshold=0.04:ratio=4:range=0.03:attack=2:release=90:knee=3,\
silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04:stop_periods=-1:stop_duration=0.32:stop_threshold=-45dB:stop_silence=0.22,\
alimiter=limit=0.9:attack=3:release=40,afade=t=in:d=0.02,areverse,afade=t=in:d=0.08,areverse"
ffmpeg -v error -y -i $T/b.wav -af "$POST" -ar 48000 -ac 1 "$OUT"; rm -rf $T
