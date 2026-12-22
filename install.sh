#!/bin/sh
# 기억 서재 · 라이트판 (마리나라 엔진용 기억 모듈) — 설치·업데이트
# 원작 기억 서재(tlsiddl/marinara-memory-module, MIT)의 install.sh 를 그대로 따르고, 받을 곳만 바꿨습니다.
#   이 저장소를 받아 푼 폴더에서:  sh install.sh               (파일을 그 폴더에서 복사합니다)
#   서버(도커)에서 바로:           curl -fsSL https://raw.githubusercontent.com/doraneee/marinara-memory-module-lite/main/install.sh | sh
#   그냥 실행·Termux:              마리나라 폴더에서 같은 명령
#   이전 버전으로 되돌리기:         sh install.sh rollback   (또는 같은 명령 끝의 sh 를  sh -s -- rollback  으로)
# 원작 기억 서재를 쓰던 곳에 설치하면 같은 자리의 파일을 바꾸는 업데이트입니다. 기억 데이터는 마리나라 데이터 폴더에 있어서
# 지워지지 않고, 그대로 이어서 씁니다. 원작으로 돌아가려면 원작의 설치 명령을 다시 실행하면 됩니다.
set -e

REPO="${MEMORY_MODULE_REPO:-doraneee/marinara-memory-module-lite}"
# Run as a file next to memory-module/ (an unpacked copy of this repository): the files come from there.
LOCAL_SRC=""
case "$(basename "$0" 2>/dev/null)" in
  install.sh)
    _here="$(cd "$(dirname "$0")" 2>/dev/null && pwd || true)"
    if [ -n "$_here" ] && [ -f "$_here/memory-module/marinara-memory-runtime.cjs" ] && [ -f "$_here/memory-module/lib/lite-align.cjs" ]; then LOCAL_SRC="$_here"; fi ;;
esac
ACTION="${1:-install}"
FILES="memory-module/marinara-memory-runtime.cjs memory-module/memory-cli.cjs memory-module/lib/ledger.cjs memory-module/lib/service.cjs memory-module/lib/scenes.cjs memory-module/lib/recall.cjs memory-module/lib/speakers.cjs memory-module/lib/vectors.cjs memory-module/lib/translate.cjs memory-module/lib/selected.cjs memory-module/lib/aliases.cjs memory-module/lib/names.cjs memory-module/lib/features.cjs memory-module/lib/backup.cjs memory-module/lib/address.cjs memory-module/lib/state.cjs memory-module/lib/places.cjs memory-module/lib/knowledge.cjs memory-module/lib/conflicts.cjs memory-module/lib/keepsakes.cjs memory-module/lib/notebook.cjs memory-module/lib/reasons.cjs memory-module/lib/trackers.cjs memory-module/lib/simulator.cjs memory-module/lib/petnotes.cjs memory-module/lib/worldlink.cjs memory-module/lib/props.cjs memory-module/lib/person-fill.cjs memory-module/lib/lite-align.cjs memory-module/lib/lite-vectors.cjs"
RUNTIME_IN_DOCKER="/app/memory-module/marinara-memory-runtime.cjs"

say() { printf '%s\n' "$*"; }
fail() { printf '\n[설치 실패] %s\n' "$*" >&2; exit 1; }

# The holding folder of a download that did not finish is taken away on any exit.
NEW=""
trap 'if [ -n "$NEW" ] && [ -d "$NEW" ]; then rm -rf "$NEW"; fi' EXIT

# The command this run came from, for messages that ask to run it again.
rerun_command() { # rerun_command [rollback]
  if [ -n "$LOCAL_SRC" ]; then printf 'sh install.sh%s' "${1:+ $1}"
  else printf 'curl -fsSL https://raw.githubusercontent.com/%s/main/install.sh | sh%s' "$REPO" "${1:+ -s -- $1}"; fi
}

