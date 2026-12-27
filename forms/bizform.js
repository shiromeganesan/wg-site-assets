(function(){var slot=document.getElementById('wgbiz-slot');if(!slot||slot.dataset.done)return;slot.dataset.done=1;var st=document.createElement('style');st.textContent=".wgbiz{max-width:760px;margin:0 auto 64px;padding:0 16px;box-sizing:border-box;font-family:inherit;color:#1a1a1a}.wgbiz .wf{text-align:left;background:#fff;border-top:3px solid #063067;padding:32px 28px 28px;box-shadow:0 0 0 1px #e3e7ef}.wgbiz .f{margin:0 0 22px}.wgbiz .f>label{display:block;font-weight:700;font-size:15px;color:#063067;margin-bottom:6px}.wgbiz i{font-style:normal;font-size:11px;font-weight:700;background:#063067;color:#fff;padding:2px 6px;margin-left:8px;vertical-align:2px}.wgbiz i.o{background:#fff;color:#063067;border:1px solid #063067;padding:1px 5px}.wgbiz input[type=text],.wgbiz input[type=email],.wgbiz input[type=tel],.wgbiz select,.wgbiz textarea{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:12px 14px;border:1px solid #b9c2d3;border-radius:0;background:#fff;color:#1a1a1a;-webkit-appearance:none;appearance:none}.wgbiz select{background-image:linear-gradient(45deg,transparent 50%,#063067 50%),linear-gradient(135deg,#063067 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 12px) 50%;background-size:6px 6px;background-repeat:no-repeat;padding-right:34px}.wgbiz input:focus,.wgbiz select:focus,.wgbiz textarea:focus{outline:2px solid #063067;outline-offset:-1px;border-color:#063067}.wgbiz .agree{text-align:center}.wgbiz .agree label{display:inline-flex;align-items:flex-start;gap:8px;font-size:14.5px;font-weight:400;color:#1a1a1a;cursor:pointer}.wgbiz input[type=checkbox]{width:18px;height:18px;margin:2px 0 0;flex:none;accent-color:#063067}.wgbiz .agree a{color:#063067;text-decoration:underline}.wgbiz .rc{display:flex;justify-content:center;margin:0 0 18px;min-height:78px}.wgbiz .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}.wgbiz .err{color:#b00020;font-size:14px;font-weight:700;text-align:center;margin:0 0 14px;white-space:pre-line}.wgbiz .ng{border-color:#b00020!important;background:#fff6f6!important}.wgbiz .send{display:block;width:100%;max-width:420px;margin:0 auto;padding:18px;font:inherit;font-size:17px;font-weight:700;letter-spacing:.08em;color:#fff;background:#063067;border:0;border-radius:0;cursor:pointer}.wgbiz .send:disabled{opacity:.6;cursor:wait}.wgbiz .done{text-align:center;padding:40px 16px;border:1px solid #063067;border-top-width:3px;background:#fff}.wgbiz .done h3{color:#063067;font-size:20px;margin:0 0 14px}.wgbiz .done p{line-height:1.9;margin:0 0 8px}.wgbiz .done .sub{font-size:13px;color:#555}@media (max-width:600px){.wgbiz .wf{padding:24px 16px 20px}}";document.head.appendChild(st);slot.className='wgbiz';slot.style.minHeight='';slot.innerHTML="<form id=\"wgbiz-entry\" class=\"wf\" novalidate> <div class=\"f\"><label for=\"wb-org\">所属組織名<i>必須</i></label><input id=\"wb-org\" name=\"org\" type=\"text\" autocomplete=\"organization\" placeholder=\"例）株式会社ホワイトグラッシーズ\" required></div> <div class=\"f\"><label for=\"wb-site\">自社ホームページURL<i>必須</i></label><input id=\"wb-site\" name=\"site\" type=\"text\" inputmode=\"url\" autocomplete=\"url\" autocapitalize=\"off\" spellcheck=\"false\" placeholder=\"例）https://whiteglasses.co.jp\" required></div> <div class=\"f\"><label for=\"wb-dept\">部署・役職<i>必須</i></label><input id=\"wb-dept\" name=\"dept\" type=\"text\" placeholder=\"例）営業部・部長\" required></div> <div class=\"f\"><label for=\"wb-name\">お名前<i>必須</i></label><input id=\"wb-name\" name=\"name\" type=\"text\" autocomplete=\"name\" placeholder=\"例）眼鏡 白太郎\" required></div> <div class=\"f\"><label for=\"wb-kana\">フリガナ<i>必須</i></label><input id=\"wb-kana\" name=\"kana\" type=\"text\" placeholder=\"例）メガネ シロタロウ\" required></div> <div class=\"f\"><label for=\"wb-mail\">メールアドレス<i>必須</i></label><input id=\"wb-mail\" name=\"mail\" type=\"email\" autocomplete=\"email\" inputmode=\"email\" placeholder=\"例）xxxx@example.com\" required></div> <div class=\"f\"><label for=\"wb-tel\">お電話番号<i>必須</i></label><p style=\"font-size:13px;color:#555;line-height:1.7;margin:-2px 0 8px\">ハイフンは自動で入ります。</p><input id=\"wb-tel\" name=\"tel\" type=\"tel\" autocomplete=\"tel\" inputmode=\"tel\" placeholder=\"例）03-1234-5678\" required></div> <div class=\"f\"><label for=\"wb-type\">お問い合わせ種別<i>必須</i></label><select id=\"wb-type\" name=\"type\" required><option value=\"\">選択してください</option><option>人材紹介サービスについてのお問い合わせ</option><option>SaaS企業の採用についてのお問い合わせ</option><option>その他のサービスについてのお問い合わせ</option><option>メディア掲載に関するお問い合わせ</option><option>営業・ご提案のご連絡</option><option>その他</option></select></div> <div class=\"f\"><label for=\"wb-src\">ホワイトグラッシーズを知ったきっかけ<i>必須</i></label><select id=\"wb-src\" name=\"source\" required><option value=\"\">選択してください</option><option>検索エンジン</option><option>AI（ChatGPT・Gemini・Googleの『AIによる概要』など）</option><option>X</option><option>YouTube</option><option>note</option><option>その他SNS（TikTok・Instagram・Threadsなど）</option><option>MarkeZine</option><option>知人の紹介</option><option>その他</option></select></div> <div class=\"f\" id=\"wb-other-f\" hidden><label for=\"wb-other\">知ったきっかけ（その他）<i>必須</i></label><input id=\"wb-other\" name=\"sourceOther\" type=\"text\" placeholder=\"例）イベントで知った\"></div> <div class=\"f\"><label for=\"wb-msg\">お問い合わせ内容<i>必須</i></label><textarea id=\"wb-msg\" name=\"message\" rows=\"7\" placeholder=\"ご質問・ご相談内容をご記入ください\" required></textarea></div> <div class=\"hp\" aria-hidden=\"true\"><label>Website<input type=\"text\" name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div> <div class=\"f agree\"><label><input type=\"checkbox\" name=\"agree\" required><span><a href=\"https://whiteglasses.co.jp/privacy/\" target=\"_blank\" rel=\"noopener\">プライバシーポリシー</a>に同意する</span></label></div> <div class=\"rc\"><div class=\"g-recaptcha\" data-sitekey=\"6LcuyxUuAAAAANWlWLgCrqn-Mo8PSY5JvMRMmdFF\"></div></div> <p class=\"err\" role=\"alert\" hidden></p> <button type=\"submit\" class=\"send\">送信する</button> </form> <div id=\"wgbiz-done\" class=\"done\" hidden><h3>お問い合わせありがとうございます。</h3><p>内容を確認のうえ、担当者よりあらためてご連絡します。<br>今しばらくお待ちください。</p><p class=\"sub\">受付メールをお送りしました。<br>届かない場合は迷惑メールフォルダもご確認ください。</p></div>";(function(){var go=function(){if(window.wgRcL)return;window.wgRcL=1;var r=document.createElement('script');r.src='https://www.google.com/recaptcha/api.js?hl=ja';r.async=true;document.head.appendChild(r);};var t=document.querySelector('.g-recaptcha');if(!t||!('IntersectionObserver' in window)){go();return;}var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++){if(es[i].isIntersecting){io.disconnect();go();break;}}},{rootMargin:'200px 0px'});var ob=function(){io.observe(t)};if(document.readyState==='complete')ob();else window.addEventListener('load',ob,{once:true});var f=t.closest('form');if(f){f.addEventListener('focusin',go,{once:true});f.addEventListener('touchstart',go,{once:true,passive:true});f.addEventListener('focusin',function(){try{if(window.gtag)gtag('event','wg_form_start',{form_id:f.id,page_path:location.pathname});}catch(x){}},{once:true});}})();})();

