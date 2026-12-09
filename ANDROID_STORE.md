# 안드로이드 스토어 등록 자료 (2026-12-02)

`projects/dragon-survivor` 를 **구글 플레이**(`.aab`)와 **원스토어**(`.apk`)에 올리기 위해 만든
앱 패키징·스토어 자료와, 앱인토스 게임 등급분류와의 호환성 정리입니다.

## 1. 만들어진 파일

| 파일 | 크기/사양 | 용도 |
|---|---|---|
| `dragon-survivor-1.0.0-1.aab` | 11.7MB | 구글 플레이 업로드 (서명됨, v1.0.0 / code 1) |
| `dragon-survivor-1.0.0-1.apk` | 11.8MB | 원스토어 업로드 · 직접 설치 테스트 (서명됨) |
| `out/dragon-survivor-1.0.1-2.aab` | 12.2MB | **v1.0.1 / code 2** — GPU·120Hz 최적화 빌드 (서명됨, 스토어 재제출 안 함) |
| `out/dragon-survivor-1.0.1-2.apk` | 12.4MB | 같은 빌드의 직접 설치용 APK (apksigner 검증 완료) |
| `out/dragon-survivor-1.0.2-3.aab` | 12.8MB | **v1.0.2 / code 3** — 8속성 마법진 이펙트 개편 빌드 (서명됨, 스토어 재제출 안 함) |
| `out/dragon-survivor-1.0.2-3.apk` | 13.0MB | 같은 빌드의 직접 설치용 APK (apksigner·서명 지문 확인) |
| `out/dragon-survivor-1.0.3-4.aab` | 14.0MB | **v1.0.3 / code 4** — 마법진 레벨별 문양·짝대기 제거 빌드 (서명됨, 스토어 재제출 안 함) |
| `out/dragon-survivor-1.0.3-4.apk` | 14.2MB | 같은 빌드의 직접 설치용 APK (apksigner 서명 지문 확인) |
| `out/dragon-survivor-1.0.4-5.aab` | 14.0MB | **v1.0.4 / code 5** — 3D 드래곤 날개·고리·체형 패치·배 앞판 정리 빌드 (서명됨, 스토어 재제출 안 함) |
| `out/dragon-survivor-1.0.4-5.apk` | 14.2MB | 같은 빌드의 직접 설치용 APK (apksigner 서명 지문 확인) |
| `out/dragon-survivor-1.0.5-6.aab` | 14.0MB | **v1.0.5 / code 6** — 다이아 속성 흑요석 검정 색 통일 빌드 (서명됨, 스토어 재제출 안 함) |
| `out/dragon-survivor-1.0.5-6.apk` | 14.2MB | 같은 빌드의 직접 설치용 APK (apksigner 서명 지문 확인) |
| `out/dragon-survivor-1.1.0-2.aab` | 15.1MB (15,054,371B) | **v1.1.0 / code 2 (2026-12-10)** — 6대 던전(30레벨 단위·181 이후 순환) + CC0 3D 몹·보스 업그레이드. 구글 플레이 업로드용, 서명됨 |
| `out/dragon-survivor-1.1.0-2.apk` | 15.2MB (15,212,606B) | 같은 빌드의 원스토어 업로드·직접 설치용 APK (apksigner 검증, 지문 `4A:E9:…:1C:03`) |
| `shots/store/play-icon-512.png` | 512×512 | 구글 플레이 앱 아이콘 |
| `shots/store/feature-graphic-1024x500.png` | 1024×500 | 구글 플레이 그래픽 이미지 |
| `public/privacy.html` | — | 개인정보처리방침 → <https://netgamer.github.io/dragon-survivor/privacy.html> |
| `android/` | Capacitor 8 | 안드로이드 프로젝트 (앱 ID `com.netgamer.dragonsurvivor`) |
| `.github/workflows/android-build.yml` | — | GitHub Actions 서명 빌드 |

스토어 스크린샷은 앱인토스용으로 만든 `shots/store/preview-1~5-*.png` (636×1048)를 그대로 쓸 수 있습니다
(구글 플레이 최소 2장, 최대 8장 / 320~3840px).

## 2. 앱 기본 정보 (콘솔 공통 입력값)