# A file or folder of the memory module this account cannot change (left by an earlier install run with sudo).
blocked_path() { # blocked_path <memory-module folder>  -> prints the first one, or nothing
  [ "$(id -u 2>/dev/null)" = 0 ] && return 0
  if [ ! -e "$1" ]; then
    _up="$(dirname "$1")"
    [ -w "$_up" ] || printf '%s\n' "$_up"
    return 0
  fi
  for _p in "$1" "$1/lib" "$1/.prev" "$1/.prev/lib" "$1/.incoming" "$1/.incoming/lib"; do
    if [ -e "$_p" ] && [ ! -w "$_p" ]; then printf '%s\n' "$_p"; return 0; fi
  done
  for _f in $FILES memory-module/mm; do
    _rel="${_f#memory-module/}"
    for _p in "$1/$_rel" "$1/.prev/$_rel"; do
      if [ -e "$_p" ] && [ ! -w "$_p" ]; then printf '%s\n' "$_p"; return 0; fi
    done
  done
  return 0
}

# Checked before anything is downloaded or moved, so the module is never left half replaced.
stop_if_blocked() { # stop_if_blocked <memory-module folder> [rollback]
  _bad="$(blocked_path "$1")"
  [ -n "$_bad" ] || return 0
  _me="$(id -un 2>/dev/null || printf '%s' "${USER:-$LOGNAME}")"
  _dir="$1"; [ -e "$_dir" ] || _dir="$(dirname "$1")"
  fail "이 계정($_me)으로는 고칠 수 없는 파일이 있어서 아무것도 바꾸지 않았습니다: $_bad
  예전에 sudo로 설치하면서 생긴 파일일 거예요. 기존 기억 모듈은 그대로입니다.
  아래 두 줄을 차례로 실행해 주세요. 첫 줄은 그 폴더의 주인을 이 계정으로 돌려 둡니다.

  sudo chown -R $_me: $_dir
  $(rerun_command "$2")"
}

fetch() { # fetch <url or local:path> <file>
  case "$1" in local:*) cp "${1#local:}" "$2"; return $? ;; esac
  if command -v curl >/dev/null 2>&1; then curl -fsSL -o "$2" "$1"
  elif command -v wget >/dev/null 2>&1; then wget -q -O "$2" "$1"
  else fail "curl이나 wget이 필요합니다."
  fi
}

# Every file comes from one and the same commit, so an update can never mix two versions.
resolve_base() {
  if [ -n "$MEMORY_MODULE_BASE" ]; then BASE="$MEMORY_MODULE_BASE"; return; fi
  if [ -n "$LOCAL_SRC" ]; then BASE="local:$LOCAL_SRC"; say "설치할 파일: $LOCAL_SRC"; return; fi
  case "$REPO" in OWNER/*|*/REPO) fail "이 설치 파일에는 저장소 주소가 아직 적혀 있지 않습니다. 저장소를 받아 푼 폴더에서 sh install.sh 로 실행해 주세요." ;; esac
  SHA=""
  if command -v curl >/dev/null 2>&1; then API="$(curl -fsSL -m 15 "https://api.github.com/repos/$REPO/commits/main" 2>/dev/null || true)"
  else API="$(wget -q -T 15 -O - "https://api.github.com/repos/$REPO/commits/main" 2>/dev/null || true)"; fi
  SHA="$(printf '%s\n' "$API" | sed -n 's/.*"sha": *"\([0-9a-f]\{40\}\)".*/\1/p' | head -n 1)"
  BASE="https://raw.githubusercontent.com/$REPO/${SHA:-main}"
}

