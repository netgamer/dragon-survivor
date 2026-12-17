#!/usr/bin/env python3
"""드래곤 서바이버 웹(index.html)에 설치 배너(시안 A/B v2 통합) 스니펫을 넣거나 v1.2.0으로 교체한다.

    python3 install_banner.py --html /path/to/index.html            # 삽입 또는 v1.2.0 교체(백업 생성)
    python3 install_banner.py --html /path/to/index.html --dry-run    # 미리보기만
    python3 install_banner.py --html /path/to/index.html --check      # 적용 상태·버전 점검
    python3 install_banner.py --html /path/to/index.html --remove     # 배너 블록 제거(백업 생성)

동작 (v1.2.0)
  1. 스니펫의 DS-BANNER:START / END 사이 블록을 읽는다(시안 A 상단/하단 바 + 시안 B 숫자 훅 카드).
  2. 대상 HTML에 같은 마커가 있으면 **있던 자리에서** 새 블록으로 교체한다.
     - 이미 v1.2.0 블록이 있으면 파일을 쓰지 않는다(두 번 실행해도 결과가 같다 = idempotent).
     - 블록이 2개 이상이면 멈추고 위치를 알려 준다(중복은 자동으로 지우지 않는다).
     없으면 </body> 바로 앞에 삽입한다.
  3. 쓰기 전에 index.html.bak-YYYYmmdd-HHMMSS 로 백업한다(같은 내용이면 백업·쓰기 모두 생략).
  4. 대상 파일의 인코딩(BOM 포함)과 줄바꿈(CRLF/LF)을 그대로 유지한다.
  5. 적용 뒤 GA4 태그(G-D2D4ZETDX8)와 호스트 게이트가 없으면 경고한다.

의존성 없음(Python 3.8+). Windows는 `python install_banner.py`, macOS/Linux는 `python3`.
"""
from __future__ import annotations

import argparse
import datetime as _dt
import re
import sys
from pathlib import Path

__version__ = "1.2.0"

START = "<!-- DS-BANNER:START -->"
END = "<!-- DS-BANNER:END -->"
GA4_ID = "G-D2D4ZETDX8"
STORE_HOST = "play.google.com/store/apps/details?id=com.netgamer.dragonsurvivor"
REFERRER = "utm_source%3Dweb_landing%26utm_medium%3Dbanner%26utm_campaign%3Ddragon_survivor"
BANNER_Z_INDEX = "50"
BLOCK_RE = re.compile(re.escape(START) + r".*?" + re.escape(END), re.S)


# ── 파일 읽기/쓰기: BOM·줄바꿈 보존 ───────────────────────────────────────────
def read_text(path: Path) -> tuple[str, bytes]:
    raw = path.read_bytes()
    encoding = "utf-8"
    if raw.startswith(b"\xef\xbb\xbf"):
        encoding = "utf-8-sig"
    try:
        return raw.decode(encoding), encoding
    except UnicodeDecodeError:
        pass
    for enc in ("cp949", "euc-kr"):
        try:
            return raw.decode(enc), enc
        except UnicodeDecodeError:
            continue
    raise SystemExit(f"[banner] 인코딩을 읽지 못했습니다: {path} (UTF-8로 저장한 뒤 다시 실행하세요)")


def write_text(path: Path, text: str, encoding: str) -> None:
    path.write_bytes(text.encode(encoding))


def detect_eol(text: str) -> str:
    crlf = text.count("\r\n")
    lf = text.count("\n") - crlf
    return "\r\n" if crlf > lf else "\n"


def extract_block(snippet: str) -> str:
    i = snippet.find(START)
    j = snippet.find(END)
    if i < 0 or j < 0 or j < i:
        raise SystemExit(f"[banner] 스니펫에 {START} / {END} 마커가 없습니다: 확인 필요")
    return snippet[i:j + len(END)]


def normalize(block: str, eol: str) -> str:
    return block.replace("\r\n", "\n").replace("\n", eol)


def block_version(block: str) -> str:
    m = re.search(r'BANNER_VERSION\s*=\s*"([^"]+)"', block)
    if m:
        return m.group(1)
    m = re.search(r"ds-banner v([0-9][\w.\-]*)", block, re.I)
    return ("v" + m.group(1)) if m else "알 수 없음(v1.0 이하)"


