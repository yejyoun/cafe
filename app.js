// StudySpot App JavaScript Code

// ----------------------------------------------------
// 1. Mock Data Setup (Default cafes and reviews)
// ----------------------------------------------------
const DEFAULT_CAFES = [
  {
    id: 1,
    name: "어반그레이 스터디카페",
    desc: "신촌역 도보 5분 거리에 위치한 스터디 맞춤형 카페입니다. 전 좌석 콘센트 배치와 백색 소음기 가동으로 최고의 집중 환경을 보장합니다.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
    location: "서울 서대문구 연세로 12 2층",
    hours: "매일 09:00 ~ 23:00",
    tags: {
      outlets: true,
      wifi: true,
      quiet: true,
      seats: "large" // large: 40석 이상, medium: 15~40석, small: 15석 미만
    },
    defaultReviewsCount: 3
  },
  {
    id: 2,
    name: "카페 숲 (Cafe Soop)",
    desc: "대학로의 푸릇푸릇한 식물들로 가득한 힐링 스터디 공간입니다. 잔잔한 로파이 음악과 적당한 일상 소음이 있어 노트북 작업이나 조별 과제에 완벽합니다.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    location: "서울 종로구 대학로8길 15 1층",
    hours: "매일 10:00 ~ 22:00",
    tags: {
      outlets: true,
      wifi: true,
      quiet: false,
      seats: "medium"
    },
    defaultReviewsCount: 2
  },
  {
    id: 3,
    name: "더 콰이어트 테이블",
    desc: "고려대 정문 부근, 완벽한 침묵 속에서 공부하고 싶은 분들을 위한 독서실형 카페입니다. 속삭임 이상의 대화는 제한되어 조용하게 몰입할 수 있습니다.",
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=80",
    location: "서울 성북구 안암로 145 3층",
    hours: "매일 08:00 ~ 24:00",
    tags: {
      outlets: true,
      wifi: true,
      quiet: true,
      seats: "medium"
    },
    defaultReviewsCount: 2
  },
  {
    id: 4,
    name: "아틀리에 85",
    desc: "서울대입구역 부근 샤로수길에 있는 따뜻한 감성의 우드 톤 카페입니다. 맛있는 스페셜티 커피와 부드러운 음악이 함께 있어 가벼운 독서나 글쓰기에 좋습니다.",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80",
    location: "서울 관악구 관악로 168 1층",
    hours: "매일 11:00 ~ 22:00",
    tags: {
      outlets: false,
      wifi: true,
      quiet: false,
      seats: "small"
    },
    defaultReviewsCount: 1
  },
  {
    id: 5,
    name: "코코 워크스페이스",
    desc: "홍대입구역 24시간 운영되는 IT/코딩 스터디 맞춤형 공간입니다. 듀얼 모니터 대여 및 넓은 회의 테이블이 배치되어 조별 프로젝트에 매우 적합합니다.",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80",
    location: "서울 마포구 와우산로 92 4층",
    hours: "연중무휴 24시간 운영",
    tags: {
      outlets: true,
      wifi: true,
      quiet: false,
      seats: "large"
    },
    defaultReviewsCount: 2
  }
];

const DEFAULT_REVIEWS = {
  1: [
    { author: "김서연", rating: 5, text: "조용하고 집중하기 진짜 좋아요! 전 좌석에 개별 콘센트가 있고 의자도 편해서 공부하러 매번 여기만 옵니다.", date: "2026-06-01" },
    { author: "이준호", rating: 4, text: "백색 소음기가 항상 켜져있어서 기분 좋게 공부했습니다. 공간이 널찍해서 쾌적하네요. 강추!", date: "2026-06-08" },
    { author: "박민지", rating: 5, text: "대학가 근처라 시험 기간에는 아침 일찍 안 오면 자리 없어요! 와이파이도 끊김 없이 아주 빠릅니다.", date: "2026-06-12" }
  ],
  2: [
    { author: "최우식", rating: 4, text: "식물이 많아서 공기가 맑고 뷰가 예뻐요. 과제하기에 적당한 배경 음악이 흘러서 덜 지루합니다.", date: "2026-06-05" },
    { author: "정다은", rating: 4, text: "친구랑 같이 노트북으로 조별과제 하려고 방문했습니다. 약간 대화가 가능해서 토론하기 편하고 좋아요.", date: "2026-06-10" }
  ],
  3: [
    { author: "윤현우", rating: 5, text: "조용한 환경이 필요할 때 최고의 선택입니다. 소음에 극도로 민감하신 분들에게 추천해요. 독서실급 침묵입니다.", date: "2026-05-28" },
    { author: "한예슬", rating: 4, text: "사장님이 엄청 친절하시고 인테리어도 예쁩니다. 다만 속삭여서 얘기해야 할 정도로 정말 조용해요.", date: "2026-06-03" }
  ],
  4: [
    { author: "강하늘", rating: 4, text: "우드톤 감성이 너무 예쁘고 조용해요. 커피 향도 너무 좋아서 책 읽으러 자주 갈 것 같아요.", date: "2026-06-14" }
  ],
  5: [
    { author: "임시완", rating: 5, text: "와이파이가 1Gbps 속도로 찍힙니다! 코딩 과제나 개발 스터디 하기에 이만한 장소가 없네요. 24시간이라 밤샘 공부로 딱입니다.", date: "2026-06-07" },
    { author: "배수지", rating: 4, text: "대형 테이블이 많아서 팀플하기 좋습니다. 밤샘 공부하는 대학생들이 엄청 많아요.", date: "2026-06-11" }
  ]
};