# All files go to a holding folder first and are checked; only then do they replace the old ones,
# and the old ones are kept in memory-module/.prev (rollback puts them back).
download_module() { # download_module <marinara folder>
  M="$1/memory-module"
  if [ -n "$LOCAL_SRC" ] && [ -d "$M" ] && [ "$(cd "$M" && pwd)" = "$(cd "$LOCAL_SRC/memory-module" && pwd)" ]; then
    fail "설치할 파일과 설치할 곳이 같은 폴더입니다. 이 저장소를 마리나라 폴더 밖에 풀고, 그 폴더에서 sh install.sh 를 실행해 주세요."
  fi
  stop_if_blocked "$M"
  NEW="$M/.incoming"
  rm -rf "$NEW"
  mkdir -p "$NEW/lib"
  for f in $FILES; do
    rel="${f#memory-module/}"
    if ! fetch "$BASE/$f" "$NEW/$rel" || [ ! -s "$NEW/$rel" ]; then
      rm -rf "$NEW"
      fail "$f 를 받지 못했습니다. 인터넷 연결(또는 받아 둔 폴더)을 확인해 주세요. 기존 기억 모듈은 그대로입니다."
    fi
  done
  if ! grep -q "const VERSION" "$NEW/marinara-memory-runtime.cjs"; then
    rm -rf "$NEW"
    fail "받은 파일이 올바르지 않습니다. 잠시 뒤 다시 실행해 주세요. 기존 기억 모듈은 그대로입니다."
  fi
  if command -v node >/dev/null 2>&1; then
    for f in $FILES; do
      case "$f" in *.cjs) node --check "$NEW/${f#memory-module/}" >/dev/null 2>&1 || { rm -rf "$NEW"; fail "받은 파일($f)이 깨져 있습니다. 잠시 뒤 다시 실행해 주세요. 기존 기억 모듈은 그대로입니다."; } ;; esac
    done
  fi
  if [ -f "$M/marinara-memory-runtime.cjs" ]; then
    rm -rf "$M/.prev"
    mkdir -p "$M/.prev/lib"
    for f in $FILES; do rel="${f#memory-module/}"; [ -f "$M/$rel" ] && cp -p "$M/$rel" "$M/.prev/$rel"; done
  fi
  mkdir -p "$M/lib"
  for f in $FILES; do rel="${f#memory-module/}"; mv -f "$NEW/$rel" "$M/$rel"; done
  rm -rf "$NEW"
  VER="$(sed -n "s/^const VERSION = '\([^']*\)'.*/\1/p" "$M/marinara-memory-runtime.cjs" | head -n 1)"
  say "[1/3] 기억 모듈(라이트판) v${VER:-?} 파일을 넣었습니다: $M"
  [ -d "$M/.prev" ] && say "      (이전 버전은 $M/.prev 에 남겨 두었습니다)"
  return 0
}

restore_prev() { # restore_prev <marinara folder>
  M="$1/memory-module"
  [ -f "$M/.prev/marinara-memory-runtime.cjs" ] || fail "되돌릴 이전 버전이 없습니다 ($M/.prev)."
  stop_if_blocked "$M" rollback
  for f in $FILES; do rel="${f#memory-module/}"; [ -f "$M/.prev/$rel" ] && cp -p "$M/.prev/$rel" "$M/$rel"; done
  VER="$(sed -n "s/^const VERSION = '\([^']*\)'.*/\1/p" "$M/marinara-memory-runtime.cjs" | head -n 1)"
  say "[1/2] 이전 버전 v${VER:-?} 으로 되돌렸습니다."
}

docker_ok() { command -v docker >/dev/null 2>&1 && docker ps >/dev/null 2>&1; }

label() { docker inspect -f "{{index .Config.Labels \"$2\"}}" "$1" 2>/dev/null; }

container_env() { docker inspect -f '{{range .Config.Env}}{{println .}}{{end}}' "$1" 2>/dev/null | sed -n "s/^$2=//p" | head -n 1; }

# The Marinara server's own entry file: the one file the memory module hooks into. A container that is only named
# after Marinara (a proxy, a bot, a helper) does not have it.
SERVER_ENTRY="packages/server/dist/index.js"

