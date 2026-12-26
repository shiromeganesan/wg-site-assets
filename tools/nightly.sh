#!/bin/bash
# nightly.yml から使う。start＝今日まだ動いていなければ bake を起動／run <名前>＝起動して終わるまで待つ／wait <名前>＝起動済みのものを待つ
# 検査の合否は各ワークフローが記録する（不合格のメールも各ワークフローから届く）。ここでは不合格でも次へ進む。
set -uo pipefail
R="repos/$GH_REPO/actions/workflows"
day=$(TZ=Asia/Tokyo date +%Y-%m-%dT00:00:00+09:00); since=$(date -u -d "$day" +%Y-%m-%dT%H:%M:%SZ)
# 今日（日本時間0時から）、この仕組みが起動した run。人が手で起動したものは数えない
ids(){ gh api "$R/$1.yml/runs?event=workflow_dispatch&created=%3E%3D$since&per_page=50" -q '.workflow_runs[]|select(.triggering_actor.login=="github-actions[bot]")|.id'; }
kick(){ gh workflow run "$1.yml" --ref main >&2; }
wait_(){
  local id= st=
  for i in $(seq 20); do id=$(ids "$1" | sort -n | tail -1); [ -n "$id" ] && [ "$id" != "${2:-}" ] && break; id=; sleep 15; done
  [ -z "$id" ] && { echo "::error::$1 の起動を確認できない"; exit 1; }
  echo "$1 https://github.com/$GH_REPO/actions/runs/$id"
  for i in $(seq 165); do
    st=$(gh api "repos/$GH_REPO/actions/runs/$id" -q '.status+" "+(.conclusion//"")') || st=
    case "$st" in completed*) echo "- $1：${st#completed } https://github.com/$GH_REPO/actions/runs/$id" >> "${GITHUB_STEP_SUMMARY:-/dev/stdout}"; sleep 90; return 0;; esac   # 90秒は GitHub Pages の反映待ち
    sleep 120
  done
  echo "::warning::$1 が5時間半で終わらないため次へ進む"
}
case "$1" in
  start)
    n=$(ids bake) || { echo "起動の記録を読めない" >&2; exit 1; }
    if [ "$2" = schedule ] && [ -n "$n" ]; then echo go=0; exit 0; fi
    [ -n "${DRY:-}" ] && { echo go=1; exit 0; }
    kick bake || exit 1; sleep 20; echo go=1;;
  run) old=$(ids "$2" | sort -n | tail -1); kick "$2" || exit 1; sleep 10; wait_ "$2" "$old";;
  wait) wait_ "$2";;
esac
