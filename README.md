# 🐉 Dragon Survivor

뱀서라이크(뱀파이어 서바이버즈) + 알 뽑기를 합친 모바일 우선 웹 게임입니다.
부화시킨 드래곤의 **6파츠 · 속성 · 등급**이 3D 캐릭터의 몸·날개·뿔·눈·장식·오라로 그대로 나타나고,
그 드래곤으로 몰려오는 몬스터를 베어내며 **끝없이 이어지는 레벨**을 정리합니다.

- **장르**: 탑다운 오버헤드(탕탕특공대식) 3D 자동 사격 생존(로그라이트)
- **플랫폼**: 모바일 브라우저 390×844 우선, 데스크톱(키보드) 지원
- **기술**: Three.js(WebGL2) + Canvas2D 오버레이 + Vite

## 바로 플레이

- **라이브**: <https://netgamer.github.io/dragon-survivor/> (GitHub Pages · `gh-pages` 브랜치)
- **개인정보처리방침**: <https://netgamer.github.io/dragon-survivor/privacy.html>
- **저장소**: <https://github.com/netgamer/dragon-survivor>

---

## 플레이 방법

1. **홈** — 부화한 드래곤의 4단계 등급 프레임 초상화, 기본 스탯, 속성 스킬, 6파츠 보너스를 확인하고 **[출격하기]**.
2. **전장** — 화면 아무 곳이나 드래그하면 그 자리에 가상 조이스틱이 생깁니다(데스크톱은 WASD/방향키).
   시점은 지면을 내려다보는 오버헤드(지면 기준 76°)라 넓은 전장이 한눈에 들어오고, 드래곤과 몬스터는 작게 그려집니다.
   몬스터와 보스는 **화면 밖(카메라 시야 사각형 바깥)에서 걸어 들어오며**, 기본 공격과 속성 스킬은 쿨마다 자동으로 가장 가까운 적을 향해 발사됩니다.
3. **레벨업** — 경험치 젬을 모아 레벨이 오르면 전장이 멈추고 3장의 강화 카드 중 하나를 고릅니다.
   (공격력·공격속도·투사체·관통·치명타·자석·스킬 피해/범위·쿨감·체력·재생·골드·드래곤 각성)
   **드래곤의 고유 속성 스킬 카드는 항상 3택에 포함**되어 `Lv.1 → Lv.5`까지 직접 올릴 수 있고,
   카드에 "위력 +28% · 범위 +10% · 불기둥 +1 / Lv.3 → 4"처럼 다음 레벨의 구체적 강화 내용이 표시됩니다.
   레벨이 오르면 피해·범위·쿨타임·연쇄/광선 수와 함께 이펙트의 크기·밀도도 커집니다.
   전장 하단에는 현재 속성 스킬과 레벨을 보여 주는 칩이 있고, 시전할 때마다 펄스가 뜹니다.
4. **보상** — 생존 시간·처치·웨이브에 따라 **골드/젬**이 지급되고 최고 기록이 저장됩니다.
   스테이지를 클리어하면 다음 스테이지가 해금되고, 첫 클리어에는 젬 보너스가 붙습니다.
5. **스테이지(무제한 레벨) · 6대 던전** — 홈의 스테이지 사다리에서 1, 2, 3 … 레벨을 끝없이 도전합니다(클리어한 다음 레벨까지 해금).
   **30레벨마다 던전이 바뀌고**, 181레벨부터는 다시 숲속 던전으로 돌아와 무한히 순환합니다.
   던전마다 바닥·안개·조명 색, 바닥 패치(이끼·자갈·그레이트·눈·금가루·용암 균열), 프롭(나무·버섯 / 바위 기둥·해골 /
   톱니·상자·횃불 / 눈 덮인 소나무·얼음 수정 / 광산 레일·금화·석상 / 흑요석·불씨 구덩이), 그리고 몬스터·보스 구성이 다릅니다.
   HUD에는 현재 던전 배지와 이름(`🌲 숲속 · S1 · 웨이브 3`)이, 홈 스테이지 패널에는 던전 드롭다운이 있어 6개 던전을 바로 골라 입장할 수 있습니다.
   레벨이 오르면 웨이브 규모, 동시 적 수, 몬스터 체력(+22%)·공격력(+12%), 보스 수(1→4)가 **매 레벨 일정하게** 올라갑니다.
   던전 안에서 보스 로스터가 **10레벨 주기**로 돌아갑니다: S1 고블린 대왕 → S11 숲 거미 여왕 → S21 고블린 대왕(×2.25) →
   S31 바위 거신(돌산) … 처럼 같은 보스가 다시 나올 때는 크기가 ×1 → ×1.5 → ×2.25 → ×3.375로 커지고 체력도 함께 오릅니다
   (고레벨에서는 화면을 덮지 않도록 ×4에서 시각 크기를 캡). 한 판에 여러 마리가 동시에 등장할 수 있습니다.
