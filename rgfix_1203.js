(function(doc){
var a=doc.querySelector('article.wgmz');if(!a)return'noart';var log=[];
var S='html body article.wgmz:not(#mz0):not(#mz1):not(#mz2):not(#mz3):not(#mz4):not(#mz5) ';
var css=S+'.mz-rgtk>span{white-space:nowrap!important;word-break:keep-all!important}'+S+'.mz-rgtk>span:last-child{transform:translateX(-100%)!important}'+S+'.mz-rgtk>span:first-child{transform:none!important}'+
S+'.mz-hbleg .mz-rgk{display:inline-block!important;margin:0 14px 4px 0!important}'+S+'.mz-hbleg .mz-rgk>i{display:inline-block!important;vertical-align:-1px!important;margin-right:6px!important}';
var st=doc.getElementById('mz-rgfix');if(!st){st=doc.createElement('style');st.id='mz-rgfix';a.insertBefore(st,a.firstChild)}st.textContent=css;log.push('css');
// restore row headers of the seo-content comparison table
[].slice.call(a.querySelectorAll('div.mz-tw')).forEach(function(d){var t=d.querySelector('table');if(!t||d.firstChild===t)return;var txt=[].slice.call(d.childNodes).filter(function(n){return n!==t&&n.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING}).map(function(n){return n.textContent}).join('').replace(/[⁠​\s]/g,'');
 if(txt==='主な役割身につく力向いている人'){var lab=['主な役割','身につく力','向いている人'];while(d.firstChild!==t)d.removeChild(d.firstChild);var rows=t.tBodies[0].rows;for(var i=0;i<rows.length&&i<3;i++){var th=doc.createElement('th');th.setAttribute('scope','row');th.textContent=lab[i];rows[i].insertBefore(th,rows[i].firstChild);}var hr=t.tHead.rows[0];hr.insertBefore(doc.createElement('th'),hr.firstChild);log.push('seotbl');}});
return log.join(',');})
