# Why They Stall 설계안

2026-12-22 작성, 12-23 갱신 · 10개 항목과 `/check`, `/about`을 공개함

## 1. 무엇을 만드나

UI 문제가 왜 생기는지, 원인을 직접 움직여 보며 이해하는 영어 사이트.

> See why an interface problem happens by changing its cause, and learn how far the evidence goes.

- **독자:** 앱과 웹을 만드는 해외 개발자, 디자이너
- **나에게 쓸모:** 내 앱을 점검하는 체크리스트로 쓴다
- **첫 버전에서 뺀 것:** 한국어판, 계정, 댓글, 뉴스레터, 유료 기능

### 기존 사이트와 다른 점

직접 해 보는 UX 법칙 데모, 전후 비교, 법칙 목록은 이미 있다. 이 사이트는 아래 셋을 한데 묶는 것으로 차별화한다.

1. 결과만 비교하지 않고 원인을 조절하는 애니메이션
2. 근거의 강도와 한계를 항목마다 표시
3. 법칙 이름이 아니라 "They quit partway" 같은 문제로 찾기

경쟁 사이트는 소개 글과 텍스트만 확인했다. 프로토타입 전에 데모를 직접 써 본다.

## 2. 화면 구성

| 주소 | 내용 |
|---|---|
| `/` | 문제 목록. 카드 없이 한 줄씩, 옆에 원칙 이름 |
| `/<problem>` | 항목 하나. 애니메이션과 설명 |
| `/check` | 모든 항목의 점검 질문. Markdown으로 복사 가능 |
| `/about` | 근거 등급 기준, 출처 확인 방법, 정정 이력 |

## 3. 핵심 상호작용: 원인 움직이기

슬라이더 하나가 원인 하나를 바꾼다. 응답 시간 항목이라면 지연 시간이다. 위쪽의 가상 앱 화면과 아래쪽의 원리 그림이 함께 변한다.

- **재생:** 화면에 들어오면 5초 이내로 한 번 재생하고, 의미 있는 장면에서 멈춘다. 되감아 볼 수 있다. 반복과 소리는 없다.
- **움직임의 기준:** 움직임을 빼도 원인이 똑같이 이해되면 정지 그림을 쓴다.
- **정직함:** 모든 데모에 "Illustration, not evidence"를 붙인다. 독자의 결과를 증거처럼 보여 주지 않는다. 지어낸 값은 지어냈다고 적는다.
- **모션 줄이기 설정:** 자동 재생하지 않고 설명이 달린 정지 장면 3개를 보여 준다.
- **키보드:** 기본 버튼과 슬라이더를 쓰고, 값이 바뀌면 텍스트 설명도 바뀐다.
- **모바일:** 너비 360px 기준, 터치 영역 44px 이상. 세로 스크롤을 가로채지 않는다.
- **JavaScript 꺼짐:** 정지 장면과 본문이 남는다.

## 4. 항목 구성

1. 문제 (제목), 그 아래 원칙 이름
2. 한 문장 답
3. 데모
4. 왜 생기나
5. 앱과 웹에서 어떻게 하나
6. 적용 예시: 가상 앱 화면의 수정 전후. 성과 수치는 지어내지 않는다
7. 근거: 등급, 핵심 연구, 흔한 오해
8. 쓰면 안 될 때, 그리고 조종이 되는 선
9. 점검 질문 하나
10. 출처와 확인 날짜

### 근거 등급

| 등급 | 뜻 |
|---|---|
| Strong | 여러 번 재현됐고 방향이 일관됨 |
| Conditional | 효과는 있지만 알려진 조건에 좌우됨 |
| Mixed | 연구나 메타분석끼리 엇갈림 |
| Thin | 연구가 적거나 범위가 좁음 |

등급 옆에 `Tested in interfaces`(UI에서 검증됨) 또는 `Extended to interfaces`(UI로 확장한 해석)를 적는다. 배지가 아니라 글로 쓴다.

## 5. 첫 버전: 10개 항목

**처음 8개 항목 모두 2026-12-22에 원문과 대조해 확인했다.** 나머지 6개 항목의 결정은 [docs/six-entries.md](docs/six-entries.md)에 있다.

