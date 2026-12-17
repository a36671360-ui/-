Inoue Seita Figma 기반 웹사이트

실행 방법
1. 이 폴더(seita-inoue.zip)를 압축 해제합니다.
2. VS Code에서 'seita-inoue' 폴더를 엽니다.
3. Live Server가 설치되어 있다면 index.html을 열고 오른쪽 아래 'Go Live'를 누릅니다.
   (또는 index.html 파일을 브라우저로 바로 여셔도 동일하게 동작합니다.)
4. 상단 바의 HOME, WHO?, Highlight, END 메뉴를 클릭해 각 섹션 이동을 확인합니다.

파일
- index.html : 페이지 구조 (상단 바 및 1번~6번 탭 섹션)
- style.css  : 레이아웃, 상단 바 고정, 메뉴 클릭 영역 좌표 및 이미지 배치 스타일
- script.js  : 상단 바 높이를 반영한 메뉴 클릭 시 부드러운 스크롤 이동 처리
- img/       : 전달받은 원본 Figma PDF를 디자인 변경 없이 변환한 고해상도 이미지

이미지 및 디자인
전달받은 Figma PDF 원본(상단 바 + 1번~6번 탭)의 디자인과 비율을 변경하지 않고 그대로 반영했습니다.
상단 바(bar.png)의 SEITA, HOME, WHO?, Highlight, END 버튼 위치에 맞춰 투명 링크 영역을 배치하여
원본 디자인을 유지한 채 각 탭으로 바로 이동할 수 있도록 구성했습니다.
