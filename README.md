# DBC 나만의 노트 만들기

Q&A / 넛츠 앤 볼츠 / 텐코아 영상 모음. 정적 사이트(GitHub Pages)이고, 데이터는 `data/videos.json` 하나입니다.

영상 추가: `videos` 배열에 `{id, url, type(watch|live), post_date, title, channel, duration(초), upload_date, category}` 항목을 넣으면 됩니다. `category`는 `categories`에 있는 값이어야 합니다.

표시 순서: 각 영상의 `order`(숫자, 작을수록 위)를 따릅니다. `order`가 없는 영상은 그 뒤에 업로드일 최신순으로 붙습니다.
- 넛츠 앤 볼츠: 박주희 리더 2개(2026-03-14, 2026-01-08)가 맨 위, 나머지는 DBC 차수 최신순(같은 달이면 3주차가 2주차보다 위).
- Q&A, 텐코아: 최신순.