| 문제 | 원칙 | 애니메이션 | 등급 | 확인할 것 |
|---|---|---|---|---|
| It feels slow | 응답 시간 | 지연을 늘리면 행동과 결과가 멀어진다 | Conditional | 400ms 기준은 원문에 없음(12-22 확인). Doherty & Thadhani 1982 |
| They stall at a choice | 선택 과부하 | 따져 볼 차이가 늘면 1등으로 오는 선택지가 달라진다 (선택지 수는 그대로) | Mixed | Iyengar & Lepper 2000, Scheibehenne 2010, Chernev 2015. 힉의 법칙과 구분 |
| They miss the control | 터치 정확도 | 버튼 높이가 줄면 버튼 밖으로 나가는 탭의 몫(모형 곡선)이 늘어난다 | Strong. Tested in interfaces | Yamanaka & Usuba 2020의 터치 모형과 관찰 적중률. 피츠의 법칙은 원칙에서 빼고 흔한 오해에만 둔다. 2–10mm, 앉은 학생 12명의 검지 |
| It isn't clear what belongs together | 근접성 | 이름표와 자기 날짜의 간격을 바꾸면 이름표가 두 날짜 사이를 옮겨 간다 (날짜는 고정) | Strong. Extended to interfaces | 주장은 지각에 한정. 양식에서 잘못 짝지은 횟수를 센 연구는 못 찾음. Penzo의 짝짓기 결과 |
| They didn't notice the change | 변화맹 | 새 화면 앞의 빈 화면(없음, 0.1초, 0.5초) 동안 같은 흰 배경에서 내용이 한 번 사라진다 | Strong. Tested in interfaces | Head 2015(동료 심사 없는 석사 논문), Davies & Beeharee는 2차 설명만. 번쩍임 안전과 테스트 |
| They forget between screens | 작업 기억 | 화면 A에서 B로 옮길 세부 정보가 늘면 기억에만 담아야 하는 것이 늘어난다 (빠지는 것은 그리지 않는다) | Strong. Extended to interfaces | 7±2는 메뉴 개수 제한이 아니고, 4도 7도 인터페이스 한계가 아님 |
| They accept what's preset | 기본값 | 미리 고른 답을 바꾸면 똑같이 Save를 눌러도 기록이 달라진다 (사람이 편을 바꾸는 그림은 없음) | Conditional. Tested in interfaces | 장기기증 수치(Johnson & Goldstein 2003, 2023 재현)는 근거에만. 기록과 실행은 다름 |
| They quit partway | 진행 피드백 | 절반 지점의 진행 막대 값이 바뀌면 같은 속도의 질문에도 막대가 느리게 가다가 끝에 몰린다 | Conditional. Tested in interfaces | Conrad의 이탈률, Villar의 느린 시작 결과. 근거는 긴 설문이며 가입·결제가 아님. 세차장 수치는 원문 전에는 싣지 않음 |
| They click through the warning | 습관화 | 앞서 지나간 똑같은 모양의 대화상자(1, 3, 20개)가 늘면 내용이 다른 마지막 대화상자 앞의 줄이 길어진다 (달라진 줄은 늘 하나) (손가락, 버튼 누름, 결과는 없음) | Conditional. Tested in interfaces | Bravo-Lillo 2014. 뚜렷한 하락은 20에서만. 인공적인 온라인 과제. 87/55/76 현장 수치는 MIS Quarterly 2018을 읽기 전에는 초안으로 밝히거나 뺀다 |
| It isn't clear what's tappable | 기표 | 컨트롤의 가장자리(없음, 윤곽선, 채움)만 바뀐다. 재생 없이 슬라이더만 | Thin. Tested in interfaces | Lücken 2015(332명). 다른 버튼과 비교한 선택이며, WCAG는 보이는 경계를 요구하지 않음 |

추가 후보 6개는 2026-12-22에 원문을 확인했고, [docs/second-batch.md](docs/second-batch.md)의 안을 같은 날 승인받았다.

