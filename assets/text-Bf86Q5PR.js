import{At as e,Kt as t,Nt as n,Ut as r,Wt as i,mt as a}from"./dok-modell-ItGVz3se.js";import{i as o}from"./gemein-ZLzKY12c.js";var s=e=>e.replace(/([\\`*_{}[\]<>|~])/g,`\\$1`),c=e=>e.replace(/^(\s*)([#+-]|\d+[.)])(?=\s|$)/,(e,t,n)=>/^\d/.test(n)?`${t}${n.slice(0,-1)}\\${n.at(-1)}`:`${t}\\${n}`);function l(e,l){let u=r(e),d=i(e),f=(e,t=!1)=>e.map(e=>{let t=e.f??{};if(t.note)return u.has(t.note)?`[^${u.get(t.note)}]`:``;if(t.weg)return``;let n=/^(\s*)([\s\S]*?)(\s*)$/.exec(e.t),r=s(n[2]);if(r){t.lage&&(r=`<${t.lage===`hoch`?`sup`:`sub`}>${r}</${t.lage===`hoch`?`sup`:`sub`}>`),t.s&&(r=`~~${r}~~`),t.u&&!t.link&&(r=`<u>${r}</u>`),t.marker&&(r=`<mark>${r}</mark>`),t.i&&(r=`*${r}*`),t.b&&(r=`**${r}**`);let e=a(t.link);e&&(r=`[${r}](${e.replace(/[()\s]/g,encodeURIComponent)})`)}return n[1]+r+n[3]}).join(``).replace(/\u00ad/g,``).replace(/\n/g,t?`<br>`:`  
`),p=e=>{let t=(t,n)=>e.zeilen[t][n]?.A.map(e=>f(e.L,!0)).join(`<br>`).trim()??``,n=e=>`| ${e.join(` | `)} |`,r=e.spalten.length,i=e.zeilen.map((e,n)=>Array.from({length:r},(e,r)=>t(n,r))),a=e.kopf?i.shift():Array.from({length:r},()=>``);return[n(a),n(a.map(()=>`---`)),...i.map(n)].join(`
`)},m=r=>{if(r.art===`tab`)return p(r);if(r.art===`um`)return`---`;if(r.art===`toc`)return[r.titel?`**${s(r.titel)}**\n`:``,...n(e).filter(e=>e.ebene<=r.ebenen).map(e=>`${`   `.repeat(e.ebene-1)}- ${s(`${e.nr?`${e.nr} `:``}${e.text}`)}`)].filter(Boolean).join(`
`);if(r.art===`obj`){let e=r.bild&&l(r.bild);return[e?`![${s(r.alt??r.unter??``)}](${e})`:``,...(r.A??[]).map(e=>f(e.L)).filter(e=>e.trim()),r.unter?`*${s(r.unter)}*`:``].filter(Boolean).join(`

`)}let i=o(e,r),a=f(r.L);return r.stil===`code`?`\`\`\`\n${t(r)}\n\`\`\``:r.stil===`titel`?`# ${a.replace(/ {2}\n/g,` `)}`:i?`${`#`.repeat(i+ +!!e.B.some(e=>e.art===`a`&&e.stil===`titel`&&t(e).trim()))} ${d.has(r.id)?`${d.get(r.id)} `:``}${a.replace(/ {2}\n/g,` `)}`:r.stil===`zitat`?a.split(`
`).map(e=>`> ${e}`).join(`
`):c(a)},h=``,g=null,_=e=>e.liste.ebene,v=[];for(let t of e.B){let e=t.art===`a`&&t.liste,n;if(t.art===`a`&&t.liste){g?.art===`a`&&g.liste||(v=[]),v.length=_(t)+1;let e=v[_(t)]=t.liste.start??(v[_(t)]??0)+1;n=`${`    `.repeat(_(t))}${t.liste.art===`nummer`?`${e}. `:t.liste.art===`haken`?`- [${t.liste.fertig?`x`:` `}] `:`- `}${f(t.L).replace(/\n/g,`\n${`    `.repeat(_(t)+1)}`)}`}else n=m(t);if(!n.trim())continue;let r=e&&g?.art===`a`&&g.liste;t.art===`a`&&t.stil===`code`&&g?.art===`a`&&g.stil===`code`?h=`${h.replace(/\n```$/,``)}\n${n.replace(/^```\n/,``)}`:h+=`${h?r?`
`:`

`:``}${n}`,g=t}let y=e.noten.filter(e=>u.has(e.id)).map(e=>`[^${u.get(e.id)}]: ${f(e.a.L).replace(/\n/g,`
    `)}`);return`${h}${y.length?`\n\n${y.join(`
`)}`:``}\n`}function u(t){let a=r(t),o=i(t),s=n=>{let r=n.L.map(e=>e.f?.weg?``:e.f?.note?`[${a.get(e.f.note)??``}]`:e.t).join(``).replace(/\u00ad/g,``),i=n.liste;return i?`${`  `.repeat(i.ebene)}${i.art===`haken`?i.fertig?`[x]`:`[ ]`:o.get(n.id)??`-`} ${r}`:e(t,n)&&o.has(n.id)?`${o.get(n.id)} ${r}`:r},c=e=>e.zeilen.map(e=>e.map(e=>e?.A.map(s).join(` `).replace(/\n/g,` `).trim()??``).join(`	`).replace(/\t+$/,``)).join(`
`),l=[],u=null;for(let e of t.B){let r=e.art===`a`?s(e):e.art===`tab`?c(e):e.art===`um`?``:e.art===`toc`?[e.titel,...n(t).filter(t=>t.ebene<=e.ebenen).map(e=>`${`  `.repeat(e.ebene-1)}${e.nr?`${e.nr} `:``}${e.text}`)].filter(Boolean).join(`
`):[...(e.A??[]).map(s),e.unter??(e.alt?`[${e.alt}]`:``)].filter(e=>e.trim()).join(`
`);(e.art===`a`||r)&&(l.push(`${l.length?e.art===`a`&&u?.art===`a`&&e.liste&&u.liste?`
`:`

`:``}${r}`),u=e)}let d=t.noten.filter(e=>a.has(e.id)).map(e=>`[${a.get(e.id)}] ${s(e.a)}`);return`${l.join(``).replace(/\n{4,}/g,`


`)}${d.length?`\n\n${d.join(`
`)}`:``}\n`}export{l as alsMarkdown,u as alsText};