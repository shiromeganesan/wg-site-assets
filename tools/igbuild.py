import re,sys
F='font-family:"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic Medium","Yu Gothic",YuGothic,Meiryo,"Noto Sans CJK JP",sans-serif!important;letter-spacing:.02em!important;box-sizing:border-box;'
S={
'box':'margin:20px 0 8px;padding:16px 14px;background:#fff;border:1px solid #d9e1ec;color:#1f2a37;text-align:left',
'ttl':'margin:0 0 12px;font-size:13px;font-weight:700;color:#063067;line-height:1.5',
'row':'display:flex;flex-wrap:wrap;gap:8px',
'tile':'flex:1 1 190px;min-width:0;background:#F4F8FC;padding:12px 8px;text-align:center',
'big':'display:block;font-size:26px;font-weight:800;color:#063067;line-height:1.25;white-space:nowrap',
'bigs':'display:block;font-size:20px;font-weight:800;color:#063067;line-height:1.3;white-space:nowrap;padding-top:4px',
'u':'font-size:.55em;font-weight:700;margin-left:1px',
'lab':'display:block;font-size:12px;color:#3d4a5c;line-height:1.5;margin-top:4px',
'note':'margin:10px 0 0;font-size:11px;color:#6b7a90;line-height:1.6',
'bar':'display:flex;height:30px;margin:6px 0 4px;overflow:hidden',
'seg':'display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff;background:#063067;white-space:nowrap;padding:0 6px',
'seg2':'display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#063067;background:#C8DCF1;white-space:nowrap;padding:0 6px',
'card':'border:1px solid #d9e1ec;background:#fff;padding:12px;margin:0 0 8px',
'cardh':'display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:12px;color:#6b7a90;line-height:1.4',
'age':'display:inline-block;background:#063067;color:#fff!important;font-size:12px;font-weight:700;padding:2px 8px;line-height:1.5',
'ba':'display:flex;align-items:stretch;gap:6px',
'bf':'flex:1 1 0;min-width:0;background:#F4F8FC;padding:8px;font-size:12px;line-height:1.5;color:#3d4a5c',
'af':'flex:1 1 0;min-width:0;background:#EAF2FB;padding:8px;font-size:12px;line-height:1.5;color:#1f2a37;border-left:3px solid #063067',
'arr':'flex:0 0 auto;align-self:center;color:#063067;font-size:14px;font-weight:700',
'sal':'display:block;font-size:17px;font-weight:800;color:#063067;line-height:1.3;margin-top:2px;white-space:nowrap',
'sal0':'display:block;font-size:15px;font-weight:700;color:#3d4a5c;line-height:1.3;margin-top:2px;white-space:nowrap',
'tl':'list-style:none;margin:0;padding:0',
'tli':'position:relative;padding:0 0 14px 26px;margin:0;border-left:2px solid #C8DCF1;margin-left:7px',
'tlil':'position:relative;padding:0 0 0 26px;margin:0;border-left:2px solid transparent;margin-left:7px',
'dot':'position:absolute;left:-8px;top:2px;width:14px;height:14px;border-radius:50%;background:#063067',
'dot2':'position:absolute;left:-8px;top:2px;width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid #063067',
'tlt':'display:block;font-size:12px;font-weight:700;color:#063067;line-height:1.5',
'tlb':'display:block;font-size:13.5px;color:#1f2a37;line-height:1.6;font-weight:700',
'tls':'display:block;font-size:12px;color:#3d4a5c;line-height:1.6',
'col':'flex:1 1 260px;min-width:0;padding:14px 12px;border:1px solid #d9e1ec;background:#fff',
'colw':'flex:1 1 260px;min-width:0;padding:14px 12px;border:2px solid #063067;background:#F4F8FC',
'colh':'margin:0 0 8px;font-size:13.5px;font-weight:700;line-height:1.5;text-align:center',
'step':'display:flex;align-items:center;gap:6px;margin:0 0 6px;font-size:12.5px;line-height:1.5',
'sn':'flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#063067;color:#fff!important;font-size:11px;font-weight:700',
'sn0':'flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#d9e1ec;color:#3d4a5c!important;font-size:11px;font-weight:700',
'hub':'display:flex;flex-wrap:wrap;align-items:stretch;gap:6px',
'side':'flex:1 1 200px;min-width:0;background:#F4F8FC;padding:12px',
'center':'flex:1 1 140px;min-width:0;background:#063067;color:#fff!important;padding:12px 8px;text-align:center;display:flex;flex-direction:column;justify-content:center',
'sideh':'display:block;font-size:13px;font-weight:700;color:#063067;margin:0 0 6px;line-height:1.5',
'li':'display:block;font-size:12px;line-height:1.6;color:#1f2a37;padding-left:12px;position:relative;margin:0 0 3px',
'cs':'margin:8px 0 0;padding:10px 12px;border:1px dashed #9fb3cc;font-size:12px;line-height:1.6;color:#3d4a5c',
'chips':'display:flex;flex-wrap:wrap;gap:6px',
'chip':'display:inline-block;padding:6px 10px;border:1px solid #063067;color:#063067!important;font-size:12px;font-weight:700;line-height:1.4;background:#fff',
}
def build(src):
    def rep(m):
        cls=m.group(1).split();st=F+';'.join(S[c] for c in cls if c in S)
        extra=m.group(2) or ''
        return 'style="'+st.replace('"','&quot;')+(';'+extra if extra else '')+'"'
    out=re.sub(r'class="([^"]+)"(?:\s+css="([^"]*)")?',rep,src)
    out=re.sub(r'css="([^"]*)"',lambda m:'style="'+F.replace('"','&quot;')+m.group(1)+'"',out)
    return out
if __name__=='__main__':
    src=open(sys.argv[1]).read();open(sys.argv[2],'w').write(build(src))
