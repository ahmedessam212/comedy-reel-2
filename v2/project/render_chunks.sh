#!/bin/bash
cd /home/claude/proj/remotion
CH=190; TOTAL=1309
for ((a=0; a<TOTAL; a+=CH)); do
  b=$((a+CH-1)); [ $b -ge $TOTAL ] && b=$((TOTAL-1))
  out=out/chunks/c_$(printf %04d $a).mp4
  [ -s "$out" ] && continue
  for try in 1 2 3; do
    npx remotion render src/index.ts Reel "$out" --muted --concurrency=2 --frames=$a-$b --offthreadvideo-cache-size-in-bytes=300000000 --log=error >> out/chunks.log 2>&1 && break
    echo "retry $a try $try" >> out/chunks.log; rm -f "$out"; sleep 3
  done
done
echo ALLDONE >> out/chunks.log
