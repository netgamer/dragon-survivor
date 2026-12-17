#!/usr/bin/env python3
"""드래곤 서바이버 웹(index.html)에 상단 설치 배너 스니펫을 한 번에 넣는다.

    python3 install_banner.py --html /path/to/index.html          # 적용(백업 생성)
    python3 install_banner.py --html /path/to/index.html --dry-run  # 미리보기만
    python3 install_banner.py --html /path/to/index.html --check     # 적용 상태 점검

동작
  1. 스니펫의 DS-BANNER:START / END 사이 블록을 찾는다.
  2. 대상 HTML에 이미 같은 마커가 있으면 '교체'(여러 번 실행해도 중복이 쌓이지 않는다).
     없으면 </body> 바로 앞에 '삽입'한다(닫는 태그가 없으면 마지막에 붙인다).
  3. 쓰기 전에 index.html.bak-YYYYmmdd-HHMMSS 로 백업한다.
  4. 적용 뒤 대상 파일에 GA4 태그(G-D2D4ZETDX8)가 없으면 경고한다(배너는 dataLayer로만 쌓인다).

의존성 없음(Python 3.8+). Windows는 `python install_banner.py`, macOS/Linux는 `python3`.
"""
from __future__ import annotations

import argparse
import datetime as _dt
import re
import sys
from pathlib import Path

START = "<!-- DS-BANNER:START -->"
END = "<!-- DS-BANNER:END -->"
GA4_ID = "G-D2D4ZETDX8"
STORE_HOST = "play.google.com/store/apps/details?id=com.netgamer.dragonsurvivor"
REFERRER = "utm_source%3Dweb_landing%26utm_medium%3Dbanner%26utm_campaign%3Ddragon_survivor"


def read_text(path: Path) -> str:
    for enc in ("utf-8", "utf-8-sig", "cp949"):
        try:
            return path.read_text(encoding=enc)
        except UnicodeDecodeError:
            continue
    raise SystemExit(f"[banner] 인코딩을 읽지 못했습니다: {path} (UTF-8로 저장한 뒤 다시 실행하세요)")


def write_text(path: Path, text: str) -> None:
    path.write_text(text, encoding="utf-8")


def extract_block(snippet: str) -> str:
    i = snippet.find(START)
    j = snippet.find(END)
    if i < 0 or j < 0 or j < i:
        raise SystemExit(f"[banner] 스니펫에 {START} / {END} 마커가 없습니다: 확인 필요")
    return snippet[i:j + len(END)]


def insert_into(html: str, block: str) -> tuple[str, str]:
    if START in html and END in html:
        pat = re.compile(re.escape(START) + r".*?" + re.escape(END), re.S)
        if len(pat.findall(html)) > 1:
            raise SystemExit("[banner] 대상 파일에 배너 블록이 2개 이상 있습니다. 하나만 남기고 지운 뒤 다시 실행하세요.")
        return pat.sub(lambda _m: block, html, count=1), "교체"
    m = list(re.finditer(r"</body\s*>", html, re.I))
    if m:
        idx = m[-1].start()
        head, tail = html[:idx], html[idx:]
        sep = "" if head.endswith("\n") or head.endswith("\r") else "\n"
        return head + sep + block + "\n" + tail, "삽입(</body> 앞)"
    return html.rstrip() + "\n" + block + "\n", "삽입(문서 끝)"


def audit(html: str) -> list[tuple[str, str]]:
    """(상태, 메시지) 목록. 상태는 OK/WARN/FAIL."""
    out: list[tuple[str, str]] = []
    n_banner = html.count('id="ds-banner"')
    out.append(("OK" if n_banner == 1 else "FAIL", f'id="ds-banner" {n_banner}개 (1개여야 함)'))
    out.append(("OK" if START in html and END in html else "WARN", "DS-BANNER 마커 쌍"))
    out.append(("OK" if GA4_ID in html else "WARN",
                f"GA4 {GA4_ID} 태그" + ("" if GA4_ID in html else " — 없음(이벤트는 dataLayer에만 쌓임)")))
    out.append(("OK" if STORE_HOST in html else "FAIL", "Google Play 링크(com.netgamer.dragonsurvivor)"))
    out.append(("OK" if REFERRER in html else "FAIL", "표준 referrer(utm_source=web_landing)"))
    n_script = html.count("banner_impression")
    out.append(("OK" if n_script >= 1 else "FAIL", f"계측 코드(banner_impression) {n_script}회"))
    # 태그 균형(대략): div 열고 닫음
    opens = len(re.findall(r"<div\b", html, re.I))
    closes = len(re.findall(r"</div\s*>", html, re.I))
    out.append(("OK" if opens == closes else "WARN", f"<div> 균형 {opens}/{closes}"))
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="드래곤 서바이버 상단 설치 배너 삽입기")
    ap.add_argument("--html", required=True, help="배너를 넣을 index.html 경로")
    ap.add_argument("--snippet", default=str(Path(__file__).with_name("snippet.html")), help="스니펫 파일 경로")
    ap.add_argument("--dry-run", action="store_true", help="파일을 쓰지 않고 결과만 확인")
    ap.add_argument("--check", action="store_true", help="이미 적용된 파일을 점검만 한다")
    args = ap.parse_args()

    target = Path(args.html)
    if not target.is_file():
        raise SystemExit(f"[banner] 파일이 없습니다: {target}")

    html = read_text(target)

    if args.check:
        print(f"[banner] 점검: {target}")
        rows = audit(html)
        for state, msg in rows:
            print(f"  {state:4} {msg}")
        return 0 if all(s != "FAIL" for s, _ in rows) else 2

    block = extract_block(read_text(Path(args.snippet)))
    new_html, action = insert_into(html, block)

    print(f"[banner] {action}: {target}")
    rows = audit(new_html)
    for state, msg in rows:
        print(f"  {state:4} {msg}")
    if any(s == "FAIL" for s, _ in rows):
        raise SystemExit("[banner] 점검 실패 항목이 있어 파일을 쓰지 않았습니다.")

    if args.dry_run:
        print("[banner] --dry-run: 파일을 쓰지 않았습니다.")
        return 0

    stamp = _dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    backup = target.with_suffix(target.suffix + f".bak-{stamp}")
    backup.write_bytes(target.read_bytes())
    write_text(target, new_html)
    print(f"[banner] 적용 완료 · 백업: {backup.name}")
    if GA4_ID not in new_html:
        print(f"[banner] 주의: 이 페이지에는 GA4 {GA4_ID} 태그가 없습니다. CTA 이벤트는 수집되지 않습니다.")
    print("[banner] 다음: 페이지를 새로 고쳐 배너를 확인하고, GA4 실시간/DebugView에서 banner_impression·store_cta_click을 확인하세요.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
