#!/bin/bash
# Preset głosu Michała – wariant E „lekka korekta” (STANDARD, Michał wybrał 6.12 22:44 po porównaniu A–E).
# Użycie: vocal.sh <nagranie 48 kHz wav> <start s> <koniec s> <wyjście.wav>
# Tylko: odcięcie najniższego pomruku (60 Hz), +1,5 dB ciepła 120 Hz, -1,5 dB 350 Hz, minimalne odszumienie,
# bardzo lekkie wyrównanie głośności. NIE podbijamy środka/góry („megafon”), NIE usuwamy pogłosu, bez bramki,
# bez ucinania pauz, bez sztucznego pogłosu. Głośność końcową (-14 LUFS) ustawia miks (mixvo2.sh).
ffmpeg -v error -y -ss $2 -to $3 -i "$1" -af "highpass=f=60,afftdn=nr=6:nf=-55:tn=1,equalizer=f=120:t=q:w=1:g=1.5,equalizer=f=350:t=q:w=1:g=-1.5,acompressor=threshold=-20dB:ratio=1.8:attack=15:release=200:makeup=1:knee=8,afade=t=in:d=0.03,areverse,afade=t=in:d=0.1,areverse" -ar 48000 -ac 1 "$4"