def installed_blocks(html: str) -> list[tuple[int, int]]:
    return [(m.start(), m.end()) for m in BLOCK_RE.finditer(html)]


def insert_into(html: str, block: str, eol: str = "\n") -> tuple[str, str]:
    hits = installed_blocks(html)
    if len(hits) > 1:
        lines = [html.count("\n", 0, s) + 1 for s, _ in hits]
        raise SystemExit(
            "[banner] 대상 파일에 배너 블록이 "
            f"{len(hits)}개 있습니다(줄 {', '.join(map(str, lines))}). "
            "하나만 남기고 지운 뒤 다시 실행하세요."
        )
    if hits:
        s, e = hits[0]
        if html[s:e] == block:
            return html, "변경 없음(이미 이 버전)"
        return html[:s] + block + html[e:], "교체(있던 자리)"
    m = list(re.finditer(r"</body\s*>", html, re.I))
    if m:
        idx = m[-1].start()
        head, tail = html[:idx], html[idx:]
        sep = "" if head.endswith(("\n", "\r")) else eol
        return head + sep + block + eol + tail, "삽입(</body> 앞)"
    return html.rstrip() + eol + block + eol, "삽입(문서 끝)"


def remove_from(html: str) -> tuple[str, int]:
    hits = installed_blocks(html)
    if not hits:
        return html, 0
    s, e = hits[0]
    before, after = html[:s], html[e:]
    # 블록 앞뒤에 남은 빈 줄 하나를 정리한다(원래 파일 모양에 가깝게).
    before = re.sub(r"[ \t]*\r?\n$", "", before)
    after = re.sub(r"^[ \t]*\r?\n", "\n", after)
    if before and after and not after.startswith(("\n", "\r")):
        after = "\n" + after
    return before + after, len(hits)


# ── 점검 ─────────────────────────────────────────────────────────────────────
def audit(html: str) -> list[tuple[str, str]]:
    """(상태, 메시지) 목록. 상태는 OK/WARN/FAIL."""
    out: list[tuple[str, str]] = []
    hits = installed_blocks(html)
    out.append(("OK" if len(hits) == 1 else ("WARN" if not hits else "FAIL"),
                f"DS-BANNER 블록 {len(hits)}개 (1개여야 함)"))
    n_banner = html.count('id="ds-banner"')
    out.append(("OK" if n_banner == 1 else "FAIL", f'id="ds-banner" {n_banner}개 (1개여야 함)'))
    v12 = False
    if hits:
        s, e = hits[0]
        ver = block_version(html[s:e])
        v12 = ver.startswith("v1.2")
        out.append(("OK", f"설치 버전: {ver}"))
    n_card = html.count('id="ds-banner-card"')
    if n_card == 1:
        out.append(("OK", 'id="ds-banner-card" 1개 (시안 B 숫자 훅 카드)'))
    elif n_card == 0:
        out.append(("FAIL" if v12 else "WARN",
                    'id="ds-banner-card" 0개' + (" (v1.2.0 설치본에 카드 누락)" if v12 else " — v1.2.0 이전 설치본(실행하면 함께 교체됨)")))
    else:
        out.append(("FAIL", f'id="ds-banner-card" {n_card}개 (1개여야 함)'))
    if v12:
        ab_ok = ('data-variant="' in html) and ("data-card-delay-seconds=" in html)
        out.append(("OK" if ab_ok else "FAIL",
                    "A/B 시안 속성(data-variant·data-card-delay-seconds)" + ("" if ab_ok else " — 없음")))
    out.append(("OK" if GA4_ID in html else "WARN",
                f"GA4 {GA4_ID} 태그" + ("" if GA4_ID in html else " — 없음(이벤트는 dataLayer에만 쌓임)")))
    out.append(("OK" if STORE_HOST in html else "FAIL", "Google Play 링크(com.netgamer.dragonsurvivor)"))
    out.append(("OK" if REFERRER in html else "FAIL", "표준 referrer(utm_source=web_landing)"))
    out.append(("OK" if "banner_impression" in html else "FAIL", "계측 코드(banner_impression)"))
    host_gate = ('data-hosts="' in html) or ("hostAllowed" in html) or \
                ("location.hostname" in html and "github.io" in html)
    out.append(("OK" if host_gate else "WARN",
                "호스트 게이트(배포 호스트에서만 노출)" + ("" if host_gate else " — 없음(앱·토스 번들에서도 배너가 뜬다)")))
    z = re.search(r"#ds-banner\s*\{[^}]*?z-index:\s*(\d+)", html, re.S)
    out.append(("OK" if z and z.group(1) == BANNER_Z_INDEX else "WARN",
                f"배너 z-index {z.group(1) if z else '?'} (기대 {BANNER_Z_INDEX} — 전투 60·모달 80 아래)"))
    opens = len(re.findall(r"<div\b", html, re.I))
    closes = len(re.findall(r"</div\s*>", html, re.I))
    out.append(("OK" if opens == closes else "WARN", f"<div> 균형 {opens}/{closes}"))
    return out


