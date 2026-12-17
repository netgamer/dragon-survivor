# 웹 상단 설치 배너 (드래곤 서바이버)

`https://netgamer.github.io/dragon-survivor/` 상단에 뜨는 **Google Play 설치 전환 배너**와 GA4 이벤트
(`G-D2D4ZETDX8`의 `banner_impression` · `store_cta_click` · `banner_dismiss` · `scroll_depth`)를 관리한다.

- 삽입본: `index.html` 의 `<!-- DS-BANNER:START -->` ~ `<!-- DS-BANNER:END -->` 블록 하나뿐이다.
  (같은 블록이 빌드 산출물 `dist/index.html` 에도 들어간다.)
- 원본 팩: `downloads/dragon-survivor-web-banner-pack.zip` (README·검증기·랜딩 포함). 여기 있는 파일은
  프로젝트에 맞게 두 가지만 고친 사본이다.

## 원본 팩에서 바꾼 점

1. **웹 호스트에서만 노출** — `index.html` 은 Capacitor 안드로이드 앱(`https://localhost`)과 앱인토스 번들이
   함께 쓰는 파일이라, `*.github.io` 가 아니면 스크립트가 즉시 빠져나간다(앱 안에서는 배너·계측 모두 없음).
   GA4 태그를 github.io 에서만 켜 둔 기존 게이트와 같은 기준이다.
2. **z-index 50** — 원본은 `2147483000` 이라 전투 화면(`.battle`, 60)·모달(`.modal`, 80~)까지 덮었다.
   50으로 낮춰 홈·상점 화면 위에만 뜨고, 전투·결과·레벨업 화면에서는 가려지게 했다.

## 쓰는 법

```bash
python3 web-banner/install_banner.py --html index.html --snippet web-banner/snippet.html --check  # 점검
python3 web-banner/install_banner.py --html index.html --snippet web-banner/snippet.html          # 재적용(교체)
```

`npm run build:web` 은 `index.html` 을 그대로 복사하므로 배너는 다음 빌드에도 유지된다.

## 되돌리기

`index.html`, `dist/index.html` 에서 `DS-BANNER:START` ~ `DS-BANNER:END` 블록만 지우고 재빌드·재배포하면
원상복구된다(다른 곳은 건드리지 않는다).