// Initialize LocalStorage Data if not present
function initializeData() {
  if (!localStorage.getItem("studyspot_cafes")) {
    localStorage.setItem("studyspot_cafes", JSON.stringify(DEFAULT_CAFES));
  }
  if (!localStorage.getItem("studyspot_reviews")) {
    localStorage.setItem("studyspot_reviews", JSON.stringify(DEFAULT_REVIEWS));
  }
  if (!localStorage.getItem("studyspot_users")) {
    localStorage.setItem("studyspot_users", JSON.stringify([]));
  }
}

// ----------------------------------------------------
// 2. Data Retrieval / Helper Functions
// ----------------------------------------------------
function getCafes() {
  return JSON.parse(localStorage.getItem("studyspot_cafes")) || DEFAULT_CAFES;
}

function saveCafes(cafes) {
  localStorage.setItem("studyspot_cafes", JSON.stringify(cafes));
}

function getReviewsMap() {
  return JSON.parse(localStorage.getItem("studyspot_reviews")) || DEFAULT_REVIEWS;
}

function saveReviewsMap(reviewsMap) {
  localStorage.setItem("studyspot_reviews", JSON.stringify(reviewsMap));
}

function getCafeReviews(cafeId) {
  const reviews = getReviewsMap();
  return reviews[cafeId] || [];
}

// Calculate dynamic average rating and count based on reviews
function getCafeRatingStats(cafeId) {
  const reviews = getCafeReviews(cafeId);
  if (reviews.length === 0) return { avg: 0, count: 0 };
  const sum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
  return {
    avg: (sum / reviews.length).toFixed(1),
    count: reviews.length
  };
}

// ----------------------------------------------------
// 3. User Authentication & Bookmarks
// ----------------------------------------------------
function getCurrentUser() {
  const user = localStorage.getItem("studyspot_session");
  return user ? JSON.parse(user) : null;
}

function getUsers() {
  return JSON.parse(localStorage.getItem("studyspot_users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("studyspot_users", JSON.stringify(users));
}

function signUp(email, password, name) {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    throw new Error("이미 가입된 이메일 주소입니다.");
  }
  const newUser = { email, password, name, bookmarks: [] };
  users.push(newUser);
  saveUsers(users);
  
  // Auto-login after sign-up
  localStorage.setItem("studyspot_session", JSON.stringify({ email, name }));
  return newUser;
}

function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    throw new Error("이메일 또는 비밀번호가 올바르지 않습니다.");
  }
  localStorage.setItem("studyspot_session", JSON.stringify({ email: user.email, name: user.name }));
  return user;
}

function logout() {
  localStorage.removeItem("studyspot_session");
}

// Check and toggle bookmark state for current user
function toggleBookmark(cafeId) {
  const user = getCurrentUser();
  if (!user) {
    throw new Error("로그인이 필요한 기능입니다.");
  }
  
  const users = getUsers();
  const userIndex = users.findIndex(u => u.email === user.email);
  if (userIndex === -1) return false;
  
  if (!users[userIndex].bookmarks) {
    users[userIndex].bookmarks = [];
  }
  
  const bookmarks = users[userIndex].bookmarks;
  const idx = bookmarks.indexOf(cafeId);
  let isBookmarked = false;
  
  if (idx === -1) {
    bookmarks.push(cafeId);
    isBookmarked = true;
  } else {
    bookmarks.splice(idx, 1);
    isBookmarked = false;
  }
  
  saveUsers(users);
  return isBookmarked;
}

function isCafeBookmarked(cafeId) {
  const user = getCurrentUser();
  if (!user) return false;
  const users = getUsers();
  const currentUserObj = users.find(u => u.email === user.email);
  if (!currentUserObj || !currentUserObj.bookmarks) return false;
  return currentUserObj.bookmarks.includes(cafeId);
}

