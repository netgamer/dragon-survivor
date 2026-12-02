# 🐉 Dragon Survivor

뱀서라이크(뱀파이어 서바이버즈) + 알 뽑기를 합친 모바일 우선 웹 게임입니다.
부화시킨 드래곤의 **6파츠 · 속성 · 등급**이 3D 캐릭터의 몸·날개·뿔·눈·장식·오라로 그대로 나타나고,
그 드래곤으로 몰려오는 몬스터를 베어내며 3분을 버팁니다.

- **장르**: 탑다운 오버헤드(탕탕특공대식) 3D 자동 사격 생존(로그라이트)
- **플랫폼**: 모바일 브라우저 390×844 우선, 데스크톱(키보드) 지원
- **기술**: Three.js(WebGL2) + Canvas2D 오버레이 + Vite

## 바로 플레이

- **라이브**: <https://netgamer.github.io/dragon-survivor/> (GitHub Pages · `gh-pages` 브랜치)
- **저장소**: <https://github.com/netgamer/dragon-survivor>

---

## 플레이 방법

1. **홈** — 부화한 드래곤의 4단계 등급 프레임 초상화, 기본 스탯, 속성 스킬, 6파츠 보너스를 확인하고 **[출격하기]**.
2. **전장** — 화면 아무 곳이나 드래그하면 그 자리에 가상 조이스틱이 생깁니다(데스크톱은 WASD/방향키).
   시점은 지면을 내려다보는 오버헤드(지면 기준 76°)라 넓은 전장이 한눈에 들어오고, 드래곤과 몬스터는 작게 그려집니다.
   몬스터와 보스는 **화면 밖(카메라 시야 사각형 바깥)에서 걸어 들어오며**, 기본 공격과 속성 스킬은 쿨마다 자동으로 가장 가까운 적을 향해 발사됩니다.
3. **레벨업** — 경험치 젬을 모아 레벨이 오르면 전장이 멈추고 3장의 강화 카드 중 하나를 고릅니다.
   (공격력·공격속도·투사체·관통·치명타·자석·스킬 피해/범위·쿨감·체력·재생·골드·드래곤 각성)
4. **보상** — 생존 시간·처치·웨이브에 따라 **골드/젬**이 지급되고 최고 기록이 저장됩니다.
   웨이브 보스는 55초(고블린 대왕) · 110초(해골 기사) · 165초(용암 골렘)에 등장하며, 마지막 보스를 잡으면 **VICTORY**.
5. **강화** — 골드로 공격력·공격속도·최대 체력·이동속도·획득 범위·골드 보너스를 영구 강화합니다.
6. **알 뽑기** — 젬(또는 골드)으로 3D 룰렛을 돌려 8종의 알을 뽑고, 알을 깨서 6파츠 드래곤을 부화시킵니다.
7. **도감** — 부화한 드래곤을 4단계 등급 프레임으로 모아 보고, 아무 드래곤이나 **출격 드래곤**으로 지정합니다.

## 랜덤 파츠가 3D 드래곤이 되는 방식

| 파츠 | 3D에서 보이는 것 | 전투 효과 |
| --- | --- | --- |
| **몸(body)** | 몸 색·금속도·발광 핏줄(불꽃=흑요석, 얼음=서리, 숲=이끼, 번개=보랏빛, 황금=금속, 다이아=우주 흑요석, 하양=상아, 점박이=청록) | 최대 체력 +6% |
| **날개(wings)** | 날개 실루엣 자체가 달라짐(박쥐 막 · 얼음 수정 · 나뭇잎 · 깃털 · 둥근 지느러미) + 파닥임 애니메이션 | 공격속도 +5% |
| **뿔(horns)** | 뿔 지오메트리(뒤로 휜 뿔 · 사슴뿔 · 수정 군집 · 번개 지그재그 · 왕관 · 짧은 돌기) | 스킬 피해 +8% |
| **눈(eyes)** | 발광 홍채 색 + 세로 동공 + 빛무리 | 치명타 +3% |
| **장식(acc)** | 목걸이 + 발광 보석 펜던트 | 골드 획득 +6% |
| **배경(bg)** | 등 뒤에 떠 있는 문양 고리(속성 색) | 이동속도 +3% |

- 파츠의 **등급**(일반/희귀/영웅/전설)이 보너스 수치를 1.0→2.5배로 키웁니다.
- 드래곤 **등급**은 전체 스탯 배율(1.0/1.18/1.42/1.75배)과 카드 테두리(4단계 베젤)에 반영됩니다.
- 알과 파츠는 **80% 확률로 같은 속성 계열**에서 나오므로, 같은 알에서도 전혀 다른 드래곤이 태어납니다.

## 속성별 전투 스타일 (기본 공격 + 고유 스킬)

