/* 잠금 해제 뒤에만 원고를 받아 장별 자료를 연결한다. */
function bindAirframeSlides(deck) {
  const byWeek = [[1,5],[1,5],[6,8],[5,14],[3,5],[3],[2,4],[2,4,7],[6,7],[6,8],[5,6],[9,10,12],[9,12],[9,10,11],[9,11],[10,12],[8,14],[8,15],[8,13],[11,16],[15],[16],[13],[17],[13],[15],[14],[15],[14],[13],[11,16],[7,11],[3,7],[11,16],[16],[2,15],[13],[13,14,15,16,17],[1,5,17]];
  const labels = ["요구서를 확인할 조건으로 나누기", "모형에서 도면의 자리 찾기", "판재와 체결재를 그대로 옮기기", "이어 잰 치수를 기준 값으로", "세 자료 대조와 질문 만들기", "리벳 이음 단면에서 부분 찾기", "머리에 가린 리벳 중심 구하기", "벅테일 모양과 치수를 기준과 나란히", "곧은 구간과 굽은 구간 나누기", "돌려 그린 배관 그림 맞추기", "캘리퍼스 눈금을 값·단위·위치로", "다른 두 기록을 위치로 설명하기", "본 것과 정한 것을 나누기", "비어 있는 칸도 인계하는 메모", "작업 식별 → 위치 → 결과로 말하기", "되물음에 측정 원문으로 답하기", "1분 보고 — 사실·근거·남은 자리"];
  const modules=['drawing-link','rivet-tube','inspection-talk'];
  const names=['도면과 요구서','리벳과 배관','구술 인계'];
  // 지도용 그림과 활동지에서 같은 조건을 찾을 수 있게 한다.
  const blue='#156387', rust='#a73c14', ink='#213750';
  const picture=(title,body)=>'<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+title+'" viewBox="0 0 560 196" style="width:100%;max-width:650px;background:white;border-radius:10px" font-family="sans-serif">'+body+'</svg>';
  const text=(x,y,t,col=ink,f=17)=>'<text x="'+x+'" y="'+y+'" fill="'+col+'" font-size="'+f+'" font-weight="700" text-anchor="middle">'+t+'</text>';
  const stroke=(d,col=blue,w=3,fill='none')=>'<path d="'+d+'" stroke="'+col+'" fill="'+fill+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const circle=(x,y,r,c=blue)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="white" stroke="'+c+'" stroke-width="3"/>';
  const figures={
    4:picture('2022년 연습 사례의 기준과 측정 치수',
      text(280,24,'2022년 예시 기준  ·  길이 허용 오차 ±20 mm')+
      text(64,71,'도면')+stroke('M123 49H403V83H123Z',blue,2,'#e1f2fb')+text(263,72,'140 mm')+
      text(64,128,'측정')+stroke('M123 106H453V140H123Z',rust,2,'#fff2df')+text(263,128,'165 mm')+
      stroke('M403 89V160M453 148V160M403 154H453',ink,2)+text(428,183,'차이 ? mm',rust)),
    5:picture('같은 판재를 세 시점에 관찰한 그림',
      text(280,24,'지급받은 판재  ·  흠집을 처음 확인할 때는?')+
      [0,1,2].map((n)=>'<g transform="translate('+(n*185)+',0)">'+
        stroke('M21 53H167V130H21Z',blue,2,'#e9f4f9')+
        stroke('M53 76l39 13 -11 8 26 8',rust,3)+
        (n===2?circle(143,75,7)+circle(143,109,7):'')+
        text(94,166,['재료 수령','작업 전','작업 뒤'][n])+'</g>').join('')),
    15:picture('실습지시서 1번 치수와 45도 직각삼각형',
      text(138,23,'1번 개념도 · R38 · 단위 mm')+
      stroke('M46 149V72Q46 49 69 49H125Q135 49 142 56L199 113Q205 119 213 119H265',blue,5)+
      stroke('M34 49H23V149H34M46 36V31H135V36M205 133V143H265V133',ink,1.7)+
      text(79,116,'① 140')+text(101,77,'② 100')+text(235,164,'③ 80')+
      stroke('M314 137H419V32Z',blue,3,'#eef7fc')+
      stroke('M419 32V137',rust,5)+stroke('M405 137V123H419M351 137A37 37 0 0 0 340 111',ink,2)+
      text(372,125,'45°')+text(479,80,'④ 100',rust,19)+text(479,104,'세로 투영',rust,16)+text(332,76,'사선 ?')+
      text(414,181,'두 끝의 K를 빼기 전',ink,16)),
    30:picture('마스크 분류와 앞 착륙장치의 좌우 진동',
      text(164,25,'사용자와 이동 여부로 구분')+
      [0,1,2].map((i)=>'<g transform="translate('+(i*107)+',0)">'+
       stroke('M24 81Q54 21 84 81L74 117Q54 130 34 117Z',blue,3,'#edf5fa')+
       stroke('M30 78Q54 57 78 78M42 103H66',ink,2)+circle(54,103,7,rust)+
       (i===2?stroke('M54 110V127Q54 143 87 132V111M80 101H94V130H80Z',rust,2):'')+
       text(54,161,['승무원용','승객용','휴대용'][i])+'</g>').join('')+
      stroke('M326 23V172','#b2c4d8',2)+text(444,25,'앞 착륙장치')+
      stroke('M440 43V137M458 43V137',blue,6)+stroke('M419 94H480V134H419Z',ink,4,'#ebf0f4')+
      stroke('M395 70H502M395 70l10 -7M395 70l10 7M502 70l-10 -7M502 70l-10 7',rust)+text(446,161,'좌우 진동',rust,17)),
    35:picture('플라이어와 머리 재질이 다른 해머 비교',
      text(280,23,'연한 판에 닿는 부분의 재질과 모양')+
      stroke('M38 54L94 94 154 123M38 124L94 94 154 54',blue,8)+circle(94,94,9)+
      [0,1].map(i=>'<g transform="translate('+(i*183)+',0)">'+
       stroke('M257 72H276V146H257Z','#83532d',2,'#efc28d')+
       (i===0?stroke('M207 45H285V57H299Q338 72 299 87H285V93H207Z',ink,3,'#d5deeb'):
       stroke('M207 43H324V95H207Z',blue,3,'#d2f6e8')+stroke('M220 44V92M311 44V92',blue,3))+'</g>').join('')+
      text(94,174,'플라이어')+text(267,174,'금속 볼핀 해머',rust)+text(451,174,'연질 멜릿 해머',blue)),
    39:picture('같은 튜브에서 계산 길이와 절단 위치 대조',
      text(280,25,'지급 튜브 한 개  ·  실습지시서 1번 예시')+
      stroke('M53 81H507V107H53Z',blue,3,'#dceef5')+
      stroke('M53 65V55H507V65M53 120V132H387V120',ink,2)+text(280,49,'지급 600 mm')+
      stroke('M387 71V115',rust,5)+text(219,154,'계산한 펼친 길이 약 441.9 mm',blue)+text(453,142,'남은 길이')+
      text(281,184,'계산한 길이와 표시 위치가 일치하는가?',rust))
  };
  deck.forEach((s,i)=>{
    const n=i+1;
    if(figures[n]){s.svg=figures[n];delete s.fig;}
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