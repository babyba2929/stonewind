#!/bin/bash
# 원본(dev/src/patches)에서 dev/index.html 을 만든다. 올라가는 index.html 은 deploy.sh 가 바꾼다
cd "$(dirname "$0")/src/patches" && python3 build.py 2>&1 | grep -E "Assert|Error|line [0-9]|^built"
test "${PIPESTATUS[0]}" = 0