# is_marinara <container>: the container runs the Marinara server — it already has the memory module, its command
# starts the server entry, or the entry is there in /app (where the module is mounted).
is_marinara() {
  case "$(container_env "$1" NODE_OPTIONS)" in *marinara-memory-runtime*) return 0 ;; esac
  case "$(docker inspect -f '{{.Path}} {{range .Args}}{{.}} {{end}}{{range .Config.Cmd}}{{.}} {{end}}{{range .Config.Entrypoint}}{{.}} {{end}}' "$1" 2>/dev/null)" in
    *"$SERVER_ENTRY"*) return 0 ;;
  esac
  docker exec "$1" sh -c "test -f /app/$SERVER_ENTRY" >/dev/null 2>&1
}

# find_container: prints the one running Marinara container. Exit 0 found; 1 none (no container to do with Marinara);
# 2 unsure (several, or one named after Marinara that is not the server) — the messages say what to do, and nothing is
# touched. MARINARA_CONTAINER=<name> picks it by hand and always wins.
find_container() {
  if [ -n "$MARINARA_CONTAINER" ]; then
    if ! docker inspect "$MARINARA_CONTAINER" >/dev/null 2>&1; then
      say "MARINARA_CONTAINER=$MARINARA_CONTAINER 컨테이너를 찾지 못했습니다. docker ps 로 이름을 확인해 주세요." >&2
      return 2
    fi
    is_marinara "$MARINARA_CONTAINER" || say "참고: $MARINARA_CONTAINER 안에서 마리나라 서버 파일을 확인하지 못했지만, 직접 지정하셨으니 이 컨테이너에 설치합니다." >&2
    printf '%s' "$MARINARA_CONTAINER"
    return 0
  fi
  # First the containers whose name, image or compose service/project mentions Marinara; if none of those runs the
  # server, every running container is checked (a Marinara started under a name of its own).
  NAMED="$(docker ps --format '{{.Names}}	{{.Image}}	{{.Label "com.docker.compose.service"}}	{{.Label "com.docker.compose.project"}}' 2>/dev/null | awk -F '	' 'tolower($0) ~ /marinara/ { print $1 }')"
  FOUND=""
  for c in $NAMED; do is_marinara "$c" && FOUND="$FOUND $c"; done
  if [ -z "$FOUND" ]; then
    for c in $(docker ps --format '{{.Names}}' 2>/dev/null); do
      case " $(printf '%s ' $NAMED)" in *" $c "*) continue ;; esac
      is_marinara "$c" && FOUND="$FOUND $c"
    done
  fi
  set -- $FOUND
  if [ $# -eq 1 ]; then printf '%s' "$1"; return 0; fi
  if [ $# -gt 1 ]; then
    say "마리나라 서버로 보이는 컨테이너가 여러 개라 어느 것인지 정하지 못했습니다: $*" >&2
    say "설치할 컨테이너 이름을 지정해서 다시 실행해 주세요. 예:" >&2
    say "  MARINARA_CONTAINER=$1 sh install.sh" >&2
    return 2
  fi
  if [ -n "$NAMED" ]; then
    say "이름에 marinara가 들어간 컨테이너는 있지만, 그 안에서 마리나라 서버를 찾지 못했습니다: $(printf '%s ' $NAMED)" >&2
    say "마리나라가 켜져 있는지 확인하고, 그래도 안 되면 마리나라 컨테이너 이름을 지정해서 다시 실행해 주세요. 예:" >&2
    say "  MARINARA_CONTAINER=<컨테이너 이름> sh install.sh" >&2
    return 2
  fi
  return 1
}

install_mm() { # install_mm <folder> <container>
  fetch "$BASE/memory-module/mm" "$1/memory-module/mm.download" || { rm -f "$1/memory-module/mm.download"; return 0; }
  mv -f "$1/memory-module/mm.download" "$1/memory-module/mm"
  sed -i.bak "s/marinara-engine-marinara-1/$2/" "$1/memory-module/mm" 2>/dev/null && rm -f "$1/memory-module/mm.bak"
  chmod +x "$1/memory-module/mm"
  # A server can run more than one Marinara (a test copy beside the real one). The mm already installed keeps
  # pointing at its own container while that container still exists; this one is installed as mm-<container>.
  TARGET=/usr/local/bin/mm
  if [ -f "$TARGET" ]; then
    OLD="$(sed -n 's/^C="\${MARINARA_CONTAINER:-\(.*\)}"$/\1/p' "$TARGET" | head -n 1)"
    if [ -n "$OLD" ] && [ "$OLD" != "$2" ] && docker inspect "$OLD" >/dev/null 2>&1; then
      TARGET="/usr/local/bin/mm-$2"
    fi
  fi
  if install -m 755 "$1/memory-module/mm" "$TARGET" 2>/dev/null; then
    if [ "$TARGET" = /usr/local/bin/mm ]; then say "      짧은 명령어 mm 도 설치했습니다 (예: mm status).";
    else say "      mm 은 원래대로 $OLD 컨테이너를 가리킵니다. 이 컨테이너는 $(basename "$TARGET") 로 부르세요 (예: $(basename "$TARGET") status)."; fi
  fi
}

# ---------------------------------------------------------------- 도커
# The compose files this container was started with (from its labels), plus the override; CUSTOM=1 when
# they are not just the default file, so the user has to name them when starting it later as well.
compose_args() { # compose_args <config files, comma separated> <override path>
  ARGS=""
  CUSTOM=0
  HAS_OVERRIDE=0
  OLDIFS="$IFS"; IFS=','
  for f in $1; do
    [ -n "$f" ] || continue
    ARGS="$ARGS -f $f"
    [ "$f" = "$2" ] && HAS_OVERRIDE=1
    case "$(basename "$f")" in docker-compose.yml|docker-compose.yaml|compose.yml|compose.yaml|docker-compose.override.yml|docker-compose.override.yaml|compose.override.yml|compose.override.yaml) ;; *) CUSTOM=1 ;; esac
  done
  IFS="$OLDIFS"
  if [ -n "$ARGS" ] && [ "$HAS_OVERRIDE" = 0 ]; then ARGS="$ARGS -f $2"; fi
}

