// 각 단계별 데이터를 객체 형태로 저장합니다.
const stepData = {
  1: {
    title: '1단계 페이지 상단 오른쪽 "내 메뉴"를 클릭한다',
    desc: '네이버 블로그 메인 화면 우측 상단에 있는 프로필 옆 "내 메뉴" 버튼을 찾아 클릭해 주세요.',
    imgSrc: '1.png' // 1단계 캡처 이미지 파일명
  },
  2: {
    title: '2단계 "글쓰기"를 클릭한다',
    desc: '펼쳐진 메뉴 중에서 연필 모양 아이콘이나 "글쓰기" 글자를 클릭해 주세요.',
    imgSrc: '2.png'
  },
  3: {
    title: '3단계 "글쓰기" 페이지로 이동 후 글을 작성한다',
    desc: '제목을 입력하고, 아래 넓은 빈 공간을 클릭하여 올리고 싶은 내용과 사진을 자유롭게 작성해 주세요.',
    imgSrc: '3.png'
  },
  4: {
    title: '4단계 오른쪽 상단 위 초록색 버튼인 "발행"을 클릭한다',
    desc: '글 작성이 완료되면 화면 맨 위 오른쪽에 있는 초록색 "발행" 버튼을 눌러주세요.',
    imgSrc: '4.png'
  },
  5: {
    title: '5단계 "카테고리"를 선택한다',
    desc: '발행 설정 창이 뜨면, 이 글이 들어갈 적절한 카테고리(게시판)를 선택해 주세요.',
    imgSrc: '5.png'
  },
  6: {
    title: '6단계 "태그 편집" 란에 단어 작성 후 엔터 또는 스페이스바를 누른다',
    desc: '검색이 잘 되도록 태그를 적어주세요. 갯수 제한은 30개.<br>(예시- 대상힐스 / 창원힐스테이트 / 힐스테이트창원더퍼스트 / 대상힐스전세 / 34평 /귀한전세 / 귀한매물 등등)',
    imgSrc: '5.png'
  },
  7: {
    title: '7단계 "발행" 이라는 버튼을 클릭한다',
    desc: '모든 설정을 마쳤다면, 창 맨 아래에 있는 최종 "발행" 버튼을 클릭합니다.',
    imgSrc: '7.png'
  },
  8: {
    title: '8단계 게시물 올리기 성공!',
    desc: '게시물이 잘 올라갔는지 블로그 홈으로 돌아가서 확인해 보세요. 고생하셨습니다!',
    imgSrc: '8.png'
  }
};

const listItems = document.querySelectorAll('#step-list li');
const stepTitle = document.getElementById('step-title');
const stepDesc = document.getElementById('step-desc');
const stepImage = document.getElementById('step-image');

listItems.forEach(item => {
  item.addEventListener('click', function() {
    // 1. 기존 활성화된 메뉴의 스타일 제거
    listItems.forEach(li => li.classList.remove('active'));
    
    // 2. 클릭한 메뉴에 활성화 스타일 추가
    this.classList.add('active');
    
    // 3. 클릭한 단계의 번호 가져오기
    const stepNumber = this.getAttribute('data-step');
    const data = stepData[stepNumber];
    
    // 4. 오른쪽 패널의 내용 업데이트
    stepTitle.innerHTML = data.title;
    stepDesc.innerHTML = data.desc;
    stepImage.src = data.imgSrc;
  });
});