def print_rows(rows: list[tuple[str, str]]) -> None:
    for state, msg in rows:
        print(f"  {state:4} {msg}")


def main() -> int:
    ap = argparse.ArgumentParser(description="드래곤 서바이버 설치 배너(시안 A/B v2) 삽입·교체기 (v1.2.0)")
    ap.add_argument("--html", required=True, help="배너를 넣을 index.html 경로")
    ap.add_argument("--snippet", default=str(Path(__file__).with_name("snippet.html")), help="스니펫 파일 경로")
    ap.add_argument("--dry-run", action="store_true", help="파일을 쓰지 않고 결과만 확인")
    ap.add_argument("--check", action="store_true", help="이미 적용된 파일을 점검만 한다")
    ap.add_argument("--remove", action="store_true", help="배너 블록을 제거한다(되돌리기)")
    ap.add_argument("--no-backup", action="store_true", help="백업 파일을 만들지 않는다(권장하지 않음)")
    ap.add_argument("--version", action="version", version=f"install_banner.py {__version__}")
    args = ap.parse_args()

    target = Path(args.html)
    if not target.is_file():
        raise SystemExit(f"[banner] 파일이 없습니다: {target}")

    html, encoding = read_text(target)

    if args.check:
        print(f"[banner] 점검: {target} (install_banner.py {__version__})")
        rows = audit(html)
        print_rows(rows)
        return 0 if all(s != "FAIL" for s, _ in rows) else 2

    eol = detect_eol(html)
    if args.remove:
        new_html, n = remove_from(html)
        if n == 0:
            print("[banner] 배너 블록이 없습니다 — 지울 것이 없음")
            return 0
        print(f"[banner] 배너 블록 {n}개 제거: {target}")
        if args.dry_run:
            print("[banner] --dry-run: 파일을 쓰지 않았습니다.")
            return 0
        backup = write_backup(target, args.no_backup)
        write_text(target, new_html, encoding)
        print(f"[banner] 제거 완료 · 백업: {backup or '(없음)'}")
        return 0

    block = normalize(extract_block(read_text(Path(args.snippet))[0]), eol)
    new_html, action = insert_into(html, block, eol)

    print(f"[banner] {action}: {target}")
    rows = audit(new_html)
    print_rows(rows)
    if any(s == "FAIL" for s, _ in rows):
        raise SystemExit("[banner] 점검 실패 항목이 있어 파일을 쓰지 않았습니다.")

    if new_html == html:
        print("[banner] 파일 내용이 같아 쓰지 않았습니다(중복 적용 안전).")
        return 0
    if args.dry_run:
        print("[banner] --dry-run: 파일을 쓰지 않았습니다.")
        return 0

    backup = write_backup(target, args.no_backup)
    write_text(target, new_html, encoding)
    print(f"[banner] 적용 완료 · 백업: {backup or '(없음)'}")
    if GA4_ID not in new_html:
        print(f"[banner] 주의: 이 페이지에는 GA4 {GA4_ID} 태그가 없습니다. CTA 이벤트는 수집되지 않습니다.")
    print("[banner] 다음: 페이지를 새로 고쳐 배너를 확인하고, GA4 실시간/DebugView에서"
          " banner_impression·store_cta_click·banner_close를 확인하세요. (docs/GA4_CHECKLIST.md)")
    return 0


def write_backup(target: Path, skip: bool) -> str:
    if skip:
        return ""
    stamp = _dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    backup = target.with_suffix(target.suffix + f".bak-{stamp}")
    backup.write_bytes(target.read_bytes())
    return backup.name


if __name__ == "__main__":
    sys.exit(main())
