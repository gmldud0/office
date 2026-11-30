#!/usr/bin/env python3
"""인스타그램 자동 게시: 대기열(instagram/queue)에서 가장 오래된 게시물 하나를 올리고 posted/로 옮긴다.

  python3 instagram/publish.py publish   # 하나 올리기 (GitHub Actions가 하루 2번 실행)
  python3 instagram/publish.py refresh   # (인스타 로그인 토큰일 때만) 기간 연장 60일
  python3 instagram/publish.py check     # 토큰이 살아 있는지, 어느 계정인지 확인
  python3 instagram/publish.py delete ID # 이미 올라간 게시물 지우기

환경 변수
  IG_ACCESS_TOKEN  접근 토큰 (GitHub Secrets에 저장)
  IG_USER_ID       인스타 계정 ID. 통합 로그인(시스템 사용자 토큰)일 때 필요 (GitHub Variables에 저장)
  IMAGE_BASE_URL   대기열 이미지가 공개되는 주소의 앞부분. 예: https://raw.githubusercontent.com/<계정>/<저장소>/<커밋>
  DRY_RUN=1        실제로 올리지 않고 할 일만 출력
  GRAPH_BASE       API 주소 (기본: IG_USER_ID가 있으면 https://graph.facebook.com/v23.0,
                   없으면 https://graph.instagram.com/v23.0)
"""
import calendar
import json
import os
import shutil
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
QUEUE = ROOT / "queue"
POSTED = ROOT / "posted"
IG_USER_ID = os.environ.get("IG_USER_ID", "").strip()
_default_graph = "https://graph.facebook.com/v23.0" if IG_USER_ID else "https://graph.instagram.com/v23.0"
GRAPH = (os.environ.get("GRAPH_BASE", "").strip() or _default_graph).rstrip("/")
DRY = os.environ.get("DRY_RUN") == "1"


def token() -> str:
    t = os.environ.get("IG_ACCESS_TOKEN", "").strip()
    if not t:
        sys.exit("IG_ACCESS_TOKEN이 없어요. GitHub 저장소 Settings → Secrets에 넣어 주세요.")
    return t