(function(){
var URL_='https://script.google.com/macros/s/AKfycbxJ-M1UHx6c8-U_frrF1QSlRpjAQTDMum-gLg0IkxmoZqfrVbcU4ofavAh8AIb7qOD-cw/exec',TOKEN='wgtv_tSzt2a6trBaNYZzJeLbhJo9Ar2d6OezU',T0=Date.now();
function wgSite(s){var m={'：':':','／':'/','．':'.','－':'-','ー':'-','＿':'_','？':'?','＝':'=','＆':'&','＃':'#','％':'%','＠':'@'};var t=String(s||'').replace(/[０-９Ａ-Ｚａ-ｚ：／．－ー＿？＝＆＃％＠]/g,function(c){return m[c]||String.fromCharCode(c.charCodeAt(0)-65248);}).replace(/[\s　]/g,'');if(!t)return{v:'',ok:false,msg:'自社ホームページのURLをご入力ください。'};t=t.replace(/^(h?ttps?)[:;]*\/*/i,function(a,p){return(/s$/i.test(p)?'https':'http')+'://';});if(!/^https?:\/\//i.test(t))t='https://'+t.replace(/^\/+/,'');var u;try{u=new URL(t);}catch(x){return{v:t,ok:false,msg:'ホームページURLの形式をご確認ください（例：https://whiteglasses.co.jp）。'};}var h=u.hostname.toLowerCase().replace(/\.$/,'');if(u.username||u.password||t.indexOf('@')>=0)return{v:t,ok:false,msg:'ホームページURLにメールアドレスのような「@」が含まれています。サイトのURLをご入力ください。'};if(!/\./.test(h)||/^[\d.]+$/.test(h)||!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+([a-z]{2,}|xn--[a-z0-9-]+)$/.test(h))return{v:t,ok:false,msg:'ホームページURLの形式をご確認ください（例：https://whiteglasses.co.jp）。'};var TY={'con':'com','cmo':'com','ocm':'com','comm':'com','cm':'com','co.jo':'co.jp','ne.jo':'ne.jp','or.jo':'or.jp','cojp':'co.jp','co.j':'co.jp','jpp':'jp'};for(var k in TY){if(h.slice(-(k.length+1))==='.'+k&&!(k==='cm'&&/\.co\.cm$/.test(h)))return{v:t,ok:false,msg:'「.'+k+'」は「.'+TY[k]+'」の入力ミスではありませんか？ホームページURLをご確認ください。'};}if(/(^|\.)example\.(com|co\.jp|jp|org|net)$/.test(h))return{v:t,ok:false,msg:'例のURLではなく、貴社のホームページURLをご入力ください。'};var v=u.protocol+'//'+h+(u.port?':'+u.port:'')+(u.pathname==='/'?'':u.pathname)+u.search;return{v:v,ok:true};}document.addEventListener('focusout',function(e){var x=e.target;if(x&&x.id==='wb-site'&&x.value){var r=wgSite(x.value);x.value=r.v;var p=x.parentNode.querySelector('.wgv-msg');if(r.ok){if(p)p.remove();x.classList.remove('ng');}else{if(!p){p=document.createElement('p');p.className='wgv-msg';p.setAttribute('role','alert');p.style.cssText='color:#c62828;font-size:12px;line-height:1.6;margin:6px 0 0';x.insertAdjacentElement('afterend',p);}p.textContent=r.msg;x.classList.add('ng');}}},true);function init(){
var f=document.getElementById('wgbiz-entry');if(!f||f.dataset.ready)return;f.dataset.ready=1;
var E=f.elements,err=f.querySelector('.err'),btn=f.querySelector('.send'),of=document.getElementById('wb-other-f');
function fail(msg,els){err.textContent=msg;err.hidden=false;(els||[]).forEach(function(e){e.classList.add('ng');});err.scrollIntoView({behavior:'smooth',block:'center'});}
f.addEventListener('input',function(e){e.target.classList.remove('ng');err.hidden=true;});
f.addEventListener('change',function(e){e.target.classList.remove('ng');if(e.target===E.source)of.hidden=E.source.value!=='その他';});
f.addEventListener('submit',function(e){
e.preventDefault();err.hidden=true;f.querySelectorAll('.ng').forEach(function(x){x.classList.remove('ng');});
var v=function(n){return(E[n].value||'').trim();},miss=[],bad=[];
[['org','所属組織名'],['site','自社ホームページURL'],['dept','部署・役職'],['name','お名前'],['kana','フリガナ'],['mail','メールアドレス'],['tel','お電話番号'],['type','お問い合わせ種別'],['source','知ったきっかけ'],['message','お問い合わせ内容']].forEach(function(a){if(!v(a[0])){miss.push(a[1]);bad.push(E[a[0]]);}});if(v('source')==='その他'&&!v('sourceOther')){miss.push('知ったきっかけ（その他）');bad.push(E.sourceOther);}
if(miss.length)return fail('未入力の項目があります：'+miss.join('、'),bad);var su=wgSite(v('site'));if(!su.ok)return fail(su.msg,[E.site]);E.site.value=su.v;
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('mail')))return fail('メールアドレスの形式をご確認ください。',[E.mail]);
if(!/^[0-9０-９\-－ー（）()+\s]{9,20}$/.test(v('tel')))return fail('お電話番号の形式をご確認ください。',[E.tel]);
if(!E.agree.checked)return fail('プライバシーポリシーへの同意をお願いします。');
var dry=/wgdry/.test(location.hash),rc='';try{rc=window.grecaptcha?grecaptcha.getResponse():'';}catch(x){}
if(!rc&&!dry)return fail('「私はロボットではありません」にチェックをお願いします。');
btn.disabled=true;btn.textContent='送信中…';
fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({token:TOKEN,src:'biz',dry:dry,rc:rc,elapsed:Date.now()-T0,website:E.website.value,org:v('org'),site:v('site'),dept:v('dept'),name:v('name'),kana:v('kana'),mail:v('mail'),tel:v('tel'),type:v('type'),source:v('source'),sourceOther:v('source')==='その他'?v('sourceOther'):'',message:v('message'),page:location.pathname})})
.then(function(r){return r.json();}).then(function(j){
if(!j.ok){var map={site:'ホームページURLの形式をご確認ください（例：https://whiteglasses.co.jp）。',site_typo:'ホームページURLのドメインに入力ミスがないかご確認ください（例：.con → .com）。',site_404:'ホームページURLのページが見つかりませんでした。トップページのURLをご入力ください。',site_dead:'ホームページURLにアクセスできませんでした。URLに誤りがないかご確認ください。',too_fast:'恐れ入りますが、少し時間をおいてから再度お試しください。',mail:'メールアドレスの形式をご確認ください。',tel:'お電話番号の形式をご確認ください。',recaptcha:'「私はロボットではありません」のチェックをもう一度お願いします。'};throw new Error(map[j.error]||'送信できませんでした。');}
window.wgbizLast=j;f.hidden=true;var dn=document.getElementById('wgbiz-done');dn.hidden=false;dn.scrollIntoView({behavior:'smooth',block:'center'});
try{if(window.gtag)gtag('event','contact_complete',{page_path:location.pathname});}catch(x){}
}).catch(function(x){try{grecaptcha.reset();}catch(y){}btn.disabled=false;btn.textContent='送信する';fail((x&&x.message&&/[ぁ-ん]/.test(x.message)?x.message:'送信できませんでした。')+'\n時間をおいて再度お試しください。');});
});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(init,1500);
})();
;(function(id){
var ZM={'－':'-','ー':'-','―':'-','‐':'-','−':'-','（':'(','）':')'};
function z(s){return String(s||'').replace(/[０-９Ａ-Ｚａ-ｚ＠．－ー―‐−＿＋（）]/g,function(c){return ZM[c]||String.fromCharCode(c.charCodeAt(0)-65248);});}
function grp(d,a){var o=[],p=0;for(var i=0;i<a.length;i++){o.push(d.substr(p,a[i]));p+=a[i];}return o.join('-');}
function wgTel(s){var t=z(s).replace(/[\s()]/g,'');if(!t)return{v:'',ok:false};
t=t.replace(/^\+81-?0?/,'0');if(/[^0-9\-]/.test(t))return{v:t,ok:false};
var d=t.replace(/-/g,''),u=t.split('-');
if(/^0[1-9]0\d{8}$/.test(d)&&!/^0800/.test(d))return{v:grp(d,[3,4,4]),ok:true};
if(/^0800\d{7}$/.test(d))return{v:grp(d,[4,3,4]),ok:true};
if(/^0(120|570)\d{6}$/.test(d))return{v:grp(d,[4,3,3]),ok:true};
if(/^0[36]\d{8}$/.test(d))return{v:grp(d,[2,4,4]),ok:true};
if(/^0[1-9]\d{8}$/.test(d)&&!/^0[1-9]0/.test(d)){if(u.length===3&&u[0].length>=2&&u[0].length<=5&&u[2].length===4&&u[0].length+u[1].length===6)return{v:t,ok:true};return{v:d,ok:true};}
return{v:t,ok:false};}
var TYPO={'gmial.com':'gmail.com','gmai.com':'gmail.com','gmal.com':'gmail.com','gmali.com':'gmail.com','gamil.com':'gmail.com','gnail.com':'gmail.com','gmail.co':'gmail.com','gmail.con':'gmail.com','gmail.cm':'gmail.com','gmail.co.jp':'gmail.com','gmail.jp':'gmail.com','yahoo.co.jo':'yahoo.co.jp','yaho.co.jp':'yahoo.co.jp','yahooo.co.jp':'yahoo.co.jp','yahoo.cojp':'yahoo.co.jp','yahoo.jp':'yahoo.co.jp','icloud.co':'icloud.com','icloud.con':'icloud.com','iclod.com':'icloud.com','icould.com':'icloud.com','hotmail.co':'hotmail.com','hotmial.com':'hotmail.com','outlook.con':'outlook.com','outlook.co':'outlook.com','docomo.ne.jo':'docomo.ne.jp','ezweb.ne.jo':'ezweb.ne.jp','softbank.ne.jo':'softbank.ne.jp'};
function wgMail(s){var t=z(s).replace(/\s/g,'');var i=t.lastIndexOf('@');if(i<1)return{v:t,ok:false,msg:'メールアドレスに「@」が入っていません。'};
var dm=t.slice(i+1).toLowerCase();t=t.slice(0,i+1)+dm;
if(!/^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.[a-z]{2,}$/.test(t))return{v:t,ok:false};
if(TYPO[dm])return{v:t,ok:false,msg:'「@'+dm+'」は「@'+TYPO[dm]+'」の入力ミスではありませんか？ご確認ください。'};
return{v:t,ok:true};}
var MT='メールアドレスの形式をご確認ください（例：taro@example.com）。',TT='電話番号は市外局番から入力してください（ハイフンは自動で入ります。例：090-1234-5678）。';
function chk(x){if(!x||!x.value)return null;var r=x.type==='tel'?wgTel(x.value):wgMail(x.value);if(r.v!==x.value)x.value=r.v;return r.ok?null:(r.msg||(x.type==='tel'?TT:MT));}
function note(x,msg){var p=x.parentNode.querySelector('.wgv-msg');if(!msg){if(p)p.remove();x.classList.remove('ng');return;}if(!p){p=document.createElement('p');p.className='wgv-msg';p.setAttribute('role','alert');p.style.cssText='color:#c62828;font-size:12px;line-height:1.6;margin:6px 0 0';x.insertAdjacentElement('afterend',p);}p.textContent=msg;x.classList.add('ng');}
function setup(f){f.addEventListener('focusout',function(e){var t=e.target;if(t.name==='name'||t.name==='kana'){t.value=t.value.replace(/[　\s]+/g,' ').trim();}if(t.type==='tel'||t.type==='email')note(t,chk(t));},true);
f.addEventListener('input',function(e){var t=e.target;if((t.type==='tel'||t.type==='email')&&t.parentNode.querySelector('.wgv-msg')){var r=t.type==='tel'?wgTel(t.value):wgMail(t.value);if(r.ok)note(t,null);}},true);
f.addEventListener('submit',function(e){var E=f.elements,err=f.querySelector('.err');function bad(el,msg){e.preventDefault();e.stopImmediatePropagation();f.querySelectorAll('.ng').forEach(function(x){x.classList.remove('ng');});el.classList.add('ng');if(err){err.textContent=msg;err.hidden=false;}el.scrollIntoView({behavior:'smooth',block:'center'});try{el.focus({preventScroll:true});}catch(_){}}
var ks=['name','kana'],ls=['お名前','フリガナ'];for(var i=0;i<2;i++){var el=E[ks[i]];if(!el||!el.value)continue;el.value=el.value.replace(/[　\s]+/g,' ').trim();var v=el.value;if(!v)continue;if(/[0-9０-９@＠#＃$＄%％&＆*＊=＝+＋<>＜＞!！?？_＿]/.test(v))return bad(el,ls[i]+'に数字や記号は使えません。');if(/　/.test(v))return bad(el,ls[i]+'の姓と名の間は、半角スペースで入力してください（全角スペースは使えません）。');if(!/^\S+ \S+$/.test(v))return bad(el,ls[i]+'は、姓と名の間に半角スペースを1つ入れてください。');}
var xs=f.querySelectorAll('input[type=email],input[type=tel]');for(var j=0;j<xs.length;j++){var m=chk(xs[j]);note(xs[j],m);if(m)return bad(xs[j],m);}},true);}
var n=0,t=setInterval(function(){var f=document.getElementById(id);if(f&&!f.dataset.wgv){f.dataset.wgv=1;setup(f);clearInterval(t);}else if(++n>80)clearInterval(t);},250);})('wgbiz-entry');

(function(){try{var q=(location.search+location.hash).toLowerCase();if(q.indexOf("type=saas")<0&&q.indexOf("from=saas")<0)return;var n=0;(function f(){var s=document.getElementById("wb-type");if(s){for(var i=0;i<s.options.length;i++){if(s.options[i].text==="SaaS企業の採用についてのお問い合わせ"){s.selectedIndex=i;s.dispatchEvent(new Event("change",{bubbles:true}));break;}}return;}if(++n<50)setTimeout(f,200);})();}catch(e){}})();

;(function wg_efo_client_(cfg) {
  var tries = 0;
  var init = function () {
    var f = document.getElementById(cfg.form);
    if (!f) { if (tries++ < 60) setTimeout(init, 250); return; }
    if (f.getAttribute('data-efo')) return; f.setAttribute('data-efo', '1');
    if (!document.getElementById('wgefo-css')) {
      var st = document.createElement('style'); st.id = 'wgefo-css';
      st.textContent = '.wgefo-msg{margin:6px 0 0;font-size:13px;line-height:1.6;color:#b42318}.wgefo-left{margin:0 0 12px;text-align:center;font-size:14px;line-height:1.6;color:#063067;font-weight:700}.wgefo-left.ok{color:#2e7d32}.wgefo-restore{margin:0 0 16px;padding:10px 14px;background:#EEF1F5;font-size:13px;line-height:1.7;color:#333;border-radius:2px}.wgefo-restore button{margin-left:8px;padding:0;border:0;background:none;color:#063067;text-decoration:underline;font:inherit;cursor:pointer}';
      document.head.appendChild(st);
    }
    var KEY = cfg.key, TTL = 24 * 60 * 60 * 1000, dirty = false, done = false;
    var el = function (n) { return f.elements[n]; };
    var z2h = function (s) { return String(s).replace(/[！-～]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }); };
    var sp = function (s) { return String(s).replace(/　/g, ' ').replace(/\s+/g, ' ').trim(); };
    var norm = {
      name: function (s) { return sp(s); },
      kana: function (s) { return sp(s).replace(/[ぁ-ゖ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x60); }); },
      mail: function (s) { return z2h(s).replace(/\s+/g, ''); },
      tel: function (s) { return z2h(s).replace(/[ー‐-―−]/g, '-').replace(/\s+/g, ''); }
    };
    var check = {
      name: function (v) { return v && v.indexOf(' ') < 0 ? '姓と名の間にスペースを入れてください。' : ''; },
      kana: function (v) { if (!v) return ''; if (/[^゠-ヿ ]/.test(v)) return 'フリガナはカタカナでご入力ください。'; return v.indexOf(' ') < 0 ? '姓と名の間にスペースを入れてください。' : ''; },
      mail: function (v) { return v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'メールアドレスの形式をご確認ください。' : ''; },
      tel: function (v) { return v && !/^[0-9\-()+]{9,20}$/.test(v) ? '電話番号の形式をご確認ください（例：090-1234-5678）。' : ''; }
    };
    var showMsg = function (input, msg) {
      var box = input.closest('.f') || input.parentNode; var p = box.querySelector('.wgefo-msg');
      if (!msg) { if (p) p.remove(); return; }
      if (!p) { p = document.createElement('p'); p.className = 'wgefo-msg'; p.setAttribute('role', 'alert'); box.appendChild(p); }
      p.textContent = msg;
    };
    var tidy = function (n, withMsg) { var i = el(n); if (!i || !i.value && !withMsg) return; var v = norm[n](i.value); if (v !== i.value) i.value = v; if (withMsg) showMsg(i, check[n](v)); };
    var FIELDS = ['name', 'kana', 'mail', 'tel'].filter(function (n) { return el(n) && el(n).tagName === 'INPUT'; });
    FIELDS.forEach(function (n) {
      var i = el(n);
      i.addEventListener('blur', function () { tidy(n, true); update(); save(); });
      i.addEventListener('input', function () { var box = i.closest('.f') || i.parentNode; if (box.querySelector('.wgefo-msg') && !check[n](norm[n](i.value))) showMsg(i, ''); });
    });
    document.addEventListener('submit', function (e) { if (e.target !== f) return; FIELDS.forEach(function (n) { tidy(n, false); }); }, true);
    var btn = f.querySelector('button[type=submit]');
    var left = document.createElement('p'); left.className = 'wgefo-left'; left.setAttribute('aria-live', 'polite');
    if (btn) btn.parentNode.insertBefore(left, btn);
    var ok1 = function (n) {
      var list = f.querySelectorAll('[name="' + n + '"]'); if (!list.length) return true;
      var a = list[0];
      if (a.type === 'checkbox' || a.type === 'radio') { for (var k = 0; k < list.length; k++) if (list[k].checked) return true; return false; }
      return !!String(a.value || '').trim();
    };
    var update = function () {
      var c = 0;
      (cfg.req || []).forEach(function (r) { var names = [].concat(r); var all = names.every(ok1); if (!all) c++; });
      left.textContent = c ? '必須項目はあと' + c + '項目です' : '必須項目はすべて入力済みです';
      left.className = 'wgefo-left' + (c ? '' : ' ok');
    };
    var fields = function () { return [].slice.call(f.querySelectorAll('input,select,textarea')).filter(function (i) { return i.name && i.name !== 'website' && i.type !== 'file' && i.type !== 'hidden' && i.type !== 'submit' && !/recaptcha/.test(i.name); }); };
    var save = function () {
      if (done) return;
      try { var d = { t: Date.now(), v: {} }; fields().forEach(function (i) { if (i.type === 'checkbox' || i.type === 'radio') { if (i.checked) { (d.v[i.name] = d.v[i.name] || []).push(i.value); } } else if (i.value) { d.v[i.name] = i.value; } }); localStorage.setItem(KEY, JSON.stringify(d)); } catch (x) {}
    };
    var clear = function () { try { localStorage.removeItem(KEY); } catch (x) {} };
    var restore = function () {
      var d = null; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (x) {}
      if (!d || !d.v || Date.now() - d.t > TTL) { clear(); return; }
      var any = false;
      fields().forEach(function (i) { var v = d.v[i.name]; if (v == null) return; if (i.type === 'checkbox' || i.type === 'radio') { if ([].concat(v).indexOf(i.value) > -1) { i.checked = true; any = true; } } else if (!i.value) { i.value = v; any = true; } });
      if (!any) return;
      dirty = true;
      fields().forEach(function (i) { try { i.dispatchEvent(new Event('change', { bubbles: true })); } catch (x) {} });
      var n = document.createElement('p'); n.className = 'wgefo-restore'; n.textContent = '前回ご入力いただいた内容を表示しています。';
      var b = document.createElement('button'); b.type = 'button'; b.textContent = '入力内容を消す';
      b.addEventListener('click', function () { clear(); f.reset(); n.remove(); dirty = false; f.querySelectorAll('.wgefo-msg').forEach(function (p) { p.remove(); }); update(); });
      n.appendChild(b); f.insertBefore(n, f.firstChild);
    };
    f.addEventListener('input', function (e) { if (e.isTrusted) dirty = true; update(); save(); });
    f.addEventListener('change', function (e) { if (e.isTrusted) dirty = true; update(); save(); });
    window.addEventListener('beforeunload', function (e) { if (dirty && !done) { e.preventDefault(); e.returnValue = ''; } });
    var dn = document.getElementById(cfg.done);
    if (dn && window.MutationObserver) { new MutationObserver(function () { if (!dn.hidden) { done = true; dirty = false; clear(); } }).observe(dn, { attributes: true, attributeFilter: ['hidden'] }); }
    restore(); update();
  };
  init();
})({"form":"wgbiz-entry","done":"wgbiz-done","key":"wgbiz-draft-v1","req":["org","site","dept","name","kana","mail","tel","type","source","message","agree"]});
