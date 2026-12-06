#!/bin/bash
# Preset głosu Michała – wariant B „łagodny” (wybrany przez Michała 6.12 21:18).
# Użycie: vocal.sh <nagranie 48 kHz wav> <start s> <koniec s> <wyjście.wav>
# Odszumienie, czystszy dół (-3 dB 300 Hz), wyrazistość (+3 dB 3,2 kHz), powietrze (+2,5 dB 10 kHz), de-esser,
# lekka kompresja, potem delikatne usuwanie pogłosu pokoju (dereverb.py rt60=0.6 siła=0.8).
# BEZ bramki, BEZ ucinania pauz i BEZ sztucznego pogłosu – to dawało „dziwny” efekt (wersja C, odrzucona).
D=$(dirname "$0"); T=$(mktemp -d)
ffmpeg -v error -y -ss $2 -to $3 -i "$1" -af "highpass=f=90:p=2,lowpass=f=16000,afftdn=nr=12:nf=-50:tn=1,equalizer=f=300:t=q:w=1:g=-3,equalizer=f=3200:t=q:w=1.2:g=3,equalizer=f=10000:t=h:w=0.7:g=2.5,deesser=i=0.5,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2:knee=6" -ar 48000 -ac 1 $T/a.wav
python3 "$D/dereverb.py" $T/a.wav $T/b.wav 0.6 0.8
ffmpeg -v error -y -i $T/b.wav -af "afade=t=in:d=0.03,areverse,afade=t=in:d=0.1,areverse" "$4"; rm -rf $T