def call(method: str, url: str, params: dict) -> dict:
    data = urllib.parse.urlencode(params).encode()
    if method in ("GET", "DELETE"):
        url = f"{url}?{data.decode()}"
        data = None
    req = urllib.request.Request(url, data=data, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")
        # 토큰이 로그에 찍히지 않도록 오류 본문만 보여 준다
        sys.exit(f"인스타그램 API 오류 ({e.code}): {body}")


def account(tok: str) -> tuple[str, str]:
    """(인스타 계정 ID, 아이디)를 돌려준다."""
    if IG_USER_ID:
        r = call("GET", f"{GRAPH}/{IG_USER_ID}", {"fields": "username", "access_token": tok})
        return IG_USER_ID, r.get("username", "?")
    me = call("GET", f"{GRAPH}/me", {"fields": "user_id,username", "access_token": tok})
    return me.get("user_id") or me.get("id"), me.get("username", "?")


def now_kst() -> time.struct_time:
    """한국 시간. 시험할 때는 NOW_KST=2026-11-25T09:00 처럼 덮어쓸 수 있다."""
    fixed = os.environ.get("NOW_KST", "").strip()
    if fixed:
        return time.strptime(fixed, "%Y-%m-%dT%H:%M")
    return time.gmtime(time.time() + 9 * 3600)


def next_post() -> Path | None:
    """오늘 날짜의 이번 시간대 게시물만 고른다.
    오전(15시 전) 실행은 YYYY-MM-DD-1-…, 오후 실행은 YYYY-MM-DD-2-…
    없으면 아무것도 올리지 않는다 (다른 게시물이 앞당겨지지 않게).
    FORCE_NEXT=1 이면 날짜와 상관없이 가장 앞의 게시물을 고른다 (손으로 실행할 때)."""
    posts = sorted(p for p in QUEUE.iterdir() if p.is_dir() and (p / "post.json").exists()) if QUEUE.exists() else []
    if os.environ.get("FORCE_NEXT") == "1":
        return posts[0] if posts else None
    t = now_kst()
    if t.tm_hour not in (11, 12, 18, 19):  # 늦게 도착한 예약 실행이 새벽에 올리지 않게
        print(f"지금은 게시 시간대(11~12시, 18~19시)가 아니라 건너뜁니다 (한국 {t.tm_hour}시).")
        return None
    slot = "1" if t.tm_hour < 15 else "2"
    prefix = f"{time.strftime('%Y-%m-%d', t)}-{slot}-"
    matches = [p for p in posts if p.name.startswith(prefix)]
    if not matches:
        print(f"{prefix}… 게시물이 대기열에 없어요. 이번 시간은 건너뜁니다.")
    return matches[0] if matches else None


def wait_ready(container_id: str, tok: str, tries: int = 18) -> None:
    # API 호출 수를 줄이려고 처음 한 번 기다린 뒤 10초 간격으로만 확인한다 (호출 한도·차단 예방)
    time.sleep(3)
    for _ in range(tries):
        st = call("GET", f"{GRAPH}/{container_id}", {"fields": "status_code", "access_token": tok}).get("status_code")
        if st == "FINISHED":
            return
        if st in ("ERROR", "EXPIRED"):
            sys.exit(f"이미지 처리 실패 ({container_id}: {st}). 이미지 주소가 공개돼 있는지 확인해 주세요.")
        time.sleep(10)
    sys.exit(f"이미지 처리가 너무 오래 걸려요 ({container_id}).")


def already_up(uid: str, tok: str, caption: str, within_min: int | None = None) -> dict | None:
    """최근 게시물 중 캡션 첫 줄이 같은 것이 있으면 돌려준다 (중복 게시 방지).
    인스타가 '차단' 오류를 돌려주면서도 실제로는 게시물을 올리는 경우가 있어서 꼭 확인한다."""
    first = caption.strip().splitlines()[0].strip()
    try:
        md = call("GET", f"{GRAPH}/{uid}/media", {"fields": "id,timestamp,permalink,caption", "limit": "15", "access_token": tok})
    except SystemExit:
        return None
    for m in md.get("data", []):
        if (m.get("caption") or "").strip().splitlines()[:1] != [first]:
            continue
        if within_min is not None:
            t = calendar.timegm(time.strptime(m["timestamp"][:19], "%Y-%m-%dT%H:%M:%S"))
            if time.time() - t > within_min * 60:
                continue
        return m
    return None


def publish() -> None:
    post_dir = next_post()
    if not post_dir:
        print("이번 시간에 올릴 게시물이 없습니다.")
        return
    post = json.loads((post_dir / "post.json").read_text(encoding="utf-8"))
    base = os.environ.get("IMAGE_BASE_URL", "").rstrip("/")
    if not base:
        sys.exit("IMAGE_BASE_URL이 없어요.")
    rel = post_dir.relative_to(ROOT.parent).as_posix()
    urls = [f"{base}/{urllib.parse.quote(rel)}/{img}" for img in post["images"]]
    caption = post["caption"]
    print(f"게시물: {post_dir.name} ({len(urls)}장)")

    if DRY:
        for u in urls:
            print("  이미지:", u)
        print("  캡션 첫 줄:", caption.splitlines()[0])
        if (post_dir / "reel.mp4").exists():
            print("  릴스:", f"{os.environ.get('REEL_BASE_URL', '').rstrip('/')}/{urllib.parse.quote(rel)}/reel.mp4")
        print("DRY_RUN: 실제로 올리지 않았어요.")
        return

    tok = token()
    uid, username = account(tok)
    print(f"계정: @{username}")

    dup = already_up(uid, tok, caption)
    if dup:
        print(f"이미 올라가 있는 게시물이에요 ({dup['permalink']}). 다시 올리지 않고 기록만 옮깁니다.")
        post["published"] = {"media_id": dup["id"], "at": dup["timestamp"], "note": "already_up"}
        finish(post_dir, post)
        return

    if len(urls) == 1:
        cid = call("POST", f"{GRAPH}/{uid}/media", {"image_url": urls[0], "caption": caption, "access_token": tok})["id"]
    else:
        # 카드를 먼저 모두 등록하고(호출 10번), 한 장씩 천천히 준비됐는지 확인한다
        children = []
        for u in urls:
            children.append(call("POST", f"{GRAPH}/{uid}/media", {"image_url": u, "is_carousel_item": "true", "access_token": tok})["id"])
            time.sleep(2)
        for c in children:
            wait_ready(c, tok)
        cid = call("POST", f"{GRAPH}/{uid}/media", {
            "media_type": "CAROUSEL", "children": ",".join(children), "caption": caption, "access_token": tok,
        })["id"]
    wait_ready(cid, tok)
    try:
        media_id = call("POST", f"{GRAPH}/{uid}/media_publish", {"creation_id": cid, "access_token": tok})["id"]
    except SystemExit as e:
        # '행동이 차단되었습니다'(2207051) 오류가 나도 실제로는 올라간 적이 있다 → 확인하고 판단
        time.sleep(20)
        m = already_up(uid, tok, caption, within_min=20)
        if not m:
            raise
        print(f"⚠️ 인스타가 오류를 돌려줬지만 실제로는 올라갔어요: {m['permalink']}\n   (오류 내용: {str(e)[:200]})")
        media_id = m["id"]
    print(f"✓ 게시 완료 (media id {media_id})")
    post["published"] = {"media_id": media_id, "at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}

    # 같은 카드로 만든 릴스(reel.mp4)가 있으면 릴스 탭에도 올린다 (격자에는 안 나오게 share_to_feed=false).
    # 영상은 GitHub Pages 주소(REEL_BASE_URL)에서 가져간다. 실패해도 카드 게시물은 그대로 둔다.
    reel_base = os.environ.get("REEL_BASE_URL", "").rstrip("/")
    if (post_dir / "reel.mp4").exists() and reel_base:
        try:
            video = f"{reel_base}/{urllib.parse.quote(rel)}/reel.mp4"
            print("릴스 올리는 중:", video)
            rid = call("POST", f"{GRAPH}/{uid}/media", {
                "media_type": "REELS", "video_url": video, "caption": caption,
                "share_to_feed": "false", "access_token": tok,
            })["id"]
            wait_ready(rid, tok, tries=60)
            reel_id = call("POST", f"{GRAPH}/{uid}/media_publish", {"creation_id": rid, "access_token": tok})["id"]
            print(f"✓ 릴스 게시 완료 (media id {reel_id})")
            post["published"]["reel_id"] = reel_id
        except (SystemExit, Exception) as e:  # noqa: BLE001
            print(f"⚠️ 릴스는 실패했어요 (카드 게시물은 올라갔어요): {e}")
            post["published"]["reel_error"] = str(e)[:300]

    finish(post_dir, post)


def finish(post_dir: Path, post: dict) -> None:
    POSTED.mkdir(exist_ok=True)
    (post_dir / "post.json").write_text(json.dumps(post, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    dest = POSTED / post_dir.name
    if dest.exists():  # 같은 게시물을 다시 올린 경우 덮어쓰지 않게 이름에 시각을 붙인다
        dest = POSTED / f"{post_dir.name}-{time.strftime('%Y%m%d%H%M%S', time.gmtime())}"
    shutil.move(str(post_dir), str(dest))


def refresh() -> None:
    # 토큰 연장은 버전 없는 주소를 쓴다 (예: https://graph.instagram.com/refresh_access_token)
    head, _, last = GRAPH.rpartition("/")
    root = head if last.startswith("v") and last[1:2].isdigit() else GRAPH
    r = call("GET", f"{root}/refresh_access_token", {"grant_type": "ig_refresh_token", "access_token": token()})
    days = int(r.get("expires_in", 0)) // 86400
    print(f"✓ 토큰 기간 연장: 앞으로 약 {days}일")
    out = os.environ.get("GITHUB_OUTPUT")
    new = r.get("access_token", "")
    if out and new:
        # 새 토큰은 로그에 숨기고 다음 단계로만 넘긴다
        print(f"::add-mask::{new}")
        with open(out, "a") as f:
            f.write(f"token={new}\n")


def check() -> None:
    uid, username = account(token())
    print(f"✓ 토큰 정상: @{username} (id {uid})")
    n = len([p for p in QUEUE.iterdir() if p.is_dir()]) if QUEUE.exists() else 0
    print(f"대기열: {n}개")
    # 게시하지 않고 상태만 보는 진단 (읽기 전용 호출)
    tok = token()
    try:
        lim = call("GET", f"{GRAPH}/{uid}/content_publishing_limit", {"fields": "config,quota_usage", "access_token": tok})
        print("게시 한도:", json.dumps(lim, ensure_ascii=False))
    except SystemExit as e:
        print("게시 한도 확인 실패:", e)
    try:
        me = call("GET", f"{GRAPH}/{uid}", {"fields": "username,media_count,followers_count", "access_token": tok})
        print("계정 정보:", json.dumps(me, ensure_ascii=False))
    except SystemExit as e:
        print("계정 정보 확인 실패:", e)
    try:
        md = call("GET", f"{GRAPH}/{uid}/media", {"fields": "id,timestamp,media_type,permalink,caption", "limit": "6", "access_token": tok})
        for m in md.get("data", []):
            print("최근 게시물:", m.get("timestamp"), m.get("media_type"), m.get("permalink"), (m.get("caption") or "").split("\n")[0][:40])
    except SystemExit as e:
        print("최근 게시물 확인 실패:", e)


def delete() -> None:
    if len(sys.argv) < 3 or not sys.argv[2].isdigit():
        sys.exit("사용법: publish.py delete <media_id>")
    media_id = sys.argv[2]
    r = call("DELETE", f"{GRAPH}/{media_id}", {"access_token": token()})
    if r.get("success") is False:
        sys.exit(f"삭제 실패: {r}")
    print(f"✓ 삭제 완료 (media id {media_id})")
    # posted 기록에 삭제 표시
    for pj in POSTED.glob("*/post.json"):
        post = json.loads(pj.read_text(encoding="utf-8"))
        if post.get("published", {}).get("media_id") == media_id:
            post["deleted_at"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
            pj.write_text(json.dumps(post, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "publish"
    {"publish": publish, "refresh": refresh, "check": check, "delete": delete}.get(cmd, lambda: sys.exit(f"모르는 명령: {cmd}"))()
