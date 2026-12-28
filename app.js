// Only on the web address: saving the game as an app, full screen, and picking up new versions
{
const $=id=>document.getElementById(id),ua=navigator.userAgent;
const alone=matchMedia('(display-mode:standalone)').matches||matchMedia('(display-mode:fullscreen)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),kakao=/KAKAOTALK/i.test(ua),inApp=kakao||/NAVER\(|Instagram|FBAN|FBAV|Line\/|DaumApps/i.test(ua);
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
const SHARE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg>';
if(!alone){
 const b=document.createElement('button');b.className='b';b.id='appBtn';b.textContent='앱으로 저장';$('lv').append(b);
 const d=document.createElement('div');d.className='dlg';d.id='appDlg';d.hidden=true;
 const steps=inApp?`<p>지금은 다른 앱 안에서 열려 있어서 저장할 수 없어요. 먼저 ${ios?'사파리':'크롬'}로 열어 주세요.</p>${kakao?'<button class="b yel" id="appOut">밖에서 열기</button>':''}<p>안 열리면 화면의 메뉴에서 "${ios?'Safari로 열기':'다른 브라우저로 열기'}"를 누르거나, 주소를 복사해 ${ios?'사파리':'크롬'}에 붙여 넣어요.</p><button class="b" id="appCopy">주소 복사</button>`
  :ios?`<ol><li>사파리에서 공유 단추 ${SHARE} 를 눌러요. 안 보이면 점 세 개(···)를 먼저 눌러요.</li><li>목록에서 <b>홈 화면에 추가</b>를 눌러요. 안 보이면 아래로 내리거나 더 보기를 눌러요.</li><li><b>웹 앱으로 열기</b>가 보이면 켜 두고, <b>추가</b>를 눌러요.</li></ol><p>홈 화면에 생긴 아이콘으로 열면 전체 화면으로 나와요.</p>`
  :'<button class="b yel" id="appAdd">저장하기</button><p id="appTip" hidden>브라우저 메뉴(점 세 개)에서 "앱 설치"나 "홈 화면에 추가"를 눌러요.</p>';
 d.innerHTML=`<div><h2>앱으로 저장</h2>${steps}<button class="b" id="appFull" hidden>지금 전체 화면으로 하기</button><button class="b" id="appX">닫기</button></div>`;$('app').append(d);
 b.onclick=e=>{e.stopPropagation();d.hidden=false};$('appX').onclick=()=>{d.hidden=true};
 const url=location.origin+location.pathname;
 if($('appOut'))$('appOut').onclick=()=>{location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(url)};
 if($('appCopy'))$('appCopy').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('appCopy').textContent='복사했어요'}catch(e){$('appCopy').textContent=url}};
 if($('appAdd'))$('appAdd').onclick=async()=>{if(!ask){$('appTip').hidden=false;return}ask.prompt();const r=await ask.userChoice;ask=null;if(r.outcome==='accepted')d.hidden=true};
 addEventListener('appinstalled',()=>{d.hidden=true;b.hidden=true});
 if(document.fullscreenEnabled){$('appFull').hidden=false;$('appFull').onclick=()=>{d.hidden=true;document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{})}}
}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
// an app left open gets the new version when the player comes back to the first screen
let mine=null;const tag=async()=>{try{const r=await fetch('./',{method:'HEAD',cache:'no-store'});return r.ok?r.headers.get('etag'):null}catch(e){return null}};
tag().then(t=>mine=t);document.addEventListener('visibilitychange',async()=>{if(document.hidden)return;const t=await tag();if(t&&mine&&t!==mine&&!$('title').hidden)location.reload()});
}