# compose reads one override file by itself: the first of these names that is there. A second one is never read, so the
# one already there has to be used.
find_override() { # find_override <compose folder>  -> the file there already, or the name to make
  for _n in compose.override.yml compose.override.yaml docker-compose.override.yml docker-compose.override.yaml; do
    if [ -f "$1/$_n" ]; then printf '%s' "$1/$_n"; return 0; fi
  done
  printf '%s' "$1/docker-compose.override.yml"
}

# A module written in a second override file is there now but gone the next time compose starts Marinara by itself.
warn_unread() { # warn_unread <compose folder>
  _read="$(find_override "$1")"
  if [ ! -f "$_read" ] || grep -q 'marinara-memory-runtime' "$_read"; then return 0; fi
  for _n in compose.override.yaml docker-compose.override.yml docker-compose.override.yaml; do
    if [ "$1/$_n" != "$_read" ] && grep -qs 'marinara-memory-runtime' "$1/$_n"; then
      say ""
      say "참고: 기억 모듈은 $_n 에 적혀 있는데, docker compose는 $(basename "$_read") 만 읽습니다. 다음에 다시 켤 때 기억 모듈이 빠질 수 있으니"
      say "      $_n 의 volumes · environment 내용을 $(basename "$_read") 로 옮겨 주세요. (폴더: $1)"
      return 0
    fi
  done
  return 0
}

rollback_docker() {
  C="$1"
  DIR="$(label "$C" com.docker.compose.project.working_dir)"
  [ -n "$DIR" ] && [ -d "$DIR" ] || fail "컨테이너 $C 의 compose 폴더를 찾지 못했습니다."
  restore_prev "$DIR"
  docker restart "$C" >/dev/null
  say "[2/2] 마리나라를 다시 켰습니다. 20초쯤 뒤에 접속해 주세요."
}