| 항목 | 값 |
|---|---|
| 앱 이름 | 드래곤 서바이버 (영문 Dragon Survivor) |
| 패키지명 | `com.netgamer.dragonsurvivor` |
| 버전 | versionName `1.1.0` / versionCode `2` (최초 등록은 `1.0.0` / `1`) |
| 지원 OS | Android 7.0 (API 24) 이상, targetSdk 36 |
| 화면 | 세로 고정, 전체화면 |
| 가격 | 무료, 인앱 결제 없음 |
| 광고 | 없음 (안드로이드 빌드는 토스 광고 브리지가 없어 광고가 동작하지 않음) |
| 개인정보 | 수집 없음, 기기 로컬 저장만 |
| 문의 | netgamer@naver.com |
| 카테고리 | 게임 > 아케이드/액션 |

## 3. 구글 플레이

1. 개발자 계정 등록 (1회 25달러) → 앱 만들기 → **앱 번들** `.aab` 업로드.
2. 스토어 등록정보: 앱 이름·간단/자세한 설명, 아이콘 512, 그래픽 이미지 1024×500, 스크린샷 2~8장.
3. **콘텐츠 등급 설문**(IARC) — 폭력성(몬스터 타격·이펙트) 위주로 응답, 전체이용가~12세 예상.
4. **데이터 안전 양식**: "앱에서 데이터를 수집하거나 공유하지 않음" 선택 (실제로 네트워크 통신 없음).
5. **개인정보처리방침 URL**: `https://netgamer.github.io/dragon-survivor/privacy.html`.
6. ⚠️ **신규 개인 개발자 계정**(2023-11-13 이후 생성)은 비공개 테스트 **12명 × 연속 14일**을
   채운 뒤 프로덕션 신청이 가능합니다. 첫 업로드 전에 이 일정을 잡아 두세요.
7. targetSdk 36 요구(2026-08-31부터 신규 앱) — 이 빌드는 36으로 충족.

## 4. 원스토어

- 등록비 무료, 개인 개발자도 등록 가능. **APK**를 올립니다(`.aab` 미지원).
- 상품 등록 시 IARC 연령등급 설문 → 보통 반나절 안에 등급이 나옵니다.
- ⚠️ '**AI를 활용한 게임 여부**' 항목은 **Android 상품 등록 화면에도 나옵니다**(2026-12-02 실제 확인).
  '예'를 선택하면 OS 선택이 **Web만** 남고(Android·Windows 비활성), AI Game 트랙은 웹게임 전용입니다.
  Android APK를 올리려면 '아니오'로 등록해야 하며, 이 선택은 등록 후 변경할 수 없습니다.
- ⚠️ 원스토어의 **'AI 게임' 메뉴**(웹게임 전용)로 등록하면 **앱인토스 게임 등급분류로 인정되지 않습니다.**
  (2026-11-05부터 신규 등록 자체가 막힘) — Android 게임은 여기에 해당하지 않습니다.

## 5. 앱인토스 게임 등급분류와의 호환성

앱인토스 콘솔의 '게임 등급분류' 탭은 **스토어 링크** 또는 **게임물관리위원회 증명서** 중 하나를 요구합니다.

**스토어 링크 경로(권장: 원스토어)** — 조건:

1. 구글 플레이 / 원스토어 / 앱스토어 / MS 스토어에 **실제로 출시된** 게임 페이지 URL
   (심사 중·비공개 테스트 상태의 링크는 안 됨).
2. 게임물관리위원회 **자체등급분류 게임물 조회**에서 게임이 검색되어야 하고,
   등록자명(구글=개발자명), 자체등급분류사업자명, 등급분류일자, 등급분류번호, 이용등급, 내용정보를
   그대로 입력해야 합니다. (원스토어가 등급을 통보한 뒤 조회에 뜨기까지 며칠 걸릴 수 있음)
3. 대표자 인감 또는 사인 이미지.
4. 플레이 화면 2쌍 — 스토어 출시본 2장 + 앱인토스 출시본 2장(편집 금지, 원본).
5. 등록자명과 사업자명이 다르면 소명 자료 필요(개인은 사유 기재).

**어느 스토어가 빠른가**

