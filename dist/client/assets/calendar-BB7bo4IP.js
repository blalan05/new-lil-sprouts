import{C as e,L as t,M as n,N as r,O as i,V as a,W as o,X as s,b as c,d as l,f as u,k as d,l as f,q as p,s as m,xt as h,z as g}from"./web-BKygQrWf.js";import{i as _}from"./schedule-lXN7DVcu.js";import{n as v,t as y}from"./PageContent-BFsyzYLL.js";import{a as b,i as x,t as S}from"./datetime-BmoZ_SHX.js";var C=t(`<div class="no-print wa-stack wa-gap-m"><wa-button href=/reports appearance=plain size=small>← Back to Reports</wa-button><!$><!/><div class="wa-cluster wa-gap-m"style=flex-wrap:wrap><div><label style=display:block;margin-bottom:0.25rem;font-size:0.875rem;color:var(--color-text);font-weight:500>Month</label><select style="padding:0.5rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:0.875rem"></select></div><div><label style=display:block;margin-bottom:0.25rem;font-size:0.875rem;color:var(--color-text);font-weight:500>Year</label><select style="padding:0.5rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:0.875rem">`,1),w=t(`<div class=print-header style=margin-bottom:1rem;text-align:center><h1 class="print-title no-print"style="font-size:1.75rem;font-weight:700;color:var(--color-text);margin:0 0 0.5rem 0">Care Sessions Calendar</h1><div class=print-month style=font-size:1.125rem;color:var(--color-text);margin-bottom:0.5rem></div><div class=print-summary style=font-size:0.875rem;color:var(--color-text-muted)>Total Sessions: <!$><!/> | Total Hours: <!$><!/>h`),T=t(`<div class=calendar-container style="background-color:var(--color-surface);border-radius:8px;border:1px solid var(--color-border);overflow:hidden"><div class=calendar-day-headers style="display:grid;grid-template-columns:repeat(7, 1fr);background-color:var(--color-surface-muted);borderBottom:2px solid var(--color-border)"></div><!$><!/>`),E=t(`<style>
          @media print {
            .no-print {
              display: none !important;
            }

            /* Optimize for landscape orientation - single page */
            @page {
              size: landscape;
              margin: 0.05in 0.2in;
            }

            * {
              box-sizing: border-box;
            }

            html, body {
              margin: 0 !important;
              padding: 0 !important;
              height: 100% !important;
            }

            /* Container optimization */
            div[style*="max-width"] {
              max-width: 100% !important;
              padding: 0 !important;
              margin: 0 !important;
              height: 100% !important;
            }

            /* Ultra-compact header for single page - override all inline styles */
            .print-header {
              page-break-after: avoid;
              margin-bottom: 0.05rem !important;
              padding: 0 !important;
              line-height: 1 !important;
              height: auto !important;
              text-align: center !important;
            }

            /* Hide title in print */
            .print-header h1.print-title,
            .print-title {
              display: none !important;
            }

            /* Month name - bigger for print */
            .print-header .print-month,
            .print-month {
              font-size: 0.85rem !important;
              margin: 0 0 0.02rem 0 !important;
              padding: 0 !important;
              line-height: 1 !important;
              display: block !important;
              font-weight: 600 !important;
            }

            /* Summary - show in print with appropriate size */
            .print-header .print-summary,
            .print-summary {
              font-size: 0.65rem !important;
              margin: 0 !important;
              padding: 0 !important;
              line-height: 1 !important;
              display: block !important;
            }

            /* Calendar container - maximize space */
            .calendar-container {
              page-break-inside: avoid;
              border-radius: 0 !important;
              border: 1px solid #2d3748 !important;
              margin-top: 0.02rem !important;
              height: calc(100% - 0.2in) !important;
              display: flex !important;
              flex-direction: column !important;
            }

            /* Day headers - ultra compact */
            .calendar-day-headers {
              padding: 0.08rem 0.06rem !important;
              border-bottom: 1px solid #2d3748 !important;
              flex-shrink: 0 !important;
            }

            .calendar-day-header {
              padding: 0.08rem 0.06rem !important;
              font-size: 0.6rem !important;
              font-weight: 700 !important;
              line-height: 1 !important;
            }

            /* Calendar grid - ensure proper layout */
            .calendar-grid {
              display: grid !important;
              grid-template-columns: repeat(7, 1fr) !important;
              flex: 1 !important;
              min-height: 0 !important;
            }

            /* Calendar day cells - fit on single page with header */
            /* Landscape: 11in - 0.1in margins = 10.9in usable */
            /* Header ~0.12in + Day headers ~0.12in = 0.24in */
            /* Remaining ~10.66in / 6 rows = ~1.78in per row, use 1.15in to be safe */
            .calendar-day-cell {
              min-height: 0 !important;
              height: 1.15in !important;
              max-height: 1.15in !important;
              padding: 0.08rem 0.08rem !important;
              border: 1px solid #cbd5e0 !important;
              overflow: hidden !important;
              display: flex !important;
              flex-direction: column !important;
            }

            /* Date numbers - compact */
            .calendar-day-number {
              font-size: 0.7rem !important;
              margin-bottom: 0.08rem !important;
              line-height: 1 !important;
              flex-shrink: 0 !important;
            }

            /* Sessions container */
            .calendar-sessions {
              gap: 0.08rem !important;
              flex: 1 !important;
              overflow: hidden !important;
              min-height: 0 !important;
            }

            /* Hide "No sessions" text in print */
            .no-sessions-text {
              display: none !important;
            }

            /* Session blocks - ultra compact for print */
            .session-block {
              padding: 0.1rem 0.15rem !important;
              margin-bottom: 0.06rem !important;
              font-size: 0.55rem !important;
              line-height: 1.1 !important;
              border-left-width: 1.5px !important;
            }

            .session-family {
              font-size: 0.6rem !important;
              font-weight: 700 !important;
              margin-bottom: 0.03rem !important;
              line-height: 1.1 !important;
            }

            .session-children {
              font-size: 0.5rem !important;
              margin-bottom: 0.03rem !important;
              line-height: 1.1 !important;
            }

            .session-time {
              font-size: 0.5rem !important;
              line-height: 1.1 !important;
            }
          }
        `),D=t(`<wa-button variant=brand appearance=filled>Print Calendar`,1),O=t(`<option>`),k=t(`<div class=calendar-day-header style=padding:0.75rem;text-align:center;font-weight:600;color:var(--color-text);font-size:0.875rem>`),A=t(`<div class=calendar-grid style="display:grid;grid-template-columns:repeat(7, 1fr)">`),j=t(`<div style=padding:2rem;text-align:center;color:var(--color-text-muted)>Loading sessions...`),M=t(`<div class=calendar-day-cell style="minHeight:120px;border:1px solid var(--color-border);padding:0.5rem;position:relative"><div class=calendar-day-number style=margin-bottom:0.25rem></div><div class=calendar-sessions style=display:flex;flex-direction:column;gap:0.25rem>`),N=t(`<div class=no-sessions-text style=font-size:0.75rem;color:var(--color-text-subtle);font-style:italic>No sessions`),P=t(`<div class=session-block style="padding:0.25rem 0.375rem;background-color:var(--wa-color-brand-fill-normal);color:#2c5282;border-radius:4px;font-size:0.7rem;line-height:1.3;border-left:2px solid #2c5282;margin-bottom:0.2rem"><div class=session-family style=font-weight:600;font-size:0.7rem;margin-bottom:0.125rem></div><!$><!/><div class=session-time style=font-size:0.65rem;color:#1a365d;font-weight:500><!$><!/> - <!$><!/> (<!$><!/>)`),F=t(`<div class=session-children style=font-size:0.65rem;color:var(--color-text);margin-bottom:0.125rem>`);function I(){let t=new Date,m=t.getMonth()===0?11:t.getMonth()-1,I=t.getMonth()===0?t.getFullYear()-1:t.getFullYear(),[L,R]=s(I),[z,B]=s(m),V=p(()=>{let e=L(),t=z();return{start:new Date(e,t,1),end:new Date(e,t+1,0,23,59,59)}}),H=p(()=>{let e=V();return _(e.start,e.end)}),U=e=>{let t=e instanceof Date?e:new Date(e);return isNaN(t.getTime())?(console.error(`Invalid date:`,e),`Invalid`):x(t)},W=(e,t)=>`${((t.getTime()-e.getTime())/36e5).toFixed(1)}h`,G=p(()=>{let e=L(),t=z(),n=new Date(e,t,1);new Date(e,t+1,0);let r=new Date(n);r.setDate(r.getDate()-r.getDay());let i=[],a=new Date(r);for(let e=0;e<42;e++)i.push(new Date(a)),a.setDate(a.getDate()+1);return i}),K=e=>e.getMonth()===z()&&e.getFullYear()===L(),q=e=>{let t=H();if(!t||t.length===0)return[];let n=e.getFullYear(),r=e.getMonth(),i=e.getDate();return t.filter(e=>{let t=S(e.scheduledStart);return!isNaN(t.getTime())&&b(t,new Date(n,r,i))}).sort((e,t)=>S(e.scheduledStart).getTime()-S(t.scheduledStart).getTime())},J=()=>{window.print()},Y=p(()=>new Date(L(),z(),1).toLocaleDateString(`en-US`,{month:`long`,year:`numeric`})),X=p(()=>{let e=H()||[],t=0;for(let n of e){let e=S(n.scheduledStart).getTime(),r=S(n.scheduledEnd).getTime();t+=(r-e)/36e5}return t.toFixed(1)}),Z=p(()=>H()?.length||0);return o(y,{get children(){return[(()=>{var e=l(C),r=e.firstChild,a=r.nextSibling,[s,p]=u(a.nextSibling),m=s.nextSibling.firstChild,_=m.firstChild.nextSibling,y=m.nextSibling.firstChild.nextSibling;return r._$owner=h(),c(e,o(v,{title:`Care Sessions Calendar`,get description(){return Y()},get actions(){var e=l(D);return e._$$click=J,e._$owner=h(),i(),e}}),s,p),_.addEventListener(`change`,e=>B(parseInt(e.currentTarget.value))),c(_,d(()=>Array.from({length:12},(e,t)=>(()=>{var e=l(O);return n(e,`value`,t),c(e,d(()=>new Date(L(),t,1).toLocaleDateString(`en-US`,{month:`long`}))),e})()))),y.addEventListener(`change`,e=>R(parseInt(e.currentTarget.value))),c(y,d(()=>Array.from({length:5},(e,r)=>{let i=t.getFullYear()-r;var a=l(O);return n(a,`value`,i),c(a,i),a}))),f(()=>({e:z(),t:L(),a:g()}),({e,t,a:r},i)=>{(e!==i?.e||!r)&&n(_,`value`,e),(t!==i?.t||!r)&&n(y,`value`,t)}),e})(),(()=>{var e=l(w),t=e.firstChild.nextSibling,n=t.nextSibling,r=n.firstChild.nextSibling,[i,a]=u(r.nextSibling),o=i.nextSibling.nextSibling,[s,f]=u(o.nextSibling);return c(t,d(()=>Y())),c(n,d(()=>Z()),i,a),c(n,d(()=>X()),s,f),e})(),(()=>{var n=l(T),i=n.firstChild,s=i.nextSibling,[f,m]=u(s.nextSibling);return c(i,o(a,{each:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],children:e=>(()=>{var t=l(k);return c(t,e),t})()})),c(n,d((()=>{var n=e(()=>H()!==void 0);return()=>n()?(()=>{var n=l(A);return c(n,o(a,{get each(){return G()},children:n=>{let i=p(()=>H()?q(n):[]),s=K(n),f=n.getDate()===t.getDate()&&n.getMonth()===t.getMonth()&&n.getFullYear()===t.getFullYear();var m=l(M),h=m.firstChild,g=h.nextSibling;return r(m,`background-color`,s?`var(--color-surface)`:`var(--color-surface-muted)`),r(h,`font-weight`,f?`700`:`400`),r(h,`color`,s?`var(--color-text)`:`var(--color-text-subtle)`),r(h,`font-size`,f?`1rem`:`0.875rem`),c(h,d(()=>n.getDate())),c(g,d((()=>{var t=e(()=>i().length>0);return()=>t()?o(a,{get each(){return q(n)},children:t=>{let n=S(t.scheduledStart),r=S(t.scheduledEnd),i=W(n,r);var a=l(P),o=a.firstChild,s=o.nextSibling,[f,p]=u(s.nextSibling),m=f.nextSibling,h=m.firstChild,[g,_]=u(h.nextSibling),v=g.nextSibling.nextSibling,[y,b]=u(v.nextSibling),x=y.nextSibling.nextSibling,[C,w]=u(x.nextSibling);return c(o,d(()=>t.family.familyName)),c(a,d((()=>{var n=e(()=>!!(t.children&&t.children.length>0));return()=>n()?(()=>{var e=l(F);return c(e,d(()=>t.children.map(e=>`${e.firstName} ${e.lastName}`).join(`, `))),e})():void 0})()),f,p),c(m,d(()=>U(n)),g,_),c(m,d(()=>U(r)),y,b),c(m,i,C,w),a}}):l(N)})())),m}})),n})():l(j)})()),f,m),n})(),l(E)]}})}m([`click`]);export{I as default};