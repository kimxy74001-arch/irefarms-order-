# 이레팜스 4인 통합 링크판

김수연·전영수·한주헌·한호헌 4인이 쓰는 이레팜스·알보숑 통합 링크 허브입니다.
`index.html` 한 장짜리 정적 페이지이며, GitHub Pages로 배포됩니다.

- 공개 주소: **https://kimxy74001-arch.github.io/irefarms-order-/hub/**
- 이 페이지는 `irefarms-order-` 저장소의 `gh-pages` 브랜치 안 `hub/` 폴더에 있습니다.
  손님용 주문 페이지(`/`의 `index.html`)와 공식 홈페이지(`/site/`)는 건드리지 않습니다.

## 구성 (2026-12-12 — 손님용 1개 · 관리자용 9개)

첫 화면에 **직원용 입장 코드**를 먼저 넣습니다. 코드를 통과하면 카드 10개가 한 화면에 나옵니다.

| 구분 | 카드 | 주소 |
| --- | --- | --- |
| 손님용 1 | 이레팜스 공식 홈페이지 | `https://kimxy74001-arch.github.io/irefarms-order-/site/` |
| 관리자 1 | 주문·배달 등록 (4인 주문·배달판) | Apps Script `/exec` |
| 관리자 2 · 자동 입장 | 이레팜스 홈페이지 관리자 | `/site/admin.html` (`data-hub-admin="1"`) |
| 관리자 3 | 우리동네주문서 판매자센터 | `https://woori09.kr/signin/email` |
| 관리자 4 | 이레팜스 자료·문자 보관함 | Apps Script `/exec` |
| 관리자 5 | 4인 주문·배달판 — 재고 | `…/exec?tab=stock` |
| 관리자 6 | 4인 주문·배달판 — 거래처·납품 | `…/exec?tab=clients` |
| 관리자 7 | 매입·매출 자동 장부 | Apps Script `/exec` |
| 관리자 8 | 고객주문 구글 시트 | Google Sheets |
| 관리자 9 | 알보숑 홈페이지 (단골 링크용) + 🔐 알보숑 세일 관리자 | Muse 공유 주소 / `/site/albosyong.html#admin` (`data-hub-admin="1"`) |

## 입장 코드와 관리자 자동 입장 (2026-12-11 ~)

- 코드는 소스에 넣지 않고 **SHA-256 해시 한 줄**(`CODE_SHA256`)만 둡니다.
  통과하면 이 탭에서만 기억(`sessionStorage: irefarms_hub_pass_v1`) — 새로고침해도 다시 묻지 않고, 탭을 닫으면 다시 잠깁니다.
- `a[data-hub-admin]` 링크를 누르면 **90초 1회용 표**(`localStorage: irefarms_hub_admin_ticket_v1`)를 남기고 새 탭으로 넘깁니다.
  관리자 화면(`site/admin.html`, `site/albosyong.html`)은 그 표나 같은 탭의 `sessionStorage` 코드를 읽자마자 지우고
  `adminLogin` 으로 바로 들어갑니다. **주소를 직접 치고 들어오면 예전처럼 이름·비밀번호 창이 뜹니다.**
- 서버가 코드를 거부하면(비밀번호를 바꿈) 비밀번호 창으로 돌아가고, 거부된 허브 코드는 지웁니다.
- 코드·관리자 비밀번호를 바꿀 때: 허브는 `CODE_SHA256` 한 줄, 관리자는 `site/admin.html`·`site/albosyong.html`의 설정 탭에서 바꾸고
  같은 값으로 맞춥니다(설정에서 바꾸면 그 탭의 허브 코드도 새 값으로 맞춰집니다).

## 고칠 때

- 주소·이름을 바꿀 때는 `index.html`의 해당 `article.item`에서 `data-copy`, `href`, 보이는 주소(`.iurl`) 세 곳을 같이 고칩니다.
- 구성을 늘리거나 줄이면 `hsub`·`ghead.admin`·맨 아래 `hint`("총 N개")와 `<meta name="description">`도 같이 맞춥니다.
- 관리자용 카드에는 `📋 주소 복사`를 두지 않습니다(손님에게 잘못 보내지 않도록). 단골용 알보숑 카드만 복사 버튼이 있고,
  🔐 관리자 버튼은 `data-hub-admin="1"` 로 허브에서만 자동 입장됩니다.

> 이 페이지에는 관리자 주소가 들어 있고 입장 코드로 잠겨 있습니다. 주소를 아는 사람에게도 코드를 알려 주지 마세요.
> 검색 노출을 막기 위해 `noindex`를 넣어 두었습니다.
