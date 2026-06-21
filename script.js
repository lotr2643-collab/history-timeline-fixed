const events = [
  { year: "기원전 5세기", era: "ancient", title: "아테네 민주정의 발전", text: "클레이스테네스 개혁 이후 시민 참여가 확대되며 고대 민주정의 중요한 모델이 형성되었다.", tag: "고대 그리스" },
  { year: "기원전 221년", era: "ancient", title: "진시황의 중국 통일", text: "진은 전국시대를 끝내고 문자·화폐·도량형을 정비하며 중앙집권적 제국의 틀을 만들었다.", tag: "고대 중국" },
  { year: "622년", era: "medieval", title: "헤지라", text: "무함마드가 메카에서 메디나로 이주한 사건으로, 이슬람 공동체 형성의 출발점이 되었다.", tag: "이슬람사" },
  { year: "1206년", era: "medieval", title: "칭기즈 칸의 몽골 제국 성립", text: "초원 세계의 여러 집단을 통합한 뒤 유라시아 전역으로 팽창하는 제국의 기반을 마련했다.", tag: "몽골 제국" },
  { year: "1453년", era: "modern", title: "콘스탄티노폴리스 함락", text: "오스만 제국이 비잔티움의 수도를 점령하면서 동지중해 질서가 크게 바뀌었다.", tag: "오스만 제국" },
  { year: "1789년", era: "modern", title: "프랑스 혁명", text: "절대왕정과 신분제 질서가 흔들리고 자유·평등·국민주권의 가치가 정치의 핵심 의제로 떠올랐다.", tag: "근대 혁명" },
  { year: "19세기", era: "modern", title: "산업혁명과 세계 변화", text: "기계제 생산과 도시화가 확산되며 경제 구조, 노동 방식, 제국주의의 양상까지 변화했다.", tag: "산업혁명" },
  { year: "1945년", era: "contemporary", title: "제2차 세계대전 종전", text: "전후 국제질서가 재편되고 냉전, 탈식민화, 국제기구 중심의 질서가 본격화되었다.", tag: "현대사" },
  { year: "1991년", era: "contemporary", title: "소련 해체", text: "냉전 체제가 종식되고 세계정치의 구도가 미국 중심의 단극 질서로 재편되었다.", tag: "냉전 이후" }
];

const timeline = document.getElementById("timeline");
const searchInput = document.getElementById("searchInput");
const eraFilter = document.getElementById("eraFilter");

function renderTimeline() {
  const keyword = searchInput.value.trim().toLowerCase();
  const era = eraFilter.value;

  const filtered = events.filter(event => {
    const matchesEra = era === "all" || event.era === era;
    const target = `${event.year} ${event.title} ${event.text} ${event.tag}`.toLowerCase();
    const matchesKeyword = target.includes(keyword);
    return matchesEra && matchesKeyword;
  });

  timeline.innerHTML = "";

  if (filtered.length === 0) {
    timeline.innerHTML = `<div class="empty">검색 결과가 없습니다. 다른 키워드를 입력해보세요.</div>`;
    return;
  }

  filtered.forEach(event => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="year">${event.year}</div>
      <h3>${event.title}</h3>
      <p>${event.text}</p>
      <span class="tag">${event.tag}</span>
    `;
    timeline.appendChild(card);
  });
}

searchInput.addEventListener("input", renderTimeline);
eraFilter.addEventListener("change", renderTimeline);
renderTimeline();