| 스토어 | 비용 | 등급까지 | 비고 |
|---|---|---|---|
| 원스토어 | 무료 | 반나절 | 가장 빠름. 앱인토스가 인정하는 일반 게임 경로 |
| 구글 플레이 | 25달러 | 설문 즉시(IARC) | 신규 개인 계정은 **12명·14일 테스트** 후 프로덕션 공개 → 링크 확보까지 2주 이상 |
| MS 스토어 | 무료 | 제출 후 며칠 | PWA 패키징 필요 |
| 앱스토어 | 99달러/년 | 설문 즉시 | iOS 빌드 필요 |

→ **원스토어에 APK를 먼저 올려 등급을 받고, 그 링크로 앱인토스 등급분류를 통과**시키는 것이 가장 빠릅니다.
(청소년이용불가 등급이 나오면 게임물관리위원회 추가 심의가 필요합니다.)

## 6. 서명 키

릴리스 키는 **저장소에 커밋하지 않습니다**(공개 저장소). 워크스페이스의
`projects/dragon-survivor-signing/` 에만 있습니다.

| 파일 | 내용 |
|---|---|
| `release.p12` | 업로드 키 (PKCS12, RSA 4096, 만료 2056-11-24) |
| `keystore.env` | 별칭/비밀번호 |
| `cert.pem`, `key.pem` | 인증서/개인키 원본 |
| `cert-info.txt` | 지문 등 |

인증서 SHA-256 지문: `4A:E9:A4:39:A8:83:7D:57:30:45:A9:E6:DB:C7:33:67:EB:AF:B7:71:E3:15:F4:90:F4:B2:DB:F4:3B:10:1C:03`

GitHub Actions 서명 빌드에 쓰려면 저장소 Secret 4개를 등록합니다.

```bash
gh secret set ANDROID_KEYSTORE_B64 -R netgamer/dragon-survivor < <(base64 -w0 release.p12)
gh secret set ANDROID_KEYSTORE_PASSWORD -R netgamer/dragon-survivor
gh secret set ANDROID_KEY_ALIAS -R netgamer/dragon-survivor        # dragonsurvivor
gh secret set ANDROID_KEY_PASSWORD -R netgamer/dragon-survivor
```

Secret 이 없으면 워크플로가 **임시 테스트 키**로 서명하고 파일명에 `-testkey` 를 붙입니다
(스토어 업로드 금지).

## 7. 구글 플레이 콘솔 등록 현황 (2026-12-02 20:15)

`JONGYICUP` 개발자 계정(구글 계정 leejunho2638@gmail.com)에 **앱 생성 + 앱 설정 11개 + 스토어 등록정보 + 프로덕션 초안 버전**까지 저장을 마쳤고,
**`게시 개요`의 [검토를 위해 변경사항 11개 제출]은 누르지 않았습니다**(심사 미제출).

| 항목 | 값 |
|---|---|
| 앱 ID | `4972694903564739857` |
| 패키지명 | `com.netgamer.dragonsurvivor` |
| 기본 언어 / 유형 / 가격 | ko-KR / 게임 / 무료 |
| 프로덕션 트랙 | 활성 · 최신 출시 버전 `1.0.0 (1)` · 국가/지역 1개(대한민국) · 설치 0회 |
| 버전 상태 | **아직 검토를 위해 전송되지 않음** (초안) |
| App Bundle | 업로드 2026-12-02 · versionCode 1 / versionName 1.0.0 · API 24 이상 · targetSdk 36 · 신규 설치 10.3MB |
| 서명 | 릴리스 키 `4A:E9:A4:39…:1C:03` (AAB 서명 인증서로 확인) |
| 출시 노트 | `<ko-KR>` 첫 출시: 드래곤 서바이버 v1.0.0 |
| 콘텐츠 등급 | IARC 제출 2026-12-02 19:57 · GRAC **전체이용가**(폭력성·공포) · ESRB 10+ · PEGI 7 · USK 6+ · IARC Generic 7+ |
| 타겟층 | 13~15 / 16~17 / 만 18세 이상 (만 13세 이상) |
| 데이터 보안 | 수집·공유 없음 / 데이터 암호화 전송 해당 없음 |
| 광고 선언 · 광고 ID | 광고 없음 · 광고 ID 사용 안 함(매니페스트에 `AD_ID` 권한 없음 확인) |
| 카테고리 / 연락처 | 게임 > 액션 / netgamer@naver.com / <https://netgamer.github.io/dragon-survivor/> |
| 스토어 등록정보 | 간단 41/80자 · 자세한 949/4000자 · 아이콘 1/1 · 그래픽 1/1 · 휴대전화 스크린샷 5/8 |
| AI 애셋 라벨 | 아이콘·그래픽 이미지 2개에 라벨 지정(스크린샷 5장은 미지정) — 선언 후 잠금 |
| 개시 국가 | 대한민국만(원스토어 등록과 동일) |