| 속성 | 기본 공격 | 고유 스킬 |
| --- | --- | --- |
| 🔥 불꽃 | 관통 화염구(화상) | 작열의 오라 — 주변 지속 피해 고리 |
| ❄️ 얼음 | 부채꼴 서리 파편(빙결) | 빙결의 회오리 — 광역 둔화 |
| ⚡ 번개 | 초고속 뇌광 탄 | 연쇄 번개 — 최대 4명 연쇄 |
| 🌿 숲 | 추적 가시 잎 | 독 포자 + 초당 재생 |
| 👑 황금 | 느리고 강한 황금 구체 | 황금 방패 — 보호막 + 충격파 |
| 💎 다이아 | 관통 프리즘 랜스(치명타↑) | 스타버스트 — 8갈래 광선 |
| 🤍 하양 | 빠른 빛의 깃털(밀치기) | 성스러운 파동 — 광역 밀치기 |
| 🩵 점박이 | 튕기는 에너지 구슬 | 질풍 가속 — 이동/공격속도 폭발 |

## 실행

```bash
npm install
npm run dev        # http://localhost:5175
npm run build:web  # 웹 빌드만: dist/ + .nojekyll (GitHub Pages)
npm run build:ait  # 웹 빌드 + 앱인토스 번들: dragon-survivor.ait
npm run build      # build:ait 와 동일
npm run preview    # 빌드 결과 미리보기(4174)
```

> `ait build`(앱인토스 CLI)는 **Node 24 이상**이 필요합니다.

## 테스트

```bash
npm test           # 리워드 광고 유닛 체크 + 헤드리스 Chromium E2E (모바일 390×844 + 데스크톱)
npm run test:ads   # 리워드 광고 유닛 체크만
npm run shots      # shots/ 에 스크린샷 생성
```

테스트가 확인하는 것:

1. 첫 로드에 스타터 드래곤 · 홈/강화/알 뽑기/도감 4탭 · 콘솔 오류 0
2. 데스크톱 레이아웃과 WASD 이동
3. 전장 진입 → 자동 공격 → 처치 → XP 젬 드롭/획득 → **3장 레벨업 카드** → 선택 후 재개
4. 패배/승리 결과 화면과 골드·젬 메타 지급
5. 영구 강화 구매와 전투 스탯 반영
6. 알 뽑기 → 부화 → 새 드래곤 출격 교체 → 도감 반영
7. 새로고침 후 localStorage 복원
8. 앱인토스 리워드 광고 — 웹 폴백(버튼 숨김·오류 0), 광고를 닫기만 하면 무보상, 리워드 시 무료 알 1개(젬 차감 없음), 패배 시 부활 1회(HP 가득 + 무적 + 전장 재개), 부활을 건너뛰어도 보상 정산

> 이 저장소의 테스트는 소프트웨어 WebGL(SwiftShader) 환경에서도 돌도록 페이즈마다 새 브라우저를 띄웁니다.

### 스크린샷

| 파일 | 내용 |
| --- | --- |
| `shots/01-home.png` | 홈 · 드래곤 로드아웃(오라 + 등급 프레임) |
| `shots/02-battle.png` | 3D 전장 · 몬스터 · 투사체 · XP 젬 · 조이스틱 |
| `shots/03-levelup.png` | 3장 레벨업 카드 |
| `shots/04-upgrade-gacha.png` | 알 뽑기 룰렛 |
| `shots/05-upgrade.png` | 영구 강화 |
| `shots/06-dex.png` | 드래곤 도감(4단계 등급 프레임) |
| `shots/07-hatch.png` | 전설 드래곤 부화 연출 |
| `shots/08-result.png` | 전투 결과 |
| `shots/elem-sheet2.png` | 속성 8종 3D 드래곤 비교 |
| `shots/ad-gacha-free-pull.png` | 알 뽑기 — "광고 보고 무료 알 뽑기" (앱인토스) |
| `shots/ad-defeat-revive.png` | 패배 화면 — "광고 보고 부활 (1회)" (앱인토스) |

## 앱인토스(Apps in Toss) 미니앱

토스 앱 안에서 돌아가는 미니앱 번들(`dragon-survivor.ait`)을 함께 빌드합니다.

| 항목 | 값 |
| --- | --- |
| 앱 이름 (`appName`) | **`dragon-survivor`** — 앱인토스 콘솔에 등록하는 앱 이름과 같아야 합니다 |
| 설정 파일 | `apps-in-toss.config.ts` (SDK 3.x, `webBundleDir: "dist"`) |
| WebView 설정 | `bounces:false`, `pullToRefreshEnabled:false`, `overScrollMode:'never'`, `allowsBackForwardNavigationGestures:false` (게임용) |
| 권한 | 없음 (`permissions: []`) |
| 번들 | `dragon-survivor.ait` (약 4.8MB · 압축 해제 `dist/` 약 5.8MB, 제한 100MB 이내) |

### 인앱 광고 (인앱 광고 2.0 ver2)

`src/toss/ads.js`가 `loadFullScreenAd` / `showFullScreenAd`를 감싸고 있습니다.