function getUserBookmarks() {
  const user = getCurrentUser();
  if (!user) return [];
  const users = getUsers();
  const currentUserObj = users.find(u => u.email === user.email);
  if (!currentUserObj || !currentUserObj.bookmarks) return [];
  return currentUserObj.bookmarks;
}

// Add review to a cafe
function addCafeReview(cafeId, rating, text) {
  const user = getCurrentUser();
  if (!user) {
    throw new Error("로그인이 필요한 기능입니다.");
  }
  
  const reviewsMap = getReviewsMap();
  if (!reviewsMap[cafeId]) {
    reviewsMap[cafeId] = [];
  }
  
  const newReview = {
    author: user.name,
    rating: parseInt(rating),
    text: text,
    date: new Date().toISOString().split('T')[0]
  };
  
  reviewsMap[cafeId].unshift(newReview); // Add to the top
  saveReviewsMap(reviewsMap);
  return newReview;
}

// ----------------------------------------------------
// 4. View Switching & Routing
// ----------------------------------------------------
const VIEWS = {
  HOME: 'home-view',
  DETAIL: 'detail-view',
  MYPAGE: 'mypage-view'
};

function navigateTo(hash) {
  window.location.hash = hash;
}

function handleRoute() {
  const hash = window.location.hash || '#/';
  
  // Close modals on navigation
  closeAuthModal();
  
  // Scroll to top
  window.scrollTo(0, 0);
  
  if (hash === '#/' || hash === '') {
    switchActiveView(VIEWS.HOME);
    renderHomeView();
  } else if (hash.startsWith('#/cafe/')) {
    const cafeId = parseInt(hash.replace('#/cafe/', ''));
    if (isNaN(cafeId)) {
      navigateTo('#/');
    } else {
      switchActiveView(VIEWS.DETAIL);
      renderDetailView(cafeId);
    }
  } else if (hash === '#/mypage') {
    const user = getCurrentUser();
    if (!user) {
      showToast("마이페이지를 이용하려면 로그인이 필요합니다.", "error");
      navigateTo('#/');
      openAuthModal();
    } else {
      switchActiveView(VIEWS.MYPAGE);
      renderMyPageView();
    }
  } else {
    navigateTo('#/');
  }
}

function switchActiveView(viewId) {
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });
  const targetView = document.getElementById(viewId);
  if (targetView) {
    targetView.classList.add('active');
  }
  
  // Update header navigation active states
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  if (viewId === VIEWS.HOME) {
    document.getElementById('nav-home')?.classList.add('active');
  } else if (viewId === VIEWS.MYPAGE) {
    document.getElementById('nav-mypage')?.classList.add('active');
  }
}

// ----------------------------------------------------
// 5. Toast Notifications
// ----------------------------------------------------
function showToast(message, type = "success") {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icon = type === "success" 
    ? '<i class="fas fa-check-circle"></i>' 
    : '<i class="fas fa-exclamation-circle"></i>';
    
  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);
  
  // Trigger transition
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Auto remove after 3s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// ----------------------------------------------------
// 6. Auth Modal Controls
// ----------------------------------------------------
function openAuthModal(defaultTab = 'login') {
  const modal = document.getElementById('auth-modal');
  modal.classList.add('show');
  switchAuthTab(defaultTab);
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  modal.classList.remove('show');
  
  // Clear inputs
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
  document.getElementById('register-name').value = '';
  document.getElementById('register-email').value = '';
  document.getElementById('register-password').value = '';
}

function switchAuthTab(tab) {
  const tabs = document.querySelectorAll('.modal-tab');
  const forms = document.querySelectorAll('.auth-form');
  
  tabs.forEach(t => t.classList.remove('active'));
  forms.forEach(f => f.classList.remove('active'));
  
  if (tab === 'login') {
    document.getElementById('tab-login').classList.add('active');
    document.getElementById('form-login').classList.add('active');
  } else {
    document.getElementById('tab-register').classList.add('active');
    document.getElementById('form-register').classList.add('active');
  }
}

// Update Header User Profile UI
function renderNav() {
  const user = getCurrentUser();
  const guestNav = document.getElementById('guest-nav');
  const userNav = document.getElementById('user-nav');
  
  if (!user) {
    guestNav.style.display = 'flex';
    userNav.style.display = 'none';
  } else {
    guestNav.style.display = 'none';
    userNav.style.display = 'block';
    
    const userBtn = document.getElementById('user-profile-name-btn');
    const firstChar = user.name.charAt(0);
    userBtn.innerHTML = `<div class="user-avatar">${firstChar}</div> <span>${user.name}</span> <i class="fas fa-chevron-down"></i>`;
  }
}

