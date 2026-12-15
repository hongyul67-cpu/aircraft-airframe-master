/* 잠금 해제 뒤에만 원고를 받아 장별 자료를 연결한다. */
function bindAirframeSlides(deck) {
  const byWeek = [[1,5],[1,5],[6,8],[5,14],[3,5],[3],[2,4],[2,4,7],[6,7],[6,8],[5,6],[9,10,12],[9,12],[9,10,11],[9,11],[10,12],[8,14],[8,15],[8,13],[11,16],[15],[16],[13],[17],[13],[15],[14],[15],[14],[13],[11,16],[7,11],[3,7],[11,16],[16],[2,15],[13],[13,14,15,16,17],[1,5,17]];
  const labels = ["요구서를 확인할 조건으로 나누기", "모형에서 도면의 자리 찾기", "판재와 체결재를 그대로 옮기기", "이어 잰 치수를 기준 값으로", "세 자료 대조와 질문 만들기", "리벳 이음 단면에서 부분 찾기", "머리에 가린 리벳 중심 구하기", "벅테일 모양과 치수를 기준과 나란히", "곧은 구간과 굽은 구간 나누기", "돌려 그린 배관 그림 맞추기", "캘리퍼스 눈금을 값·단위·위치로", "다른 두 기록을 위치로 설명하기", "본 것과 정한 것을 나누기", "비어 있는 칸도 인계하는 메모", "작업 식별 → 위치 → 결과로 말하기", "되물음에 측정 원문으로 답하기", "1분 보고 — 사실·근거·남은 자리"];
  const modules=['drawing-link','rivet-tube','inspection-talk'];
  const names=['도면과 요구서','리벳과 배관','구술 인계'];
  const missing={
    4:['치수 비교','도면 표시','측정 결과','차이 확인'],
    5:['판재의 상태 비교','입고 시점','작업 전','작업 뒤'],
    15:['관의 세 구간 비교','직선부','굽힘부','기울어진 구간'],
    35:['공구를 고를 때 살필 곳','잡는 곳','회전 중심','끝 모양'],
    39:['작업 기록 확인','시작 전','진행 중','마친 뒤']
  };
  const paths={
    4:'M26 27H166V66H26ZM202 27H356V66H202ZM394 57H531M394 44V70M531 44V70M416 44V70',
    5:'M28 24H160V68H28ZM215 24H347V68H215ZM402 24H534V68H402ZM445 40L480 52L471 59',
    15:'M30 52H164M209 67H247Q293 67 293 24V13M385 66L435 16H527',
    35:'M31 15L78 45L31 75M75 45H261L392 18H534M75 45H261L392 74H534M248 45a13 13 0 1 0 26 0a13 13 0 1 0-26 0',
    39:'M44 17H140V75H44ZM232 17H328V75H232ZM420 17H516V75H420ZM156 45H211L201 36M211 45L201 54M344 45H399L389 36M399 45L389 54M438 44L457 59L499 31'
  };
  deck.forEach((s,i)=>{
    const n=i+1, a=missing[n];
    if(a&&!s.fig&&!s.svg)s.svg='<svg role="img" aria-label="'+a[0]+'" viewBox="0 0 560 120" style="max-width:600px;background:white;border-radius:8px"><path d="'+paths[n]+'" stroke="#126878" stroke-width="4" fill="none" stroke-linejoin="round"/>'+a.slice(1).map((label,j)=>'<text x="'+(93+187*j)+'" y="103" font-size="17" fill="#16324c" text-anchor="middle">'+label+'</text>').join('')+'</svg>';
    s.materialId='airframe-'+n;
    s.materials=[];
    const seen=new Set();
    for(const w of byWeek[i]||[]){
      const num=String(w).padStart(2,'0'),g=w<=5?0:w<=12?1:2;
      s.materials.push({label:'응용 · '+w+'주 '+labels[w-1],url:'handout/w'+num+'.html'},
       {label:'응용 · '+w+'주 짝 실습',url:'handout/class-w'+num+'.html#practice'},
       {label:'응용 · '+w+'주 설명과 그림',url:modules[g]+'.html?w='+w+'#slides'});
      if(!seen.has(g)){
        seen.add(g);
        s.materials.push({label:'응용 · '+names[g]+' 보충지',url:'handout/m'+(g+1)+'-plus.html'},
         {label:'응용 · '+names[g]+' 실습 파일 과제',url:modules[g]+'.html?w='+w+'#assignment'});
      }
    }
  });
}