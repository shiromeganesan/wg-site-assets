(function(d){var f=d.querySelector('#mz-band-dmj');if(!f)return 'noband';
var leg=f.querySelector('div[role=img]').nextElementSibling;
var sq='display:inline-block;width:12px;height:12px;vertical-align:-1px;margin-right:8px;flex:none';
var row='display:flex;align-items:baseline;margin:0 0 4px!important;font-size:14px!important;line-height:1.6!important;color:#063067!important;font-weight:700!important';
var n=d.createElement('div');n.style.marginTop='10px';
n.innerHTML='<p style="'+row+'"><span style="'+sq+';background:#063067"></span><span>①マーケター（全般）　41.9%</span></p><p style="'+row+'"><span style="'+sq+';background:#D6E6F5;border:1px solid #9fb8d6;box-sizing:border-box"></span><span>②〜⑪の専門職10職種　58.1%</span></p>';
leg.replaceWith(n);return 'band2';})
