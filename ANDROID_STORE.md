# 안드로이드 스토어 등록 자료 (2026-12-02)

`projects/dragon-survivor` 를 **구글 플레이**(`.aab`)와 **원스토어**(`.apk`)에 올리기 위해 만든
앱 패키징·스토어 자료와, 앱인토스 게임 등급분류와의 호환성 정리입니다.

## 1. 만들어진 파일

| 파일 | 크기/사양 | 용도 |
|---|---|---|
| `dragon-survivor-1.0.0-1.aab` | 11.7MB | 구글 플레이 업로드 (서명됨, v1.0.0 / code 1) |
| `dragon-survivor-1.0.0-1.apk` | 11.8MB | 원스토어 업로드 · 직접 설치 테스트 (서명됨) |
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
| 버전 | versionName `1.0.0` / versionCode `1` |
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
- ⚠️ '**AI를 활용한 게임 여부**' 항목은 **Web(HTML5) 상품에만** 있습니다. 이번 Android 앱은
  해당 항목이 없는 일반 Android 게임으로 등록됩니다.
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

## 7. 재빌드

```bash
# 웹 자산 → Capacitor 동기화
npm run build:android

# GitHub Actions (Secret 등록 후)
gh workflow run android-build.yml -f versionCode=2 -f versionName=1.0.1
```

versionCode는 스토어에 업로드할 때마다 **반드시 +1** 해야 합니다.