- **만든다:** 경고 습관화(근거가 더 낫다), 누를 수 있는지 알아보기(고치기 싸고 모든 앱에 해당한다)
- **보류:** 위치 편향(데모가 더하는 것이 적다), 앵커링(원인을 분리한 근거가 없다)
- **뺀다:** 피크엔드(가까운 인터페이스 연구를 초록만 읽었다), 배너 맹시(슬라이더의 위치들을 가른 근거가 없다)

자이가르닉 효과는 근거 논란이 있어 뒤로 미룬다.

## 6. 콘텐츠 원칙

- 원문을 읽기 전에는 항목을 공개하지 않는다. 등급을 정한 뒤에 애니메이션을 만든다.
- 스터디 페이지, Laws of UX, Growth.Design의 문장, 선별, 분류를 가져오지 않는다. Laws of UX는 CC BY-NC-ND라 수정해서 쓸 수 없다.
- 항목마다 설득과 조종의 경계를 적는다.
- 예시 화면은 모두 가상 앱이고 `Fictional app`이라고 표시한다. 내 앱이나 다른 회사의 이름, 화면을 쓰지 않는다.
- 10개 항목이 같은 가상 앱 하나를 함께 쓴다. 독자가 매번 새 화면을 익히지 않아도 되고, 만들 화면도 줄어든다.

## 7. 디자인 방향

- 한 단 구성. 글자 크기, 여백, 가는 구분선으로 위계를 만들고 옅은 배경색은 하나만 쓴다.
- 카드 격자, 그라데이션, 배지, 이모지 제목을 쓰지 않는다.
- 색은 애니메이션에서 원인을 가리킬 때 주로 쓴다.

## 8. 기술

- **사이트:** Astro, TypeScript, 정적 페이지. 서버와 CMS 없음
- **애니메이션:** 라이브러리 없이 SVG/DOM 모듈과 공용 플레이어. 화면 근처에 왔을 때 불러온다
- **글:** MDX. 등급, 한계, 점검 질문, 출처, 확인 날짜 중 하나라도 없으면 빌드 실패. 출처의 확인 수준이 `Relevant sections read`면 읽은 부분(`sections`)도 필수
- **분석:** 쿠키 없는 합산 통계. 페이지뷰, 데모 사용, 체크리스트 복사만 센다

```ts
interface Demo {
  durationMs: number;
  imageLabel: string;
  note: string;
  cause: { label: string; min: number; max: number; step: number; initial: number;
           format(value: number): string;   // 화면 표시: "2.0 s" | "4"
           speak(value: number): string };  // aria-valuetext: "2.0 seconds" | "1 difference"
  stills: { t: number; value: number; caption: string }[];
  describe(value: number): string;
  onChange(value: number): { showAt: number; playFrom: number };
  svg(t: number, value: number): string;
}

// src/demos/index.ts: 키는 항목 id, 항목마다 자기 데모만 불러온다
const demos: Record<string, () => Promise<Demo>>;
```

`svg`는 같은 입력에 항상 같은 장면을 그린다. 내부 시계와 무작위 값을 쓰지 않는다. 그래서 같은 모듈로 페이지, 정지 장면, 홍보용 MP4를 모두 만들 수 있다.

### 테스트

- 어떤 순서로 이동해도 같은 `(t, value)`는 같은 장면
- 모션 줄이기 설정에서 자동 재생 없음
- 모든 기능을 키보드로 사용 가능
- 360px에서 가로 넘침 없음
- JavaScript 없이도 내용이 남음

## 9. 만드는 순서

1. **만든 두 페이지의 글을 고친다.** 확인된 오류가 있다.
2. **"They miss the control".** 근거가 탄탄하고 움직임이 분명하며 위험이 낮다.
3. **"They quit partway".** 움직임의 효과가 가장 크다.
4. **"They forget between screens".** 두 화면 전환과 시간에 따른 줄 그림을 만든다.
5. **"They didn't notice the change".** 그 줄 그림을 다시 쓰고, 가장 조심해서 만든다.
6. **"It isn't clear what belongs together".**
7. **"They accept what's preset".** 6번과 7번은 재생의 근거가 가장 약하다. 그때까지 만든 항목 4개와 비교해 판단한다.
8. `/check`, 공개 순으로 진행한다.