### 스크린샷 원본 → 업로드본

원본 `shots/store/preview-1~5-*.png`(636×1048, 0.607)는 구글 요구 비율(16:9 또는 9:16)에 맞지 않아
**9:16 1080×1920로 여백 보정한 `shots/play/play-1~5-*.png`를 업로드**했습니다(상·하단은 원본 가장자리 색을 이어붙임).

### 콘솔 증빙 캡처

`shots/play-console/`: `play-publishing-11-changes`, `play-production-release`, `play-release-details`,
`play-listing-detail`, `play-listing-assets`, `play-content-rating`, `play-dashboard` (2026-12-02 20:13~20:15).

### 남은 단계

1. 준호님 최종 확인 → `게시 개요`에서 **[검토를 위해 변경사항 11개 제출]**(프로덕션 전체 출시 시작).
   빠른 검사는 이미 통과(차단 이슈 0건, App Bundle 가독화 파일 없음 경고 1건뿐).
2. Google 심사(보통 1~7일) → 게시되면 스토어 링크 확보 → 앱인토스 게임 등급분류의 **스토어 링크** 경로에 사용.
3. 참고: 이 계정은 2013년부터 앱을 올린 기존 계정이라 **12명×14일 비공개 테스트 요건 없음**(프로덕션 직접 출시 가능).
4. 계정 공통: '판매자 상태 선언'(2027년 2월까지)과 기존 앱 2건(플래쉬라이트·Giftsquad) 정책 작업이 대기 중입니다 — 드래곤 서바이버와 별개 건.

## 8. 재빌드

```bash
# 웹 자산 → Capacitor 동기화 (샌드박스에서는 NODE_OPTIONS=--require /workspace/.tools/cap-preload.cjs 필요)
npm run build:android

# 로컬 서명 빌드 (JDK21 · Android SDK · 기본 gradle 캐시 사용)
cd android && /workspace/.tools/gradle-8.14.3/bin/gradle assembleRelease -PversionCode=2 -PversionName=1.0.1 --offline
/workspace/.tools/gradle-8.14.3/bin/gradle bundleRelease  -PversionCode=2 -PversionName=1.0.1 --offline

# GitHub Actions (Secret 등록 후)
gh workflow run android-build.yml -f versionCode=2 -f versionName=1.0.1
```

versionCode는 스토어에 업로드할 때마다 **반드시 +1** 해야 합니다.

### 1.0.1 (code 2) — GPU·120Hz 최적화 빌드 (2026-12-03)

- 산출물: `out/dragon-survivor-1.0.1-2.apk` · `.aab` (기존 키스토어 `projects/dragon-survivor-signing/release.p12`
  → Android 빌드용은 `android/keystore.properties`, 인증서 `C=KR, O=netgamer, CN=Dragon Survivor`,
  SHA-256 `4ae9a439…b101c03`). `apksigner verify --print-certs` 통과, `jarsigner -verify` "jar verified".
- 매니페스트: `android:hardwareAccelerated="true"`, `android:largeHeap="true"`, `android:appCategory="game"`
  (APK `aapt2 dump xmltree`로 반영 확인).
- `MainActivity`: `FLAG_KEEP_SCREEN_ON`, WebView `LAYER_TYPE_HARDWARE`·`OVER_SCROLL_NEVER`·DOM 스토리지·
  글자 크기 100% 고정, API 23+에서 동일 해상도의 가장 높은 주사율 모드(`preferredDisplayModeId`) 선호.
- **스토어 재제출은 하지 않았습니다** — 현재 1.0.0 (1)이 심사 중이라 이 빌드는 보관·테스트용입니다.
### 1.0.5 (code 6) — 다이아 속성 흑요석 검정 색 통일 빌드 (2026-12-04)