install_docker() {
  C="$1"
  DIR="$(label "$C" com.docker.compose.project.working_dir)"
  SERVICE="$(label "$C" com.docker.compose.service)"
  CONFIGS="$(label "$C" com.docker.compose.project.config_files)"
  [ -n "$DIR" ] && [ -d "$DIR" ] || fail "컨테이너 $C 는 docker compose로 켜지지 않았거나 compose 폴더를 찾지 못했습니다. 아무것도 바꾸지 않았습니다.
  컨테이너를 다시 만들 때 아래 두 가지를 직접 넣어 주세요.
    볼륨:       (이 저장소의 memory-module 폴더):/app/memory-module:ro
    환경 변수:  NODE_OPTIONS=--require=$RUNTIME_IN_DOCKER"
  say "마리나라 컨테이너를 찾았습니다: $C (compose 폴더: $DIR)"
  download_module "$DIR"
  install_mm "$DIR" "$C"

  OPTS="$(container_env "$C" NODE_OPTIONS)"
  case "$OPTS" in
    *marinara-memory-runtime*)
      say "[2/3] 이미 기억 모듈이 연결되어 있습니다."
      docker restart "$C" >/dev/null
      say "[3/3] 마리나라를 다시 켰습니다. 20초쯤 뒤에 접속해 주세요."
      warn_unread "$DIR"
      return ;;
  esac

  OVERRIDE="$(find_override "$DIR")"
  compose_args "$CONFIGS" "$OVERRIDE"
  if [ -f "$OVERRIDE" ] && grep -q 'marinara-memory-runtime' "$OVERRIDE"; then
    # Written there by an earlier install, but this container was started without it.
    say "[2/3] $OVERRIDE 에 기억 모듈이 이미 적혀 있습니다."
  elif [ -f "$OVERRIDE" ]; then
    say ""
    say "[2/3] $OVERRIDE 파일이 이미 있어서 건드리지 않았습니다. 그 파일의 $SERVICE 서비스에 아래 두 가지를 직접 넣어 주세요:"
    say "      volumes:      - ./memory-module:/app/memory-module:ro"
    say "      environment:  NODE_OPTIONS: \"${OPTS:+$OPTS }--require=$RUNTIME_IN_DOCKER\""
    say "      그다음 아래 명령으로 다시 켜 주세요:"
    if [ -n "$ARGS" ]; then say "      cd \"$DIR\" && docker compose$ARGS up -d"; else say "      cd \"$DIR\" && docker compose up -d"; fi
    exit 0
  else
    # Whatever NODE_OPTIONS the container already had stays; the memory module is added at the end.
    cat > "$OVERRIDE" <<EOF
# 기억 서재 (기억 모듈) — install.sh가 만든 파일. 지우면 기억 모듈이 꺼집니다.
services:
  $SERVICE:
    volumes:
      - ./memory-module:/app/memory-module:ro
    environment:
      NODE_OPTIONS: "${OPTS:+$OPTS }--require=$RUNTIME_IN_DOCKER"
EOF
    say "[2/3] $OVERRIDE 를 만들었습니다."
  fi

  # Started with -f files: the override is added to the same list so this start uses it.
  (cd "$DIR" && docker compose $ARGS up -d) || fail "docker compose up -d 에 실패했습니다. 위 오류를 확인해 주세요."
  say "[3/3] 마리나라를 다시 켰습니다. 20초쯤 뒤에 접속해 주세요."
  if [ "$CUSTOM" = 1 ]; then
    say ""
    say "참고: compose를 -f 로 직접 켜고 계셨습니다. 앞으로 켤 때도 마지막에 -f $(basename "$OVERRIDE") 을 넣어 주세요."
  fi
}

