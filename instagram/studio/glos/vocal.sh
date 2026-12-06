#!/bin/bash
# Preset „studio” dla głosu Michała. Użycie: vocal.sh <nagranie 48 kHz wav> <start s> <koniec s> <wyjście.wav>
# Kolejność: filtr dołu → odszumienie → ekspander (zjada pogłos pokoju między słowami) → EQ (ciepło, bez „pudła”,
# obecność, powietrze) → de-esser → 2 kompresory (szczyty + wyrównanie) → lekkie harmoniczne → krótki „plate”
# → skrócenie pauz > 0,35 s do 0,25 s → miękkie wejście/wyjście. Głośność końcową (-14 LUFS) ustawia miks.
IN=$1; S=$2; E=$3; OUT=$4
CH="highpass=f=80,lowpass=f=16000,afftdn=nr=14:nf=-48:tn=1,\
agate=threshold=0.025:ratio=4:range=0.06:attack=3:release=120,\
equalizer=f=120:t=q:w=1:g=1.5,equalizer=f=300:t=q:w=1.1:g=-3.5,equalizer=f=550:t=q:w=1.4:g=-2,\
equalizer=f=3000:t=q:w=1.3:g=3,equalizer=f=11000:t=h:w=0.7:g=3,\
deesser=i=0.5:m=0.5:f=0.5,\
acompressor=threshold=-24dB:ratio=4:attack=3:release=60:makeup=4,\
acompressor=threshold=-18dB:ratio=2:attack=20:release=200:makeup=2,\
aexciter=amount=1:drive=4:freq=3500:blend=0,\
aecho=0.9:0.9:23|41:0.07|0.05,\
silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04:stop_periods=-1:stop_duration=0.35:stop_threshold=-42dB:stop_silence=0.25,\
afade=t=in:d=0.03,areverse,afade=t=in:d=0.08,areverse"
ffmpeg -v error -y -ss $S -to $E -i "$IN" -af "$CH" -ar 48000 -ac 1 "$OUT"
