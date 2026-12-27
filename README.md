# 스테이 모시 웰컴 가이드 (Stay Mosi Welcome Guide)

부산 중구 **스테이 모시** 투숙객에게 보내는 웰컴 가이드 웹페이지입니다.
English(기본) · 한국어 · 简体中文(zh-cn) · 繁體中文(zh-tw) · 日本語 5개 언어를 지원합니다. (첫 화면 기본 언어는 영어)

- **가이드 주소 (손님에게 보내는 주소)**: https://mysuee.github.io/stay-mosi-guide/welcome/
- **저장소 주소**: https://github.com/mysuee/stay-mosi-guide

> ⚠️ 이 저장소는 **공개**입니다. 주소만 알면 누구나 볼 수 있으니,
> 도어락 비밀번호·출입 비밀번호·개인정보 같은 민감한 내용은 넣지 마세요.
>
> 🔒 **검색 차단 설정이 되어 있습니다.** 가이드 페이지에는 `noindex, nofollow`가 들어 있고,
> 루트의 `robots.txt`가 검색엔진에 `/welcome/` 폴더를 수집하지 말라고 알려 줍니다.
> (주소를 아는 손님만 열 수 있게 하려는 것이라, 링크를 아는 사람은 여전히 볼 수 있습니다.)

---

## 1. 폴더 구조

```
stay-mosi-guide/
├── .nojekyll        ← GitHub Pages가 파일을 그대로 내보내게 하는 빈 파일 (지우지 마세요)
├── robots.txt       ← 검색엔진에 /welcome/ 수집 금지
├── index.html       ← 루트 빈 안내 페이지 ("STAY MOSI" 한 줄, noindex)
├── README.md        ← 지금 보고 있는 설명서
└── welcome/         ← ★ 실제 웰컴 가이드 (라이브 주소: /stay-mosi-guide/welcome/)
    ├── index.html   ← 가이드 화면 전체 (문구 · 디자인 · 버튼 동작)
    ├── analytics.js ← 방문 · 클릭 통계 설정 파일 (ID를 넣는 곳)
    └── 이미지 25개   ← jpg / png 사진들 (index.html과 같은 폴더에 있어야 함)
```

`welcome/index.html` 하나에 모든 화면이 들어 있고, 사진은 같은 폴더의 파일 이름을 그대로 불러 씁니다.
(사진 파일 이름을 바꾸면 화면에 안 나오니 이름은 그대로 두세요.)

---

## 2. 통계 켜는 법 (딱 한 줄만 고치면 됩니다)

1. GitHub에서 **`welcome/analytics.js`** 파일을 엽니다.
2. 오른쪽 위 **연필 아이콘(Edit this file)** 을 누릅니다.
3. 맨 위 두 줄 중 원하는 것에 ID를 적습니다.

```js
var GA4_ID = "G-XXXXXXXXXX";       // ← 구글 애널리틱스(GA4) 측정 ID
var GOATCOUNTER_CODE = "staymosi"; // ← GoatCounter 사이트 코드 (예: staymosi)
```

4. 오른쪽 위 **Commit changes…** → **Commit changes** 를 누릅니다.
5. 1~2분 뒤 자동으로 반영됩니다. 켜졌는지 보는 법:
   - GA4: 애널리틱스 → **보고서 → 실시간** 에서 접속이 보이면 성공
   - GoatCounter: `https://<사이트 코드>.goatcounter.com` 에서 방문 수 확인

**둘 중 하나만 넣어도 됩니다.** 둘 다 비워 두면 통계는 꺼진 상태이고, 사이트는 평소처럼
동작하며 오류도 나지 않습니다. (아래 `""` 안에 아무것도 없는 게 지금 상태예요.)

### GA4 측정 ID 찾는 곳
analytics.google.com → **관리(Admin)** → 데이터 수집 및 수정 → **데이터 스트림** →
내 웹사이트 클릭 → **측정 ID** (`G-` 로 시작하는 10자리)

### GoatCounter 코드 찾는 곳 (무료·간단)
goatcounter.com 에서 가입 → 사이트 만들기에서 정한 코드(주소 앞부분).
예를 들어 주소가 `staymosi.goatcounter.com` 이면 코드는 `staymosi` 입니다.

---

## 3. 어떤 클릭을 세나요? (이벤트 이름)

`welcome/analytics.js`가 아래 클릭을 자동으로 기록합니다. (따로 손댈 건 없습니다.)

| 이벤트 이름 | 언제 기록되나요 | 함께 남는 값 |
|---|---|---|
| `map_click` | 장소의 지도 버튼을 눌렀을 때 | `place`(장소 이름), `place_idx`(장소 번호), `map`(`naver` 또는 `google`), `category` |
| `copy_address` | **주소 복사** 버튼 | `source` |
| `copy_wifi` | **와이파이 비밀번호 복사** 버튼 | `source` |
| `copy_email` | **이메일 복사** 버튼 | `source` |
| `lang_change` | 언어를 바꿨을 때 | `to`(바꾼 언어 `ko`/`en`/`ja`/`zh-tw`/`zh-cn`), `from_lang`(이전 언어) |
| `filter_click` | 로컬 추천 필터를 눌렀을 때 | `filter`(`all`/`cafe`/`food`/`night`/`conv`/`rain`), `category` |
| `tel_click` | 호스트 **전화하기** 버튼 | `source` |

- 필터의 `night` 는 화면의 **🌙 야경·관광** 버튼입니다. (`category` 값은 `spot`으로 함께 남습니다.)
- **방문 수(페이지 뷰)** 는 ID를 넣으면 GA4 / GoatCounter가 알아서 셉니다.
- GoatCounter에서는 이벤트가 `map_click/naver`, `filter_click/cafe`, `lang_change/en` 처럼
  이름으로 나뉘어 보입니다.

**콘솔에서 직접 확인하는 법** (PC 브라우저에서 F12 → Console):
```js
trackEvent("test_click", { place: "테스트" });
```
오류 없이 지나가면 정상입니다. ID를 넣었다면 GA4 실시간 / GoatCounter에 `test_click` 이 찍힙니다.

---

## 4. 가이드 내용을 고칠 때

- 문구·사진·디자인을 바꾸려면 새 파일을 **`welcome/` 폴더 안**에 덮어쓰고 Commit 합니다.
  (루트의 `index.html`은 건드리지 마세요 — 검색 차단용 빈 안내 페이지입니다.)
- **꼭 지켜야 할 것 네 가지**
  1. `welcome/index.html`의 `<head>`에 있는 `<meta name="robots" content="noindex, nofollow">` 줄을 지우지 마세요.
  2. `welcome/index.html` 아래쪽에 있는 `<script src="analytics.js"></script>` 줄을 지우지 마세요. (통계 연결선)
  3. 루트의 `robots.txt`와 `.nojekyll` 파일을 지우지 마세요.
  4. 루트 `index.html`에서 `/welcome/`으로 가는 링크를 만들지 마세요. (검색에 걸리지 않게 하려는 것)
- 바뀐 내용은 Commit 후 1~2분 안에 가이드 주소에 반영됩니다.
  (브라우저에 예전 화면이 남아 있으면 새로고침을 한 번 더 해보세요.)

---

## 5. 실제로 잘 되는지 확인하는 주소

- 가이드: https://mysuee.github.io/stay-mosi-guide/welcome/
- 저장소: https://github.com/mysuee/stay-mosi-guide
- 배포 설정: 저장소 → **Settings → Pages** 에서 Source가 `main` / `/(root)` 로 되어 있으면 정상입니다.