# ---------------------------------------------------------------- 그냥 실행 / Termux
find_folder() {
  for d in "$MARINARA_DIR" "$(pwd)" "$HOME/Marinara-Engine" "$HOME/marinara-engine" /root/Marinara-Engine "$HOME/Marinara"; do
    [ -n "$d" ] && [ -d "$d/packages/server" ] && { printf '%s' "$d"; return; }
  done
}

install_local() {
  DIR="$(find_folder)"
  [ -n "$DIR" ] || fail "마리나라 폴더를 찾지 못했습니다. 마리나라 폴더 안에서 실행하시거나, MARINARA_DIR=/마리나라/폴더 를 앞에 붙여 실행해 주세요."
  say "마리나라 폴더를 찾았습니다: $DIR"
  download_module "$DIR"
  START="$DIR/start-memory.sh"
  cat > "$START" <<'EOF'
#!/usr/bin/env bash
# 기억 서재 (기억 모듈)을 켠 채로 마리나라를 실행합니다. 평소 start.sh 대신 이 파일로 실행해 주세요.
cd "$(dirname "$0")"
export NODE_OPTIONS="--require=\"$(pwd)/memory-module/marinara-memory-runtime.cjs\" ${NODE_OPTIONS:-}"
if [ -n "$TERMUX_VERSION" ] && [ -f start-termux.sh ]; then exec bash start-termux.sh "$@"; fi
exec bash start.sh "$@"
EOF
  chmod +x "$START"
  say "[2/3] 실행 파일을 만들었습니다: $START"
  say "[3/3] 이제부터 마리나라를 이렇게 켜 주세요:  bash $START"
  say "      (이미 켜져 있다면 끄고 위 명령으로 다시 켜 주세요. start.sh로 켜면 기억 모듈 없이 켜집니다.)"
}

rollback_local() {
  DIR="$(find_folder)"
  [ -n "$DIR" ] || fail "마리나라 폴더를 찾지 못했습니다. 마리나라 폴더 안에서 실행해 주세요."
  restore_prev "$DIR"
  say "[2/2] 마리나라를 끄고 bash start-memory.sh 로 다시 켜 주세요."
}

# Tests: load the functions only.
if [ "${MEMORY_MODULE_FUNCTIONS_ONLY:-}" = 1 ]; then return 0 2>/dev/null || exit 0; fi

case "$ACTION" in
  install|update) ;;
  rollback)
    say ""
    say "== 기억 서재 이전 버전으로 되돌리기 =="
    if [ "$MEMORY_MODULE_MODE" != local ] && docker_ok; then
      RC=0; C="$(find_container)" || RC=$?
      [ "$RC" = 2 ] && fail "어느 컨테이너인지 확실하지 않아 아무것도 바꾸지 않았습니다."
      if [ -n "$C" ]; then rollback_docker "$C"; exit 0; fi
    fi
    rollback_local
    exit 0 ;;
  *) fail "알 수 없는 명령입니다: $ACTION (rollback 만 쓸 수 있습니다)" ;;
esac

say ""
say "== 기억 서재 · 라이트판 설치·업데이트 =="
resolve_base
if [ "$MEMORY_MODULE_MODE" != local ] && docker_ok; then
  RC=0; C="$(find_container)" || RC=$?
  [ "$RC" = 2 ] && fail "어느 컨테이너인지 확실하지 않아 아무것도 바꾸지 않았습니다."
  if [ -n "$C" ]; then install_docker "$C"; say ""; say "마지막으로 마리나라 확장 관리에서 기억 서재 확장도 이 저장소의 것(deliverable/)으로 새로 가져와 주세요."; exit 0; fi
  say "도커는 있지만 켜져 있는 마리나라 컨테이너를 찾지 못했습니다. 마리나라를 먼저 켜고 다시 실행해 주세요."
  say "(도커 없이 실행 중이라면 무시하고 이어서 진행합니다.)"
fi
install_local
say ""
say "마지막으로 마리나라 확장 관리에서 기억 서재 확장도 이 저장소의 것(deliverable/)으로 새로 가져와 주세요."