판단은 내가 직접 써 보고 한다. 다른 사람을 모아 테스트하지 않는다.

**계속할 조건:** 애니메이션으로 원인이 드러나고, 내 앱에서 고칠 점이 하나 이상 나온다.

**방향을 바꿀 조건:** 움직임을 빼고 정지 그림만 봐도 똑같이 이해된다.

## 10. 공개 90일 뒤 목표

업계 기준이 아니라 임의로 정한 목표다.

- 운영 중인 내 앱을 모두 점검하고 5가지를 고친다
- 항목 조회의 30%에서 데모를 사용한다
- 다른 사이트나 뉴스레터 10곳이 링크한다

## 11. 가장 큰 위험

잘 만든 애니메이션은 약한 연구도 확실해 보이게 만든다. 출처 확인은 이 사이트의 차별점이면서 가장 건너뛰기 쉬운 일이다. 그래서 6번의 공개 조건을 지킨다.

## 12. 결정 기록

- **2026-12-22:** 예시는 가상 화면으로 한다. 내 출시 앱의 이름과 문제 화면은 공개하지 않는다. 내 앱 점검은 `/check`로 따로 하고 결과는 사이트에 싣지 않는다.
- **2026-12-22:** 다른 사람을 모으는 테스트는 하지 않는다. 비교용 페이지도 지웠다.
- **2026-12-22:** 선택 과부하 데모는 선택지 수가 아니라 따져 볼 차이의 수를 움직인다. 선택지 수의 평균 효과가 0에 가깝기 때문이다.
- **2026-12-22:** "They stall at a choice"를 직접 써 보고, 정지 그림보다 움직이는 쪽이 더 잘 이해된다고 판단했다. 추상적인 원칙에도 애니메이션 방식을 유지한다.
- **2026-12-22:** 데모는 사람이 무언가를 잃거나, 그만두거나, 편을 바꾸는 모습을 그리지 않는다. 예외는 터치 분포 곡선 하나이며, 발표된 적합식을 쓴다.
- **2026-12-22:** 사용자가 6개 항목 안([docs/six-entries.md](docs/six-entries.md))을 승인했다.
- **2026-12-22:** "It isn't clear what belongs together"와 "They accept what's preset"에는 재생 없이 슬라이더만 둔다. 슬라이더를 움직이는 것만으로 원인이 이미 보이기 때문이다.
- **2026-12-22:** 사용자가 두 번째 묶음 안([docs/second-batch.md](docs/second-batch.md))을 승인했다. 2개는 만들고 2개는 보류, 2개는 뺀다.
- **2026-12-22:** Thin 등급 항목은 슬라이더의 원인을 직접 바꿔 본 연구가 하나 이상 있을 때만 싣는다.
- **2026-12-23:** `/check`와 `/about`을 로컬에서 만들었다(배포 전). `/about`에는 이 사이트를 AI로 만들었다고 밝힌다.
- **2026-12-23:** 원문을 읽지 못한 출처를 정리했다([docs/research/unread-sources.md](docs/research/unread-sources.md)). 초록만 읽은 연구는 페이지에 그렇게 적은 경우에만 남기고, 나머지는 문장과 출처를 뺐다. 이제 페이지 글의 기준은 `src/content/problems/`의 MDX이고, `docs/`의 제작 명세는 당시 기록이다.
- **2026-12-23:** iPhone 시뮬레이터의 Safari(iOS 27, iOS 26.5)에서 전체 페이지를 확인했다. 오류, 가로 넘침, 44px보다 작은 버튼이 없었고 재생, 슬라이더, 복사가 동작했다(재생과 터치 조작은 iOS 27에서만 확인).
- **2026-12-23:** 사이트 이름을 Why They Stall로 정했다. 주소는 비용이 들지 않는 taejunoh.com의 하위 주소를 우선 검토한다.
- **2026-12-23:** 사용자가 `docs/`를 포함한 GitHub 공개와 배포를 승인했다. 저장소는 `taejunoh/why-they-stall`, 주소는 `whytheystall.taejunoh.com`이고 GitHub Pages로 배포한다. 오류 제보는 GitHub 이슈로 받는다.