// ----------------------------------------------------
// 7. Render: Home / Cafe Search & List
// ----------------------------------------------------
let currentFilters = {
  searchQuery: "",
  outlets: false,
  wifi: false,
  quiet: false,
  largeSeats: false
};

let currentSort = "rating"; // rating, reviews, name

function setHomeFilters() {
  const searchInput = document.getElementById('home-search-input');
  if (searchInput) {
    currentFilters.searchQuery = searchInput.value;
  }
  
  currentFilters.outlets = document.getElementById('filter-outlets')?.checked || false;
  currentFilters.wifi = document.getElementById('filter-wifi')?.checked || false;
  currentFilters.quiet = document.getElementById('filter-quiet')?.checked || false;
  currentFilters.largeSeats = document.getElementById('filter-large')?.checked || false;
  
  currentSort = document.getElementById('sort-cafes')?.value || "rating";
}

function filterAndSortCafes() {
  const cafes = getCafes();
  
  return cafes.filter(cafe => {
    // Search query match (Cafe Name or Location)
    const matchesSearch = currentFilters.searchQuery === "" || 
      cafe.name.toLowerCase().includes(currentFilters.searchQuery.toLowerCase()) ||
      cafe.location.toLowerCase().includes(currentFilters.searchQuery.toLowerCase()) ||
      cafe.desc.toLowerCase().includes(currentFilters.searchQuery.toLowerCase());
      
    if (!matchesSearch) return false;
    
    // Checkboxes
    if (currentFilters.outlets && !cafe.tags.outlets) return false;
    if (currentFilters.wifi && !cafe.tags.wifi) return false;
    if (currentFilters.quiet && !cafe.tags.quiet) return false;
    if (currentFilters.largeSeats && cafe.tags.seats !== 'large') return false;
    
    return true;
  }).sort((a, b) => {
    const statsA = getCafeRatingStats(a.id);
    const statsB = getCafeRatingStats(b.id);
    
    if (currentSort === "rating") {
      return parseFloat(statsB.avg) - parseFloat(statsA.avg);
    } else if (currentSort === "reviews") {
      return statsB.count - statsA.count;
    } else if (currentSort === "name") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });
}