6. **강화(드래곤별)** — 강화는 **드래곤마다 따로** 쌓입니다. 강화 탭 상단에 지금 강화 중인 드래곤(썸네일·이름·속성·`Lv.X`·XP 바·`강화 +N`)이 표시되고,
   바로 아래 썸네일 바에서 다른 드래곤으로 바꿔 강화할 수 있습니다. 골드로 공격력·공격속도·최대 체력·이동속도·획득 범위·골드 보너스와
   **속성 스킬 위력·속성 스킬 범위·스킬 쿨타임 감소** 9종을 올리며, 이 수치는 그 드래곤으로 출격할 때만 적용됩니다.
   별개로 **드래곤의 레벨(Lv.1~30)** 은 그 드래곤이 전투에서 얻은 경험치(처치·생존·클리어)로 오르고,
   레벨당 공격력·최대 체력·속성 스킬 위력이 +1.2%씩 붙습니다. 알에서 새로 나온 드래곤은 Lv.1·강화 0에서 시작합니다.
7. **알 뽑기** — 젬(또는 골드)으로 3D 룰렛을 돌려 8종의 알을 뽑고, 알을 깨서 6파츠 드래곤을 부화시킵니다.
8. **도감** — 부화한 드래곤을 4단계 등급 프레임으로 모아 보고, 아무 드래곤이나 **출격 드래곤**으로 지정합니다.
   카드마다 그 드래곤의 `Lv.X`와 `강화 +N`이 표시되고, 상세 화면에서 성장 바와 **[이 드래곤 강화하기]** 로 바로 강화 탭으로 이동합니다.

## 보스 공격 패턴

모든 보스 공격은 **바닥 경고(텔레그래프) → 무기/몸을 들어올리는 예고 동작 → 내려치기/돌진/탄막** 순서로 나옵니다.
원형(내려찍기), 부채꼴(베기·브레스), 직선 레인(돌진·급강하) 세 가지 경고 모양으로 어디를 피해야 하는지 보입니다.

| 보스 | 공격 |
| --- | --- |
| 고블린 대왕 | 철퇴 내려찍기(원형) · 분노의 도약(착지 충격) · 부하 소환 |
| 해골 기사 | 대검 휘두르기(부채꼴) · 돌진 베기(직선 레인) · 원거리 검기 탄막 |
| 용암 골렘 | 양팔 내려찍기(이중 원형) · 용암 폭발(다중 낙하) · 회전 화염탄 |
| 폭풍 와이번 | 급강하(직선 레인) · 번개 낙뢰(다중 낙하) · 폭풍 깃털(나선 탄막) |
| 서리 리치 | 서리 폭발(광역 원형) · 빙창 세례 · 순간이동 참격(부채꼴) |
| 심연의 히드라 | 삼두 브레스(3방향 탄막) · 독 웅덩이(지속 장판·감속) · 촉수 강타(주변 8방향 낙하) |
| 사막 스콜피온 킹 | 집게 협공(부채꼴) · 모래 추적 침(연쇄 낙하) · 모래 늪(감속 장판) |
| 천둥 그리핀 | 낙뢰 강하(직선 레인) · 연쇄 번개(추적 낙뢰) · 회오리 깃털(나선 탄막) |
| 강철 타이탄 | 지진 발구르기(확산 충격파) · 회전 레이저(회전 빔) · 유도 미사일(다중 낙하) |
| 공허 드래곤 로드 | 공허 브레스(3방향 탄막) · 특이점(끌어당긴 뒤 폭발) · 차원 균열(다중 낙하) |
| 숲 거미 여왕 | 거미줄 함정(감속 장판) · 급습 도약(착지 충격) · 새끼 거미 소환 |
| 바위 거신 | 산발 지진(확산 충격파) · 바위 투척(다중 낙하) · 낙석 세례(주변 8방향 낙하) |
| 빙하 드래곤 | 빙결 브레스(3방향 탄막) · 눈보라 폭발(광역 원형) · 빙판 파편(다중 낙하) |
| 황금 골렘 킹 | 황금 주먹(부채꼴) · 금화 폭풍(나선 탄막) · 탐욕의 손아귀(끌어당긴 뒤 폭발) |

