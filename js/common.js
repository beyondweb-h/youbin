$(document).ready(function(){
  // 변수 선언
  const body = "body";
  let viewportH, viewportW; 
  const mainMenu = ".depth1";
  const subMenu = ".depth2";
  let speed = 300;
  // 사이트맵, 모바일 gnb구현
  const sitemap = ".sitemap";
  const familySite = ".family-site";
  const smBtn = ".sitemap-btn";
  const fmBtn = ".family-btn";
  const closeBtn = ".close-btn";
  const smMainMenu = ".sm-depth1 > a";
  const smSubMenu = ".sm-depth2";


  // 반응형 구현(뷰포트를 반응시킬때 구현시키는)
  rwd();
  $(window).resize(function(){ //창의 크기가 조절이 되면 
    rwd(); //만든 함수를 넣어서 돌린다! = 함수를 만들어서 돌린다! > 함수를 두번 쓰는 대신 변수는 한번만 써도 됨!! > 스크립트가 문법이 짧아짐!! 
    smReset();
  }); 

  //언어선택 : 언어 선택 버튼을 클릭하면(Trigger) 언어리스트가 슬라이드(Toggle)
  $(".lang-btn").click(function(){
    $(this).next().slideToggle(speed);
  });
  // PC GNB구현 : .depth1에 마우스가 진입하면 .depth2가 슬라이드다운
  $(mainMenu).mouseenter(function(){
    $(this).children(subMenu).stop().slideDown(speed);
  });
  $(mainMenu).mouseleave(function(){
    $(this).children(subMenu).stop().slideUp(speed);
  });

  // 메인메뉴 버튼을 클릭하면  
  $(smMainMenu).click(function(){
    if(!$(body).hasClass("pc")) { // pc에서는 구현되면 안되어야 함 > if문을 써서 pc가 아닐때(!)를 넣기 /클릭 한 후에 검사를 해야 해서 안에 들어가야함 = 바디가 pc라는 클래스를 가지고 있는게 아니라면 아래가 실행된다.
      $(this).parent().siblings().find(smSubMenu).slideUp(300);
      $(this).next().slideToggle(300);
    }
  });
  
  // 사이트맵 버튼 클릭하면
  $(smBtn).click(function(){
    $(body).addClass("fixed");
    $(sitemap).addClass("active");
  });

  // 패밀리사이트 버튼 클릭
  $(fmBtn).click(function(){
    $(body).addClass("fixed");
    $(familySite).addClass("active");
  });
  
  // 닫기버튼 클릭
  $(closeBtn).click(function(){
    $(body).removeClass("fixed");
    $(this).parent().removeClass("active");
  });

  // 함수 선언 
  function rwd(){ //함수가 rwd라고 선언한거 
    viewportW = window.innerWidth;  // 위에서 변수를 한번 만든걸 대입할곳에서 한번 더 업데이트를 해줘야
    viewportH = window.innerHeight;
    // console.log(viewportW, viewportH);  // 콘솔창에서 조절될때마다 뷰포트 사이즈를 알려줌
    if(viewportW < 768) { //위에서만 적으면 새고를 계속 해줘야함 / 창 크기를 리사이즈 할때마다 띄울거면 여기에 복붙해줘야함 
      $(body).removeClass("tb pc").addClass("mo"); // add만 넣으면 액션 실행만 넣는거라 콘솔창에 3개가 다 들어가버림 (날릴거를 콕 찝어서 리무브로 넣어줘야함)
    } else if(viewportW >= 768 && viewportW < 1280){
      $(body).removeClass("mo pc").addClass("tb");
    } else { 
      $(body).removeClass("mo tb").addClass("pc");
    } // 여기까지가 반응형 만들때 기본 밑작업..
  }

  function smReset() {  // 뷰포트 사이즈를 리사이즈 할때마다 서브메뉴의 스타일을 없엔다. (리셋한다.)
    $(smSubMenu).attr("style", "")  //어트리뷰트 = 클래스나 id에 붙는 속성 ... 이것도 기억 못하면 면접을 어떻게 볼거냐니 .. 자꾸 저렇게 말씀하시면 자신감 잃어서 더 못보지 ...
  }
});