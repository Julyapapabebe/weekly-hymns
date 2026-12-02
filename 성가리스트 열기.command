#!/bin/bash
# 이번 주 성가리스트를 내 컴퓨터의 작은 웹 서버로 열어 줍니다.
# (index.html 파일을 직접 열면 YouTube 화면 안 재생이 막힐 수 있어서입니다.)
# 사용법: 이 파일을 더블클릭하세요. 끝낼 때는 열린 터미널 창을 닫으면 됩니다.

cd "$(dirname "$0")" || exit 1

PYTHON="$(command -v python3 || echo /usr/bin/python3)"
PORT=5182
while lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; do
  PORT=$((PORT + 1))
done
URL="http://localhost:${PORT}/"

echo "이번 주 성가리스트: ${URL}"
echo "끝내려면 이 창을 닫거나 Ctrl+C 를 누르세요."
( sleep 1; open "$URL" ) &
exec "$PYTHON" -m http.server "$PORT" --bind 127.0.0.1
