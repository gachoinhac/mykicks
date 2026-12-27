#!/bin/sh
# Sculpts several heads, three at a time: sh tools/heads/run.sh "dad mum" render export
cd "$(dirname "$0")/../.."; B="${BLENDER:-/c/Program Files/Blender Foundation/Blender 5.3/blender.exe}"; names=$1; shift; i=0
for n in $names; do ( "$B" -b --factory-startup -P tools/heads/sculpt.py -- $n "$@" 2>&1 | grep -E "Error|line [0-9]|^level" | sed "s/^/$n: /" ) & i=$((i+1)); [ $((i%3)) = 0 ] && wait; done; wait