- 산출물: `out/dragon-survivor-1.0.5-6.apk` · `.aab` — `assembleRelease` / `bundleRelease -PversionCode=6 -PversionName=1.0.5`,
  `apksigner verify --print-certs` 통과(서명 SHA-256 `4ae9a439…b101c03`), `aapt2 dump badging` → `versionCode=6 versionName=1.0.5`.
- 내용: `PALETTE.diamond`를 프로필 카드와 같은 흑요석 검정(`body 0x15161c` · `metal 0.22` · `rough 0.36`)으로 통일.
  웹 자산은 `dist`/`gh-pages`에 배포 완료.
- **스토어 재제출은 하지 않았습니다** — 스토어는 1.0.0 (1) 심사 상태 그대로, 이 빌드는 보관·직접 설치 테스트용입니다.

## 9. 원스토어 등록 현황 (2026-12-02)

ONEconsole(`dev.onestore.net`, 아이디 netgamer)에 **일반 Android 게임**으로 등록을 마쳤고,
**검증요청(심사 제출)은 하지 않은 `등록중` 초안 상태**입니다.

| 항목 | 값 |
|---|---|
| 상품번호(PID) / AID | `0001014048` / `OA01014048` |
| 판매상태 / 검증상태 | 등록중 / - (검증 전) |
| 상품제목 | 드래곤 서바이버 (기본 언어 한국어) |
| 카테고리 | 게임 > 액션 |
| 가격 | 무료 (KRW 0), 인앱 상품 없음 |
| 배포 | 대한민국만 |
| 바이너리 | `dragon-survivor-1.0.0-1.apk` · versionCode 1 / versionName 1.0.0 · 11.79 MB · 업로드 2026-12-02 19:23 |
| 서명 | 앱 서명 사용 안함 (릴리스 업로드 키로 서명한 APK 그대로, SHA-256 `4A:E9:…:1C:03`) |
| 지원 OS | Android 7.0 ~ 17.0, 권한 2개, 하드웨어 기능 2개 |
| 연령등급 | IARC 인증 `6bb259ef-4308-84b4-86d0-3fd068e11a57` (2026-12-02 19:27) |
| 공통정보 | 지식재산권 아니오 · 정보 수집/공유 아니오 · 외부결제 사용안함 · Crypto 아니오 · 확률형 아이템 미포함 |

### 등급 결과 (IARC)

| 지역 | 등급 | 내용정보 |
|---|---|---|
| GRAC(대한민국) | **전체이용가** | 폭력성, 공포 |
| IARC | 7+ | 가벼운 폭력 |
| ESRB(북미) | E10+ | 판타지 폭력 |
| 대만 | 12세 미만 보호자 지도 | — |
| ClassInd(브라질) | 전체 이용가 | 폭력 |

### ⚠️ 실제 화면에서 확인한 것 (문서와 다른 점)

1. **'AI를 활용한 게임 여부'는 Android 상품에도 나옵니다.** '예'를 고르면 **OS 선택에서 Android·Windows가 비활성화되고 Web만 선택 가능**합니다(AI Game 트랙 = 웹게임 전용). 그래서 Android APK를 올리려면 '아니오'여야 하고, 이 선택은 등록 후 변경할 수 없습니다.
2. 그래픽 이미지 규격은 **1024×578**(1024×500 아님), 스크린샷은 가로세로 최대 1300px·16:9 또는 9:16 권장·최대 1MB·2~8장입니다. 원스토어용으로 다시 만든 파일은 `shots/onestore/`에 있습니다.
3. 판매정보의 **전화번호는 필수**이며 스토어 상품 페이지에 공개됩니다.

### 남은 단계

1. 준호님 최종 확인 → 콘솔 상단 **[검증요청]** (심사 제출).
2. 원스토어 검수·판매 개시.
3. 게임물관리위원회 '자체등급분류 게임물 조회'에 등재(며칠 소요) → 앱인토스 게임 등급분류의 **스토어 링크** 경로에 사용.
4. (별건) 원스토어가 안내한 **Google Android 개발자 인증**(2027년부터 미인증 앱 설치 제한) — 현재 '미인증' 상태이므로 구글 쪽 인증을 준비해야 합니다.