보스는 자기 주변의 잡몹을 밀어내므로, 보스전에서는 보스가 항상 사거리 안에 들어옵니다.
잔몹에게 둘러싸이면 0.36~0.48초마다 한 번씩 무리가 물어뜯어, 체력 업그레이드 없이 버티기는 어렵습니다.

## 몬스터 (던전별 로스터)

일반 몹은 **CC0 3D 모델**(Quaternius · KayKit)을 오프라인에서 바인드 포즈 정적 메시로 구워
**종류당 InstancedMesh 1개**로 그립니다(스키닝 없음, 드로우콜 종류당 1). 보스만 스키닝 + 3개 클립.

| 던전 | 몬스터 |
| --- | --- |
| 🌲 숲속 (1~30) | 슬라임 · 박쥐 · 고블린 · 말벌 · 숲 거미 |
| 🪨 돌산 (31~60) | 바위 크랩 · 해골 병사 · 가고일 · 돌 골렘 · 해골 전사 |
| ⚙️ 강철 (61~90) | 경비 메크 · 갑옷 기사 · 강철 해골 · 용광로 임프 · 가고일 |
| ❄️ 얼음 (91~120) | 서리 정령 · 서리 골렘 · 서리 고슴도치 · 빙하 해골 |
| ⛏️ 금광 (121~150) | 갱도 쥐 · 금광 임프 · 보석 골렘 · 동굴 전갈 |
| 🔥 불 (151~180) | 마그마 슬라임 · 화염 임프 · 화산 오크 · 발록 · 가고일 |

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
node tools/growth-shots.mjs  # 드래곤별 레벨·강화 화면(shots/growth/) 재촬영 + 수치 출력
node tools/perf.mjs fire     # 모바일 프레임 비용 측정(드로우콜·삼각형·cpu/fill ms) — 최적화 전후 비교용
node tools/perf.mjs fire --wave=300   # 깊은 판의 300마리 웨이브 기준 측정(타입별 인스턴싱 확인)
node tools/palette-sync.mjs diamond    # 홈 프로필 카드(2D) vs 아레나 3D 색 비교 컷(shots/palette-sync/)
python3 tools/palette-sheet.py         # 위 컷을 compare-8.png / compare-diamond.png 비교 시트로 합침
```

테스트가 확인하는 것:

1. 첫 로드에 스타터 드래곤 · 홈/강화/알 뽑기/도감 4탭 · 콘솔 오류 0
2. 데스크톱 레이아웃과 WASD 이동
3. 전장 진입 → 자동 공격 → 처치 → XP 젬 드롭/획득 → **3장 레벨업 카드** → 선택 후 재개
4. 패배/승리 결과 화면과 골드·젬 메타 지급
5. 영구 강화 구매와 전투 스탯 반영
6. 알 뽑기 → 부화 → 새 드래곤 출격 교체 → 도감 반영
7. 새로고침 후 localStorage 복원
8. 앱인토스 리워드 광고 — 웹 폴백(버튼 숨김·오류 0), 광고를 닫기만 하면 무보상, 리워드 시 무료 알 1개(젬 차감 없음), 패배 시 부활 1회(HP 가득 + 무적 + 전장 재개), 부활을 건너뛰어도 보상 정산, 승리 결과 화면에서 골드 2배 1회(닫으면 그대로·받으면 2배·재사용 불가), 지면별 광고 그룹 ID 대조, 1003/1005 오류 처리
9. **드래곤별 개별 강화·레벨** — A 강화 후 B로 바꾸면 B는 0, 다시 A로 오면 복원. 전투 스탯·아레나가 출격 드래곤의 강화만 반영. 홈/도감/강화 탭에 Lv·강화 +N 표시
10. **구세이브 이관** — 공용 `perms`만 있던 세이브가 출격 드래곤에게 그대로 이관되고(다른 드래곤은 0), 재로드해도 중복 이관 없음. 새 드래곤은 Lv.1·강화 0
11. **드래곤 개별 레벨** — 전투한 드래곤만 경험치를 얻어 레벨이 오르고 기본 스탯에 반영, 세이브에 유지

> 이 저장소의 테스트는 소프트웨어 WebGL(SwiftShader) 환경에서도 돌도록 페이즈마다 새 브라우저를 띄웁니다.

### 스크린샷

| 파일 | 내용 |
| --- | --- |
| `shots/01-home.png` | 홈 · 드래곤 로드아웃(오라 + 등급 프레임) |
| `shots/02-battle.png` | 3D 전장 · 몬스터 · 투사체 · XP 젬 · 조이스틱 |
| `shots/03-levelup.png` | 3장 레벨업 카드 |
| `shots/04-upgrade-gacha.png` | 알 뽑기 룰렛 |
| `shots/05-upgrade.png` | 영구 강화 |
| `shots/growth/2-upgrade-dragon-a.png` | 드래곤별 강화 — A(Lv.7·강화 +15) 강화 중 |
| `shots/growth/4-upgrade-dragon-b.png` | 드래곤별 강화 — B 전환 후 Lv.1·전부 Lv.0 |
| `shots/growth/1-home-dragon-level.png` | 홈 — 출격 드래곤 Lv·XP 바·강화 +N |
| `shots/growth/6-dex-levels.png` | 도감 — 카드마다 Lv·강화 +N |
| `shots/06-dex.png` | 드래곤 도감(4단계 등급 프레임) |
| `shots/07-hatch.png` | 전설 드래곤 부화 연출 |
| `shots/08-result.png` | 전투 결과 |
| `shots/elem-sheet2.png` | 속성 8종 3D 드래곤 비교 |
| `shots/palette-sync/compare-8.png` | 속성 8종 프로필 카드(2D) vs 인게임 3D 색 비교 |
| `shots/palette-sync/compare-diamond.png` | 다이아 — 흑요석 검정 카드 vs 3D(2026-12-04 색 통일) |
| `shots/ad-gacha-free-pull.png` | 알 뽑기 — "광고 보고 무료 알 뽑기" (앱인토스) |
| `shots/ad-defeat-revive.png` | 패배 화면 — "광고 보고 부활 (1회)" (앱인토스) |
| `shots/ads-20261209/4-승리-골드2배광고.png` | 승리 화면 — "광고 보고 골드 2배" (앱인토스) |
| `shots/ads-20261209/6-골드2배-받은뒤.png` | 골드 2배 수령 후 결과 화면 |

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

`src/toss/ads.js`가 `loadFullScreenAd` / `showFullScreenAd`를 감싸고 있습니다. SDK는 `@apps-in-toss/web-framework` **3.12.2**입니다(3.12.1·3.12.2는 CLI 패치뿐이라 광고 API는 3.12.0과 같습니다).

- **지면마다 광고 그룹을 따로** 씁니다. 콘솔은 그룹의 보상을 사용자에게 보여 주므로, 보상이 다른 지면이 한 그룹을 돌려 쓰면 안 됩니다. 운영 빌드는 `.env.production`을 자동으로 읽습니다.

  | 지면 | env | 광고 그룹 ID |
  | --- | --- | --- |
  | 알 뽑기 무료 뽑기 (젬 100) | `VITE_AIT_GACHA_AD_ID` · `VITE_AIT_REWARDED_AD_ID` | `ait.v2.live.9690959050234026` |
  | 패배 화면 부활 (부활 1) | `VITE_AIT_REVIVE_AD_ID` | `ait.v2.live.ff12305171484ad8` |
  | 결과 화면 골드 2배 (골드 2배 1) | `VITE_AIT_GOLD2X_AD_ID` | `ait.v2.live.30d915af34a644ac` |

  ```bash
  # 운영 ID를 다른 값으로 바꿀 때만 환경변수로 덮어쓰기
  VITE_AIT_REVIVE_AD_ID=<콘솔에서 발급한 광고 그룹 ID> npm run build:ait
  ```
- `npm test`는 빌드에 실린 세 그룹 ID를 `.env.production`(또는 환경변수) 값과 대조합니다.
- `load → show → 다음 load` 순서로 화면 진입 시 미리 로드합니다(알 뽑기 탭·전투 시작·결과 화면). 광고 그룹이 다르면 각각 하나씩 미리 로드할 수 있습니다.
- 광고 로드 대기는 **20초**입니다. 앱인토스 애드몹은 보통 5~20초(최대 60초)가 걸려서, 예전 4초 기준은 늦게 채워진 광고를 실패로 떨어뜨렸습니다. 기다리는 동안 버튼은 `⏳ 광고 불러오는 중...`으로 바뀌고 눌리지 않으며, 끝나면(성공·실패·취소) 원래 문구로 돌아옵니다.
- 선로딩이 `1003` 등으로 실패한 상태에서 버튼을 누르면 **새 로드 요청을 걸고** 다시 20초를 기다립니다(죽은 요청을 붙잡지 않음). 실패 안내에는 짧은 사유가 붙고(`(timeout)` · `(1003)` · `(1005)`), 콘솔에는 `[ads] <지면> 광고 로드 실패 (<사유>)`가 남습니다.
- 광고가 뜨기 전에 사운드를 멈추고(`pauseForAd`), `dismissed`/`failedToShow` 뒤에 복구합니다.
- 보상은 **`userEarnedReward` 이벤트에서만** 지급합니다. `dismissed`만으로는 지급하지 않습니다.
- 노출 위치 3곳
  1. **패배 화면 — 📺 광고 보고 부활 (1회)**: HP 가득 + 3초 무적으로 그 판을 이어갑니다. 한 판에 1회. 부활 대기 중에는 보상이 아직 정산되지 않고, 부활하지 않고 홈으로 가면 그때 지급됩니다.
  2. **결과 화면 — 📺 광고 보고 골드 2배**: 보상이 정산된 결과 화면에서 그 판 골드를 한 번 더 받습니다. 한 판에 1회, 닫으면 그대로입니다.
  3. **알 뽑기 — 📺 광고 보고 무료 알 뽑기**: 젬/골드 없이 1회 뽑기.
- 토스 앱 밖(GitHub Pages·원스토어·구글플레이)에서는 `isSupported()`가 false로 떨어져 **광고 버튼이 숨겨지고 오류가 나지 않습니다**.
- 오류 코드: `1003`(재고 없음)은 잠시 뒤 재시도, `1005`(제한된 지면 — 운영 자격 미달)는 그 지면의 광고 버튼을 숨기고 더 요청하지 않습니다.

### 콘솔 업로드 순서

1. <https://console-apps-in-toss.toss.im> 에서 앱을 만들고 **앱 이름을 `dragon-survivor`로 등록**합니다(다르면 `.ait` 업로드가 거부됩니다).
2. 인앱 광고 → 보상형 광고 그룹을 지면마다 만들고(이름에 지면을 적기: `dragon-survivor-revive`), 발급된 ID를 위 env 세 개에 넣어 다시 빌드합니다. 그룹 ID는 구글 반영(최대 2시간) 뒤 콘솔 상세에서 확인합니다.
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

## Android 앱 (Google Play `.aab` / 원스토어 `.apk`)

같은 `dist/` 웹 번들을 **Capacitor 8** 안드로이드 앱으로 감싸 배포합니다.
앱 ID `com.netgamer.dragonsurvivor`, 이름 `드래곤 서바이버`, 세로 고정, 전체화면(엣지투엣지).
웹 버전과 앱인토스 `.ait` 빌드는 그대로 동작하며, 안드로이드 앱에서는 토스 광고 브리지가 없어
광고가 자동으로 꺼집니다(네트워크 통신도 하지 않습니다).

| 파일 | 용도 |
|---|---|
| `capacitor.config.json` | 앱 ID·이름·webDir·색 설정 |
| `android/` | Capacitor 안드로이드 프로젝트 (Gradle 8.14.3 · AGP 8.13.0 · compile/target SDK 36 · minSdk 24) |
| `public/privacy.html` | 개인정보처리방침 (스토어 등록용) → <https://netgamer.github.io/dragon-survivor/privacy.html> |
| `shots/store/play-icon-512.png` | Google Play 앱 아이콘 512×512 |
| `shots/store/feature-graphic-1024x500.png` | Google Play 그래픽 이미지 1024×500 |
| `.github/workflows/android-build.yml` | GitHub Actions 서명 빌드 (`.aab` + `.apk`) |

아이콘·스플래시·스토어 이미지 재생성:

```bash
npm run assets:android     # python3 tools/android-assets.py
```

### GitHub Actions 로 빌드하기

Java/Android SDK 없이 GitHub 러너에서 서명된 산출물을 만듭니다.

1. Actions → **Android build (.aab + .apk)** → *Run workflow* (versionCode/versionName 입력)
2. 실행이 끝나면 아티팩트 `dragon-survivor-<versionName>-<versionCode>` 안에
   `*.aab`, `*.apk`, `SHA256SUMS.txt` 가 들어 있습니다.

```bash
gh workflow run android-build.yml -f versionCode=2 -f versionName=1.0.1
gh run download <run-id> -R netgamer/dragon-survivor
```

### 서명 키 (공개 저장소 주의)

`netgamer/dragon-survivor` 는 공개 저장소이므로 **키스토어 파일과 비밀번호를 커밋하지 않습니다.**
워크플로는 아래 4개 Secret 이 있으면 그 키로 서명하고, 없으면 실행할 때마다 임시 테스트 키를 만들어
서명한 뒤 파일명에 `-testkey` 를 붙입니다(스토어 업로드 금지).

| Secret | 값 |
|---|---|
| `ANDROID_KEYSTORE_B64` | `release.p12` 를 `base64 -w0` 한 문자열 |
| `ANDROID_KEYSTORE_PASSWORD` | 키스토어 비밀번호 |
| `ANDROID_KEY_ALIAS` | `dragonsurvivor` |
| `ANDROID_KEY_PASSWORD` | 키 비밀번호(키스토어와 동일) |

등록:

```bash
base64 -w0 release.p12 | gh secret set ANDROID_KEYSTORE_B64 -R netgamer/dragon-survivor
gh secret set ANDROID_KEYSTORE_PASSWORD -R netgamer/dragon-survivor
gh secret set ANDROID_KEY_ALIAS -R netgamer/dragon-survivor
gh secret set ANDROID_KEY_PASSWORD -R netgamer/dragon-survivor
```

로컬에서 서명 빌드하려면 `android/keystore.properties`(`storeFile=release.p12`,
`storeType=pkcs12`, `storePassword`, `keyAlias`, `keyPassword`)와 키스토어 파일을 두고
`cd android && ./gradlew bundleRelease assembleRelease` 를 실행합니다.

## 구조

```
src/
  main.js            화면 전환, 홈/강화(드래곤별 대상·전환 바)/뽑기/도감, 전투 UI, 저장 연동
  meta.js            골드·젬·드래곤별 강화/레벨(전투 XP)·드래곤·스테이지 진행·기록 localStorage 저장
  dragon.js          알 → 6파츠 부화 로직(80% 속성 친화)
  dragon3d.js        ★ 파츠/속성/등급 → 절차적 Three.js 드래곤(날개 애니메이션·오라 파티클)
  dragon-compose.js  카드 초상화 합성(조명 패스)
  dragon-aura.js     카드 위 라이브 오라 캔버스
  dragon-thumb.js    도감 썸네일 베이크
  roulette.js        3D 카드 룰렛
  game/
    arena.js         ★ Three.js 아레나(인스턴싱·자동공격·스킬·다중 보스 AI·젬·HUD·조이스틱)
    stages.js        6대 던전 정의(팔레트·프롭·몹 로스터·보스 로스터·1.5배 주기 스케일·난이도·보상)
    dressing.js      던전별 프롭·바닥 패치(패밀리당 InstancedMesh 1개, 던전 전환은 count/색만)
    bossMoves.js     보스별 공격 패턴 데이터(예고·모션·피해·쿨다운)
    enemies3d.js     몬스터·보스 지오메트리(구운 CC0 정적 메시 + 보스 스키닝 리그)
    models/          빌드 산출물: mob-geo.js(압축 정적 메시) · boss/*.glb(meshopt, 3클립)
    vfx.js           트레일·충격파·바닥 텔레그래프 풀
    skillfx.js       ★ 속성 스킬 연출(마법진·방사 광선·충격파·결정/불기둥·파편·낙뢰 풀링)
    stats.js         드래곤 × 파츠 × 그 드래곤의 강화 × 레벨 → 전투 스탯
    upgrades.js      레벨업 카드 풀·XP 곡선
  audio.js           WebAudio 신스 SFX
  toss/ads.js        앱인토스 리워드 광고 래퍼(load/show·프리로드·보상 게이팅)
apps-in-toss.config.ts  앱인토스 미니앱 설정(appName: dragon-survivor)
public/parts/        6레이어 × 12파츠 아트(144 webp)
tools/               테스트·스크린샷·진단 스크립트
```

## 저장 데이터

`localStorage` 키 하나(`dragon-survivor.save.v1`)에 골드, 젬, **드래곤별 강화 레벨**(`dragonUpgrades[dragonId]`), 부화한 드래곤 목록(각자의 전투 경험치 `xp`), 출격 드래곤, 최고 기록, 뽑기 횟수를 저장합니다.
예전 세이브의 공용 `perms`는 로드 시 현재 출격 드래곤의 강화로 **한 번만** 이관되고, 다른 드래곤은 0부터 시작합니다.

## 크레딧

- 6파츠 드래곤 아트와 4단계 등급 카드 시스템: `projects/egg-gacha`에서 검증된 모듈/에셋을 이식했습니다.
- 몬스터·보스·프롭 3D: **CC0 1.0** — Quaternius(Ultimate Monsters · LowPoly Dinosaurs 제외 · Nature · Modular Dungeon),
  KayKit(Adventurers · Skeletons, Kay Lousberg). 상업 사용·수정·재배포 제한 없음.
  원본 GLB와 라이선스 표기는 `assets-candidates/`, 굽는 파이프라인은 `work/models/`에 있습니다.
- 사운드: Web Audio API 실시간 합성(외부 음원 없음).

## 6대 던전 (2026-12-10)

30레벨 단위로 던전이 바뀌고 181레벨부터 다시 숲속으로 순환합니다. 스크린샷은 `shots/dungeon-6biomes/`에 있습니다.

| 던전 | 레벨 | 바닥·프롭 | 보스 |
| --- | --- | --- | --- |
| 🌲 숲속 던전 | 1~30 | 이끼 바닥, 나무·덤불·풀·통나무·이끼 바위·발광 포자 | 고블린 대왕 · 숲 거미 여왕 |
| 🪨 돌산의 던전 | 31~60 | 회색 암반, 자갈·바위 기둥·부서진 기둥·해골·수정 | 바위 거신 · 폭풍 와이번 · 천둥 그리핀 |
| ⚙️ 강철의 던전 | 61~90 | 철판 그레이트, 톱니·상자·통·횃불·가시 | 강철 타이탄 · 해골 기사 |
| ❄️ 얼음 던전 | 91~120 | 빙판·눈 패치, 눈 덮인 소나무·고사목·얼음 수정 | 서리 리치 · 빙하 드래곤 |
| ⛏️ 지하 금광 동굴 | 121~150 | 금가루 바닥, 광산 레일·금화 더미·석상·수정 | 황금 골렘 킹 · 스콜피온 킹 · 심연의 히드라 |
| 🔥 불의 던전 | 151~180 | 흑요석·용암 균열, 불씨 구덩이·흑요석 파편·재 | 용암 군주 · 공허 드래곤 로드 |

### 몹·보스 에셋 파이프라인

```
python3 work/models/bake_run.py     # 원본 GLB → work/models/out (정적 메시 JSON + 보스 GLB)
python3 work/models/assemble.py     # → src/game/models/mob-geo.js · src/game/models/boss/*.glb
python3 tools/dungeon-final-shots.py  # 6개 던전 인게임 스크린샷
```

- **일반 몹**: 스키닝을 포기하고 **Idle 첫 프레임 포즈를 정적 메시로 병합**(KHR_mesh_quantization 역양자화 →
  스킨드 바인드 포즈 추출 → 정점 클러스터링 감축)한 뒤 Int16/Int8/Uint8로 양자화합니다.
  게임에서는 지금까지처럼 **종류당 InstancedMesh 1개**로 그려, 300마리 웨이브에서도 드로우콜이 늘지 않습니다.
- **보스**: 스키닝 유지. 쓰는 클립 3개(Idle/Walk/Attack)만 남기고 텍스처를 256px로 줄인 뒤
  glTF Transform(meshopt)로 압축합니다 → 7종 합계 859KB. 보스 등장 전에 미리 받아 두고, 도착 전에는
  절차적 폴백 모델이 대신 서 있습니다.
- **프롭**: 같은 방식으로 구운 정적 메시를 패밀리별 InstancedMesh로 그리고, 던전 전환은 `count`와 색만 바꿉니다.
- **용량**: `mob-geo.js` 815KB + 보스 GLB 859KB. `dist/` 9.8MB, JS 청크 1.87MB.
- **성능(소프트웨어 WebGL 측정)**: 303마리 · 117 draw calls · 394k triangles · cpu p50 3.7ms(1/60 update+render).