- 광고 그룹 ID는 한 곳에서 관리합니다: 개발 기본값은 테스트용 `ait-ad-test-rewarded-id`, 운영 빌드는 `.env.production`의 `VITE_AIT_REWARDED_AD_ID`를 자동으로 읽습니다 (현재 `ait.v2.live.9690959050234026` = `dragon-survivor-rewarded`).
  ```bash
  # 운영 ID를 다른 값으로 바꿀 때만 환경변수로 덮어쓰기
  VITE_AIT_REWARDED_AD_ID=<콘솔에서 발급한 보상형 광고 그룹 ID> npm run build:ait
  ```
- `npm test`는 빌드에 실린 그룹 ID를 `.env.production`(또는 환경변수) 값과 대조합니다.
- `load → show → 다음 load` 순서로 화면 진입 시 미리 로드합니다(알 뽑기 탭·전투 시작·결과 화면).
- 광고가 뜨기 전에 사운드를 멈추고(`pauseForAd`), `dismissed`/`failedToShow` 뒤에 복구합니다.
- 보상은 **`userEarnedReward` 이벤트에서만** 지급합니다. `dismissed`만으로는 지급하지 않습니다.
- 노출 위치 2곳
  1. **패배 화면 — 📺 광고 보고 부활 (1회)**: HP 가득 + 3초 무적으로 그 판을 이어갑니다. 한 판에 1회. 부활 대기 중에는 보상이 아직 정산되지 않고, 부활하지 않고 홈으로 가면 그때 지급됩니다.
  2. **알 뽑기 — 📺 광고 보고 무료 알 뽑기**: 젬/골드 없이 1회 뽑기.
- 토스 앱 밖(GitHub Pages 등)에서는 `isSupported()`가 false로 떨어져 **광고 버튼이 숨겨지고 오류가 나지 않습니다**.

### 콘솔 업로드 순서

1. <https://console-apps-in-toss.toss.im> 에서 앱을 만들고 **앱 이름을 `dragon-survivor`로 등록**합니다(다르면 `.ait` 업로드가 거부됩니다).
2. 인앱 광고 → 보상형 광고 그룹을 만들고 발급된 ID를 위 `VITE_AIT_REWARDED_AD_ID`로 넣어 다시 빌드합니다.
3. `npm run build` → `dragon-survivor.ait` 생성.
4. 콘솔에서 `.ait` 업로드 → QR/샌드박스로 토스 앱 테스트 → 출시 요청.
5. (선택) CLI 업로드: `npx ait token add` 로 API 키를 넣은 뒤 `npm run deploy:ait`.

## 배포 (GitHub Pages)

`vite.config.js`의 `base: './'` 덕분에 `https://<user>.github.io/dragon-survivor/` 하위 경로에서 그대로 동작합니다.
`dist/` 내용을 `gh-pages` 브랜치 루트에 올리면 됩니다(이 저장소는 로컬 `gh-pages` 브랜치까지 만들어 두었습니다).

```bash
git push origin main
git push origin gh-pages
```

## 구조

```
src/
  main.js            화면 전환, 홈/강화/뽑기/도감, 전투 UI, 저장 연동
  meta.js            골드·젬·영구강화·드래곤·기록 localStorage 저장
  dragon.js          알 → 6파츠 부화 로직(80% 속성 친화)
  dragon3d.js        ★ 파츠/속성/등급 → 절차적 Three.js 드래곤(날개 애니메이션·오라 파티클)
  dragon-compose.js  카드 초상화 합성(조명 패스)
  dragon-aura.js     카드 위 라이브 오라 캔버스
  dragon-thumb.js    도감 썸네일 베이크
  roulette.js        3D 카드 룰렛
  game/
    arena.js         ★ Three.js 아레나(인스턴싱·자동공격·스킬·보스·젬·HUD·조이스틱)
    enemies3d.js     몬스터·보스 저폴리 지오메트리
    stats.js         드래곤 × 파츠 × 영구강화 → 전투 스탯
    upgrades.js      레벨업 카드 풀·XP 곡선
  audio.js           WebAudio 신스 SFX
  toss/ads.js        앱인토스 리워드 광고 래퍼(load/show·프리로드·보상 게이팅)
apps-in-toss.config.ts  앱인토스 미니앱 설정(appName: dragon-survivor)
public/parts/        6레이어 × 12파츠 아트(144 webp)
tools/               테스트·스크린샷·진단 스크립트
```

## 저장 데이터

`localStorage` 키 하나(`dragon-survivor.save.v1`)에 골드, 젬, 영구 강화 레벨, 부화한 드래곤 목록, 출격 드래곤, 최고 기록, 뽑기 횟수를 저장합니다.

## 크레딧

- 6파츠 드래곤 아트와 4단계 등급 카드 시스템: `projects/egg-gacha`에서 검증된 모듈/에셋을 이식했습니다.
- 사운드: Web Audio API 실시간 합성(외부 음원 없음).
