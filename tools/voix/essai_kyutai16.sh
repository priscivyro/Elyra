#!/bin/bash
# Essai d'écoute : la méditation d'une minute avec Kyutai TTS 1.6B (français-anglais, licence CC-BY 4.0), sur CPU.
set -x
git clone -q --depth 1 https://github.com/kyutai-labs/delayed-streams-modeling dsm
python dsm/scripts/tts_pytorch.py --help
# Voix françaises féminines du dépôt kyutai/tts-voices (repérées à la hauteur de voix)
python tools/voix/kyutai_voix.py > voix.txt; cat voix.txt
mkdir -p essai
i=1
for v in $(head -3 voix.txt); do
  python dsm/scripts/tts_pytorch.py texte.txt essai/k$i.wav --voice "$v" --device cpu 2>&1 | tail -15 || true
  [ -f essai/k$i.wav ] && ffmpeg -v error -y -i essai/k$i.wav -af "atempo=0.92,highpass=f=70,lowpass=f=11000,aecho=0.8:0.5:40:0.08,loudnorm=I=-19:TP=-2:LRA=7" -ac 1 -ar 24000 -b:a 96k essai/kyutai-voix-$i.mp3
  i=$((i+1))
done
ls -la essai
