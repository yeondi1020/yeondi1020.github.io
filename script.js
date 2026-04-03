// 페이지가 완전히 로드된 후 스크립트를 실행합니다.
document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. 스크롤 애니메이션 기능 ---
    // 초보자 설명: 'fade-in' 클래스를 가진 요소들을 찾아두었다가, 화면에 등장하면 'show' 클래스를 붙여서 보이게 만듭니다.
    
    const fadeElements = document.querySelectorAll('.fade-in');

    // 스크롤 감시자(Observer) 설정
    const observerOptions = {
        root: null,          // 화면 전체를 기준으로 설정합니다.
        rootMargin: '0px',
        threshold: 0.15      // 요소가 화면에 약 15% 정도 보였을 때 애니메이션이 시작됩니다.
    };

    const targetObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 화면에 요소가 나타난 경우
            if (entry.isIntersecting) {
                entry.target.classList.add('show'); // CSS에 정의해둔 show 효과 적용
                observer.unobserve(entry.target);   // 한 번 나타난 요소는 다시 감시하지 않습니다. (효율성)
            }
        });
    }, observerOptions);

    // 찾아둔 투명한(.fade-in) 요소 각각에 감시자를 붙여줍니다.
    fadeElements.forEach(el => {
        targetObserver.observe(el);
    });

    // --- 2. 스크롤에 따른 내비게이션 바 부드러운 처리 ---
    // (현재 CSS의 backdrop-filter 등으로 이미 예쁘게 되어있으나, 
    // 나중에 스크롤 양에 따라 변경하고 싶다면 이곳에 코드를 추가하면 됩니다.)
});