function renderHomeView() {
  const filteredCafes = filterAndSortCafes();
  const gridContainer = document.getElementById('cafe-grid-container');
  const countSpan = document.querySelector('.result-count span');
  
  if (countSpan) countSpan.textContent = filteredCafes.length;
  if (!gridContainer) return;
  
  if (filteredCafes.length === 0) {
    gridContainer.innerHTML = `
      <div class="no-results">
        <i class="fas fa-search"></i>
        <h3>조건에 맞는 카페가 없습니다.</h3>
        <p>필터를 변경하거나 다른 검색어를 입력해 보세요.</p>
      </div>
    `;
    return;
  }
  
  gridContainer.innerHTML = filteredCafes.map(cafe => {
    const { avg, count } = getCafeRatingStats(cafe.id);
    const bookmarkedClass = isCafeBookmarked(cafe.id) ? 'bookmarked' : '';
    const bookmarkIcon = isCafeBookmarked(cafe.id) ? 'fas fa-bookmark' : 'far fa-bookmark';
    
    // Build tags
    const outletTag = cafe.tags.outlets ? '<span class="tag tag-highlight"><i class="fas fa-plug"></i> 콘센트 많음</span>' : '';
    const wifiTag = cafe.tags.wifi ? '<span class="tag tag-highlight"><i class="fas fa-wifi"></i> 초고속 와이파이</span>' : '';
    const quietTag = cafe.tags.quiet ? '<span class="tag"><i class="fas fa-volume-mute"></i> 조용한 환경</span>' : '<span class="tag"><i class="fas fa-comments"></i> 대화 가능</span>';
    
    let seatText = "소형 좌석";
    if (cafe.tags.seats === 'large') seatText = "대형 (40석+)";
    else if (cafe.tags.seats === 'medium') seatText = "중형 (15~40석)";
    const seatTag = `<span class="tag"><i class="fas fa-chair"></i> ${seatText}</span>`;
    
    return `
      <div class="cafe-card" data-id="${cafe.id}">
        <div class="card-image-wrapper" onclick="navigateTo('#/cafe/${cafe.id}')" style="cursor:pointer;">
          <img src="${cafe.image}" alt="${cafe.name}" class="card-image" loading="lazy">
          <span class="card-badge">${cafe.tags.seats === 'large' ? '대형 공간' : '스터디 카페'}</span>
        </div>
        <button class="card-bookmark-btn ${bookmarkedClass}" data-cafe-id="${cafe.id}">
          <i class="${bookmarkIcon}"></i>
        </button>
        <div class="card-content">
          <div class="card-header-info">
            <h3 class="card-title" onclick="navigateTo('#/cafe/${cafe.id}')" style="cursor:pointer;">${cafe.name}</h3>
            <div class="card-rating">
              <i class="fas fa-star"></i>
              <span>${avg > 0 ? avg : '새로운 공간'} (${count})</span>
            </div>
          </div>
          <p class="card-desc" onclick="navigateTo('#/cafe/${cafe.id}')" style="cursor:pointer;">${cafe.desc}</p>
          <div class="card-tags">
            ${outletTag}
            ${wifiTag}
            ${quietTag}
            ${seatTag}
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  // Attach bookmark click handlers
  gridContainer.querySelectorAll('.card-bookmark-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const cafeId = parseInt(btn.dataset.cafeId);
      try {
        const state = toggleBookmark(cafeId);
        showToast(state ? "즐겨찾기에 등록되었습니다." : "즐겨찾기에서 해제되었습니다.");
        
        // Dynamic icon update
        const icon = btn.querySelector('i');
        if (state) {
          btn.classList.add('bookmarked');
          icon.className = 'fas fa-bookmark';
        } else {
          btn.classList.remove('bookmarked');
          icon.className = 'far fa-bookmark';
        }
      } catch (err) {
        showToast(err.message, "error");
        openAuthModal();
      }
    });
  });
}

// Reset filters to defaults
function resetFilters() {
  document.getElementById('filter-outlets').checked = false;
  document.getElementById('filter-wifi').checked = false;
  document.getElementById('filter-quiet').checked = false;
  document.getElementById('filter-large').checked = false;
  
  const searchInput = document.getElementById('home-search-input');
  if (searchInput) searchInput.value = "";
  
  const sortSelect = document.getElementById('sort-cafes');
  if (sortSelect) sortSelect.value = "rating";
  
  setHomeFilters();
  renderHomeView();
}

// ----------------------------------------------------
// 8. Render: Cafe Detail View
// ----------------------------------------------------
function renderDetailView(cafeId) {
  const cafes = getCafes();
  const cafe = cafes.find(c => c.id === cafeId);
  const detailBody = document.getElementById('detail-view-body');
  
  if (!cafe || !detailBody) {
    navigateTo('#/');
    return;
  }
  
  const { avg, count } = getCafeRatingStats(cafe.id);
  const reviews = getCafeReviews(cafe.id);
  const isBookmarked = isCafeBookmarked(cafe.id);
  const bookmarkClass = isBookmarked ? 'bookmarked' : '';
  const bookmarkIcon = isBookmarked ? 'fas fa-bookmark' : 'far fa-bookmark';
  
  // Render structure
  detailBody.innerHTML = `
    <button class="btn-back" onclick="navigateTo('#/')">
      <i class="fas fa-arrow-left"></i> 목록으로 돌아가기
    </button>
    <div class="detail-container">
      <div class="detail-main-wrapper">
        <div class="detail-main">
          <img src="${cafe.image}" alt="${cafe.name}" class="detail-hero-img">
          <div class="detail-body">
            <div class="detail-header">
              <div class="detail-title-area">
                <h2>${cafe.name}</h2>
                <div class="detail-rating-row">
                  <div class="stars-container">
                    ${getStarIconsHTML(parseFloat(avg))}
                  </div>
                  <span class="rating-value">${avg > 0 ? avg : '0.0'}</span>
                  <span class="reviews-count">리뷰 ${count}개</span>
                </div>
              </div>
              <button class="btn-detail-bookmark ${bookmarkClass}" id="detail-bookmark-btn" data-cafe-id="${cafe.id}">
                <i class="${bookmarkIcon}"></i>
              </button>
            </div>
            
            <p class="detail-desc">${cafe.desc}</p>
            
            <div class="detail-info-grid">
              <div class="detail-info-item">
                <i class="fas fa-map-marker-alt"></i>
                <div>
                  <div class="info-label">위치 / 주소</div>
                  <div class="info-val">${cafe.location}</div>
                </div>
              </div>
              <div class="detail-info-item">
                <i class="fas fa-clock"></i>
                <div>
                  <div class="info-label">이용 가능 시간</div>
                  <div class="info-val">${cafe.hours}</div>
                </div>
              </div>
              <div class="detail-info-item">
                <i class="fas fa-plug"></i>
                <div>
                  <div class="info-label">콘센트 구비율</div>
                  <div class="info-val">${cafe.tags.outlets ? '콘센트 좌석 대다수 구비 (70% 이상)' : '일부 좌석만 콘센트 있음'}</div>
                </div>
              </div>
              <div class="detail-info-item">
                <i class="fas fa-wifi"></i>
                <div>
                  <div class="info-label">와이파이 환경</div>
                  <div class="info-val">${cafe.tags.wifi ? '초고속 와이파이 완비 (100Mbps+)' : '기본 무선 인터넷 제공'}</div>
                </div>
              </div>
              <div class="detail-info-item">
                <i class="fas fa-volume-mute"></i>
                <div>
                  <div class="info-label">평균 소음도</div>
                  <div class="info-val">${cafe.tags.quiet ? '조용한 공간 (독서실 백색 소음 수준)' : '일반 소음 (적당한 대화 가능)'}</div>
                </div>
              </div>
              <div class="detail-info-item">
                <i class="fas fa-chair"></i>
                <div>
                  <div class="info-label">총 좌석 수</div>
                  <div class="info-val">${cafe.tags.seats === 'large' ? '대형 매장 (40석 이상)' : cafe.tags.seats === 'medium' ? '중형 매장 (15~40석)' : '아담한 매장 (15석 미만)'}</div>
                </div>
              </div>
            </div>
            
            <div class="detail-map-section">
              <h3>지도로 위치 확인</h3>
              <div class="map-mock">
                <!-- Mock Map visual -->
                <div class="map-mock-bg" style="background-image: url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80')"></div>
                <div class="map-mock-content">
                  <i class="fas fa-map-pin"></i>
                  <p><strong>${cafe.name}</strong></p>
                  <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;">${cafe.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Reviews List in detail view -->
        <div class="detail-reviews-list-container">
          <div class="reviews-header">
            <h3>방문자 리뷰 (${count})</h3>
          </div>
          <div class="reviews-list">
            ${reviews.length === 0 
              ? '<div class="no-reviews">첫 번째 후기를 작성해 주세요!</div>'
              : reviews.map(rev => `
                  <div class="review-item">
                    <div class="review-meta">
                      <span class="review-author"><i class="fas fa-user-circle"></i> ${rev.author}</span>
                      <span class="review-date">${rev.date}</span>
                    </div>
                    <div class="review-stars">
                      ${getStarIconsHTML(rev.rating)}
                    </div>
                    <p class="review-text">${escapeHTML(rev.text)}</p>
                  </div>
                `).join('')
            }
          </div>
        </div>
      </div>
      
      <!-- Right Side Area: Review Form & Summary Stats -->
      <div class="reviews-section">
        <div class="reviews-summary-card">
          <div class="reviews-summary-title">전체 평점</div>
          <div class="big-rating-num">${avg > 0 ? avg : '0.0'}</div>
          <div class="reviews-summary-stars">
            ${getStarIconsHTML(parseFloat(avg))}
          </div>
          <div style="font-size:0.85rem; color:var(--text-secondary); margin-top: 5px;">
            대학생들이 직접 평가한 평점입니다.
          </div>
        </div>
        
        <div class="reviews-write-card">
          <div class="write-card-title">방문 후기 남기기</div>
          <form id="review-submit-form">
            <div class="form-group" style="margin-bottom: 0.8rem;">
              <label>별점 선택</label>
              <div class="star-rating-input">
                <input type="radio" id="star5" name="review-rating" value="5" required><label for="star5" title="5점"><i class="fas fa-star"></i></label>
                <input type="radio" id="star4" name="review-rating" value="4"><label for="star4" title="4점"><i class="fas fa-star"></i></label>
                <input type="radio" id="star3" name="review-rating" value="3"><label for="star3" title="3점"><i class="fas fa-star"></i></label>
                <input type="radio" id="star2" name="review-rating" value="2"><label for="star2" title="2점"><i class="fas fa-star"></i></label>
                <input type="radio" id="star1" name="review-rating" value="1"><label for="star1" title="1점"><i class="fas fa-star"></i></label>
              </div>
            </div>
            <div class="form-group">
              <label for="review-content">상세 후기</label>
              <textarea id="review-content" class="review-form-input" rows="4" placeholder="공부하기 어땠나요? 콘센트 위치, 소음 상태, 의자 강도 등을 적어주시면 다른 대학생들에게 큰 도움이 됩니다!" required></textarea>
            </div>
            <button type="submit" class="btn-submit-review">리뷰 작성 완료</button>
          </form>
        </div>
      </div>
    </div>
  `;
  
  // Attach bookmark toggle to detail button
  const bookmarkBtn = document.getElementById('detail-bookmark-btn');
  bookmarkBtn.addEventListener('click', () => {
    try {
      const state = toggleBookmark(cafeId);
      showToast(state ? "즐겨찾기에 등록되었습니다." : "즐겨찾기에서 해제되었습니다.");
      
      const icon = bookmarkBtn.querySelector('i');
      if (state) {
        bookmarkBtn.classList.add('bookmarked');
        icon.className = 'fas fa-bookmark';
      } else {
        bookmarkBtn.classList.remove('bookmarked');
        icon.className = 'far fa-bookmark';
      }
    } catch (err) {
      showToast(err.message, "error");
      openAuthModal();
    }
  });
  
  // Attach review form submission
  const reviewForm = document.getElementById('review-submit-form');
  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) {
      showToast("리뷰를 쓰려면 로그인이 필요합니다.", "error");
      openAuthModal();
      return;
    }
    
    const ratingInput = document.querySelector('input[name="review-rating"]:checked');
    const textInput = document.getElementById('review-content');
    
    if (!ratingInput) {
      showToast("별점을 선택해 주세요.", "error");
      return;
    }
    
    try {
      addCafeReview(cafeId, ratingInput.value, textInput.value);
      showToast("리뷰가 등록되었습니다!");
      
      // Re-render Detail View to see immediate changes
      renderDetailView(cafeId);
    } catch (err) {
      showToast(err.message, "error");
    }
  });
}

// Helper to render star icons
function getStarIconsHTML(rating) {
  let starsHTML = '';
  const rounded = Math.round(rating * 2) / 2; // round to nearest 0.5
  for (let i = 1; i <= 5; i++) {
    if (i <= rounded) {
      starsHTML += '<i class="fas fa-star"></i>';
    } else if (i - 0.5 === rounded) {
      starsHTML += '<i class="fas fa-star-half-alt"></i>';
    } else {
      starsHTML += '<i class="far fa-star"></i>';
    }
  }
  return starsHTML;
}

// Helper to escape HTML to prevent XSS in client-side reviews
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

// ----------------------------------------------------
// 9. Render: My Page View
// ----------------------------------------------------
function renderMyPageView() {
  const user = getCurrentUser();
  if (!user) return;
  
  // Set User Profile Card values
  document.getElementById('mypage-username').textContent = user.name;
  document.getElementById('mypage-useremail').textContent = user.email;
  document.getElementById('mypage-user-avatar-char').textContent = user.name.charAt(0);
  
  // Load bookmarks
  const bookmarkIds = getUserBookmarks();
  const cafes = getCafes();
  const bookmarkedCafes = cafes.filter(c => bookmarkIds.includes(c.id));
  
  const bookmarksGrid = document.getElementById('mypage-bookmarks-grid');
  
  if (bookmarkedCafes.length === 0) {
    bookmarksGrid.innerHTML = `
      <div class="no-results" style="grid-column: 1/-1;">
        <i class="far fa-bookmark"></i>
        <h3>등록된 즐겨찾기가 없습니다.</h3>
        <p>마음에 드는 카페의 즐겨찾기 버튼을 눌러 등록해 보세요!</p>
      </div>
    `;
  } else {
    bookmarksGrid.innerHTML = bookmarkedCafes.map(cafe => {
      const { avg, count } = getCafeRatingStats(cafe.id);
      return `
        <div class="cafe-card">
          <div class="card-image-wrapper" onclick="navigateTo('#/cafe/${cafe.id}')" style="cursor:pointer;">
            <img src="${cafe.image}" alt="${cafe.name}" class="card-image">
          </div>
          <button class="card-bookmark-btn bookmarked" data-cafe-id="${cafe.id}">
            <i class="fas fa-bookmark"></i>
          </button>
          <div class="card-content">
            <div class="card-header-info">
              <h3 class="card-title" onclick="navigateTo('#/cafe/${cafe.id}')" style="cursor:pointer;">${cafe.name}</h3>
              <div class="card-rating">
                <i class="fas fa-star"></i>
                <span>${avg > 0 ? avg : '0.0'} (${count})</span>
              </div>
            </div>
            <p class="card-desc" onclick="navigateTo('#/cafe/${cafe.id}')" style="cursor:pointer;">${cafe.desc}</p>
          </div>
        </div>
      `;
    }).join('');
    
    // Attach bookmark toggle to bookmarks inside My Page
    bookmarksGrid.querySelectorAll('.card-bookmark-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cafeId = parseInt(btn.dataset.cafeId);
        try {
          toggleBookmark(cafeId);
          showToast("즐겨찾기에서 해제되었습니다.");
          renderMyPageView(); // re-render list
        } catch (err) {
          showToast(err.message, "error");
        }
      });
    });
  }
  
  // Load user written reviews across all cafes
  const reviewsMap = getReviewsMap();
  const myReviewsList = document.getElementById('mypage-reviews-list');
  const userReviews = [];
  
  Object.keys(reviewsMap).forEach(cafeId => {
    const cafeReviews = reviewsMap[cafeId] || [];
    const cafeObj = cafes.find(c => c.id === parseInt(cafeId));
    
    if (cafeObj) {
      cafeReviews.forEach(rev => {
        if (rev.author === user.name) {
          userReviews.push({
            cafeId: cafeObj.id,
            cafeName: cafeObj.name,
            ...rev
          });
        }
      });
    }
  });
  
  // Sort user reviews by date descending
  userReviews.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  if (userReviews.length === 0) {
    myReviewsList.innerHTML = `
      <div class="no-results">
        <i class="far fa-edit"></i>
        <h3>작성한 방문 후기가 없습니다.</h3>
        <p>다녀온 카페의 후기를 남기고 기록해 보세요!</p>
      </div>
    `;
  } else {
    myReviewsList.innerHTML = userReviews.map(rev => `
      <div class="my-review-card">
        <div class="my-review-header">
          <a href="#/cafe/${rev.cafeId}" class="my-review-cafe-link">
            <i class="fas fa-coffee"></i> ${rev.cafeName}
          </a>
          <span class="review-date">${rev.date}</span>
        </div>
        <div class="review-stars" style="margin-top:2px;">
          ${getStarIconsHTML(rev.rating)}
        </div>
        <p class="review-text" style="margin-top:6px;">${escapeHTML(rev.text)}</p>
      </div>
    `).join('');
  }
}

// Tab Switching inside My Page
function switchMyPageTab(tabName) {
  const tabs = document.querySelectorAll('.mypage-tab');
  const sections = document.querySelectorAll('.mypage-section');
  
  tabs.forEach(t => t.classList.remove('active'));
  sections.forEach(s => s.classList.remove('active'));
  
  if (tabName === 'bookmarks') {
    document.getElementById('tab-my-bookmarks').classList.add('active');
    document.getElementById('section-bookmarks').classList.add('active');
  } else {
    document.getElementById('tab-my-reviews').classList.add('active');
    document.getElementById('section-reviews').classList.add('active');
  }
}

// ----------------------------------------------------
// 10. Initialization & Global Event Listeners
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initializeData();
  
  // Initial page layout setup
  renderNav();
  handleRoute();
  
  // Watch routing
  window.addEventListener('hashchange', handleRoute);
  
  // Search and Filter Listeners on Home View
  const searchInput = document.getElementById('home-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      setHomeFilters();
      renderHomeView();
    });
  }
  
  const filterCheckboxes = ['filter-outlets', 'filter-wifi', 'filter-quiet', 'filter-large'];
  filterCheckboxes.forEach(id => {
    document.getElementById(id)?.addEventListener('change', () => {
      setHomeFilters();
      renderHomeView();
    });
  });
  
  document.getElementById('sort-cafes')?.addEventListener('change', () => {
    setHomeFilters();
    renderHomeView();
  });
  
  document.getElementById('btn-reset-filters')?.addEventListener('click', resetFilters);
  
  // Auth Dropdown menu triggers
  const profileContainer = document.getElementById('user-menu-container');
  const dropdownMenu = document.getElementById('user-dropdown');
  
  profileContainer?.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu?.classList.toggle('show');
  });
  
  document.addEventListener('click', () => {
    dropdownMenu?.classList.remove('show');
  });
  
  // Auth Buttons click triggers
  document.getElementById('btn-nav-login')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('btn-nav-register')?.addEventListener('click', () => openAuthModal('register'));
  document.getElementById('modal-close-btn')?.addEventListener('click', closeAuthModal);
  
  document.getElementById('tab-login')?.addEventListener('click', () => switchAuthTab('login'));
  document.getElementById('tab-register')?.addEventListener('click', () => switchAuthTab('register'));
  
  // Switch Tabs inside My Page
  document.getElementById('tab-my-bookmarks')?.addEventListener('click', () => switchMyPageTab('bookmarks'));
  document.getElementById('tab-my-reviews')?.addEventListener('click', () => switchMyPageTab('reviews'));
  
  // Logout action
  document.getElementById('btn-logout')?.addEventListener('click', () => {
    logout();
    renderNav();
    showToast("로그아웃 되었습니다.");
    navigateTo('#/');
  });
  
  // Submit Log In Form
  document.getElementById('form-login')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    try {
      login(email, password);
      renderNav();
      closeAuthModal();
      showToast("성공적으로 로그인되었습니다!");
      handleRoute();
    } catch (err) {
      showToast(err.message, "error");
    }
  });
  
  // Submit Sign Up Form
  document.getElementById('form-register')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    
    try {
      signUp(email, password, name);
      renderNav();
      closeAuthModal();
      showToast("회원가입이 완료되었습니다!");
      handleRoute();
    } catch (err) {
      showToast(err.message, "error");
    }
  });
});
