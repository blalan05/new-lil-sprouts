import{A as e,C as t,L as n,M as r,O as i,U as a,V as o,W as s,X as c,b as l,d as u,f as d,i as f,k as p,l as m,s as h,xt as g,z as _}from"./web-BKygQrWf.js";import{r as v}from"./families-CfL57Lzf.js";import{i as y,n as b,t as x}from"./reports-EzbcnG3H.js";import{n as S,t as C}from"./PageContent-BFsyzYLL.js";import{i as w}from"./datetime-BmoZ_SHX.js";import{n as T}from"./money-display-BdSv_jQN.js";var E=n(`<wa-button href=/reports appearance=plain size=small>← Back to Reports`,1),D=n(`<div style="background-color:var(--color-surface);padding:1.5rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1);margin-bottom:2rem"><div style=display:flex;gap:1rem;flex-wrap:wrap;align-items:end><div style=flex:1;min-width:200px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>Year</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"></select></div><div style=flex:1;min-width:200px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>View Mode</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"><option value=all>All Families</option><option value=single>Single Family</option></select></div><!$><!/>`),O=n(`<div style="background-color:var(--color-surface);padding:3rem;border-radius:8px;border:1px solid var(--color-border);text-align:center"><div style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:0.5rem>Select a family to view their year-end report</div><div style=color:var(--color-text-muted)>Choose a family from the dropdown above to generate their report for <!$><!/>.`),k=n(`<option>`),A=n(`<div style=flex:2;min-width:250px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>Family</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"><option value>Select a family...</option><!$><!/>`),j=n(`<option><!$><!/> (<!$><!/>)`),M=n(`<div style="background-color:var(--color-surface);padding:2rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1)"><div style=display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem;flex-wrap:wrap;gap:1rem><h2 style=font-size:1.5rem;font-weight:700;color:var(--color-text)><!$><!/> - <!$><!/> Report</h2><div style=display:flex;gap:0.5rem;flex-wrap:wrap><button style="padding:0.75rem 1.5rem;background-color:var(--color-text);color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:600;transition:background-color 0.2s">📄 Print/PDF</button><button style="padding:0.75rem 1.5rem;background-color:#38a169;color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:600;transition:background-color 0.2s">📊 Export CSV</button></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Family Information</h3><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(250px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Family Name</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Parent/Guardian</div><div style=font-weight:600;color:var(--color-text)></div></div><!$><!/><!$><!/></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Children</h3><div style=display:flex;flex-wrap:wrap;gap:1rem></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Sessions (<!$><!/>)</h3><div style=overflow:auto><table style=width:100%;border-collapse:collapse><thead><tr style=background-color:var(--color-surface-muted)><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Date</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Service</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Children</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Time</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Hours</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Rate</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Amount</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Total</th></tr></thead><tbody></tbody></table></div></div><div style="padding:1.5rem;background-color:var(--color-surface-muted);border-radius:8px;border:1px solid var(--color-border)"><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Summary</h3><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Sessions</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Hours</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)><!$><!/> hrs</div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Amount</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Paid</div><div style=font-size:1.5rem;font-weight:700;color:#38a169></div></div><!$><!/></div></div><!$><!/>`),ee=n(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Email</div><div style=font-weight:600;color:var(--color-text)>`),te=n(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Phone</div><div style=font-weight:600;color:var(--color-text)>`),ne=n(`<div style="padding:1rem;background-color:var(--color-surface-muted);border-radius:4px;border:1px solid var(--color-border)"><div style=font-weight:600;color:var(--color-text)><!$><!/> <!$><!/></div><div style=font-size:0.875rem;color:var(--color-text-muted)>Age <!$><!/> as of <!$><!/>`),N=n(`<tr><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"><!$><!/> - <!$><!/></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right;font-weight:600">`),re=n(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Outstanding</div><div style=font-size:1.5rem;font-weight:700;color:#e53e3e>`),ie=n(`<div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Standalone Expenses (<!$><!/>)</h3><div style="background-color:var(--color-surface);border-radius:8px;border:1px solid var(--color-border);overflow:hidden"><table style=width:100%;border-collapse:collapse><thead><tr style="background-color:var(--color-surface-muted);border-bottom:2px solid var(--color-border)"><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Date</th><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Description</th><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Category</th><th style=padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text)>Amount</th></tr></thead><tbody><!$><!/><tr style=background-color:var(--color-surface-muted);font-weight:700><td colSpan=3 style=padding:0.75rem;text-align:right>Total Standalone Expenses:</td><td style=padding:0.75rem;text-align:right>`),ae=n(`<tr style="border-bottom:1px solid var(--color-border)"><td style=padding:0.75rem></td><td style=padding:0.75rem></td><td style=padding:0.75rem><span style="display:inline-block;padding:0.25rem 0.75rem;border-radius:12px;font-size:0.875rem;font-weight:600;background-color:#e6fffa;color:#234e52"></span></td><td style=padding:0.75rem;text-align:right;font-weight:600>`),P=n(`<div style=display:flex;flex-direction:column;gap:1.5rem><h2 style=font-size:1.5rem;font-weight:700;color:var(--color-text)>All Families - <!$><!/> Reports</h2><!$><!/>`),F=n(`<div style="background-color:var(--color-surface);padding:1.5rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1)"><div style=display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:1rem><div><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:0.25rem></h3><div style=font-size:0.875rem;color:var(--color-text-muted)></div></div><a style="padding:0.5rem 1rem;background-color:var(--color-text);color:#fff;text-decoration:none;border-radius:4px;font-weight:600;transition:background-color 0.2s">View Full Report</a></div><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Sessions</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Hours</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Total Amount</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Paid</div><div style=font-weight:600;color:#38a169></div></div><!$><!/>`),I=n(`<div><div style=font-size:0.875rem;color:var(--color-text-muted)>Outstanding</div><div style=font-weight:600;color:#e53e3e>`);function L(){let n=new Date().getFullYear(),[h,L]=c(n),[R,z]=c(``),[B,V]=c(`all`),H=createMemo(()=>x()),U=createMemo(()=>{let e=R(),t=h();return e&&t?y(e,t):null}),W=createMemo(()=>{let e=h();return B()===`all`&&e?b(e):null}),G=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(Number(String(e??0).replace(/[$,\s]/g,``))||0),K=e=>new Date(e).toLocaleDateString(`en-US`,{year:`numeric`,month:`short`,day:`numeric`}),q=e=>w(e),oe=e=>{let t=[];t.push(`Year-End Report ${h()} - ${e.familyName}`),t.push(``),t.push(`Family Information`),t.push(`Family Name,${e.familyName}`),t.push(`Parent/Guardian,${e.parentName}`),e.email&&t.push(`Email,${e.email}`),e.phone&&t.push(`Phone,${e.phone}`),t.push(``),t.push(`Children`),t.push(`First Name,Last Name,Date of Birth`),e.children.forEach(e=>{t.push(`${e.firstName},${e.lastName},${new Date(e.dateOfBirth).toLocaleDateString()}`)}),t.push(``),t.push(`Sessions`),t.push(`Date,Service,Children,Start Time,End Time,Hours,Rate,Amount,Total`),e.sessions.forEach(e=>{let n=e.children.map(e=>`${e.firstName} ${e.lastName}`).join(`; `);t.push([K(e.date),e.serviceName,`"${n}"`,q(e.startTime),q(e.endTime),T(e.hours,2),e.hourlyRate?G(e.hourlyRate):`N/A`,G(e.sessionAmount),G(e.totalAmount)].join(`,`))}),t.push(``),t.push(`Summary`),t.push(`Total Sessions,${e.totalSessions}`),t.push(`Total Hours,${T(e.totalHours,2)}`),t.push(`Total Amount,${G(e.totalAmount)}`),t.push(`Total Paid,${G(e.totalPaid)}`),e.totalOutstanding>0&&t.push(`Outstanding Balance,${G(e.totalOutstanding)}`),e.standaloneExpenses&&e.standaloneExpenses.length>0&&(t.push(``),t.push(`Standalone Expenses`),t.push(`Date,Description,Category,Amount`),e.standaloneExpenses.forEach(e=>{t.push([K(e.expenseDate),e.description,e.category||`Uncategorized`,G(e.amount)].join(`,`))}),t.push(`Total Standalone Expenses,${G(e.totalStandaloneExpenses)}`));let n=t.join(`
`),r=new Blob([n],{type:`text/csv;charset=utf-8;`}),i=document.createElement(`a`),a=URL.createObjectURL(r);i.setAttribute(`href`,a),i.setAttribute(`download`,`${e.familyName}_YearEnd_${h()}.csv`),i.style.visibility=`hidden`,document.body.appendChild(i),i.click(),document.body.removeChild(i)},se=e=>{let t=window.open(``,`_blank`);if(!t)return;let n=`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Year-End Report - ${e.familyName} - ${h()}</title>
          <style>
            @media print {
              @page {
                margin: 1in;
              }
            }
            body {
              font-family: Arial, sans-serif;
              padding: 2rem;
              max-width: 800px;
              margin: 0 auto;
              color: #2d3748;
            }
            h1 {
              color: #2d3748;
              border-bottom: 3px solid #2d3748;
              padding-bottom: 0.5rem;
              margin-bottom: 1.5rem;
            }
            h2 {
              color: #2d3748;
              margin-top: 2rem;
              margin-bottom: 1rem;
              font-size: 1.25rem;
            }
            .info-section {
              margin: 1.5rem 0;
            }
            .info-row {
              margin: 0.5rem 0;
            }
            .info-label {
              font-weight: 600;
              display: inline-block;
              width: 150px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 1rem 0;
              font-size: 0.875rem;
            }
            th {
              background-color: #2d3748;
              color: white;
              padding: 0.75rem;
              text-align: left;
              font-weight: 600;
            }
            td {
              padding: 0.75rem;
              border-bottom: 1px solid #e2e8f0;
            }
            tr:nth-child(even) {
              background-color: #f7fafc;
            }
            .totals {
              margin-top: 2rem;
              padding: 1rem;
              background-color: #f7fafc;
              border-radius: 4px;
              border: 1px solid #e2e8f0;
            }
            .total-row {
              display: flex;
              justify-content: space-between;
              margin: 0.5rem 0;
              font-size: 1.1rem;
            }
            .total-label {
              font-weight: 600;
            }
            .total-amount {
              font-weight: 700;
              color: #2d3748;
            }
            .footer {
              margin-top: 3rem;
              font-size: 0.875rem;
              color: #718096;
              text-align: center;
              border-top: 1px solid #e2e8f0;
              padding-top: 1rem;
            }
            @media print {
              .no-print {
                display: none;
              }
            }
          </style>
        </head>
        <body>
          <h1>Year-End Report ${h()}</h1>
          
          <div class="info-section">
            <h2>Family Information</h2>
            <div class="info-row">
              <span class="info-label">Family Name:</span>
              <span>${e.familyName}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Parent/Guardian:</span>
              <span>${e.parentName}</span>
            </div>
            ${e.email?`<div class="info-row"><span class="info-label">Email:</span><span>${e.email}</span></div>`:``}
            ${e.phone?`<div class="info-row"><span class="info-label">Phone:</span><span>${e.phone}</span></div>`:``}
            ${e.address?`<div class="info-row"><span class="info-label">Address:</span><span>${e.address}${e.city?`, ${e.city}`:``}${e.state?`, ${e.state}`:``} ${e.zipCode||``}</span></div>`:``}
          </div>

          <div class="info-section">
            <h2>Children</h2>
            <ul>
              ${e.children.map(e=>{let t=new Date(e.dateOfBirth),n=h()-t.getFullYear();return`<li>${e.firstName} ${e.lastName} (Age ${n} as of ${h()})</li>`}).join(``)}
            </ul>
          </div>

          <div class="info-section">
            <h2>Session Details</h2>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Service</th>
                  <th>Children</th>
                  <th>Time</th>
                  <th>Hours</th>
                  <th>Rate</th>
                  <th>Amount</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                ${e.sessions.map(e=>`
                  <tr>
                    <td>${K(e.date)}</td>
                    <td>${e.serviceName}</td>
                    <td>${e.children.map(e=>`${e.firstName} ${e.lastName}`).join(`, `)||`N/A`}</td>
                    <td>${q(e.startTime)} - ${q(e.endTime)}</td>
                    <td>${T(e.hours,2)}</td>
                    <td>${e.hourlyRate?G(e.hourlyRate):`N/A`}</td>
                    <td>${G(e.sessionAmount)}</td>
                    <td>${G(e.totalAmount)}</td>
                  </tr>
                `).join(``)}
              </tbody>
            </table>
          </div>

          <div class="totals">
            <h2>Summary</h2>
            <div class="total-row">
              <span class="total-label">Total Sessions:</span>
              <span class="total-amount">${e.totalSessions}</span>
            </div>
            <div class="total-row">
              <span class="total-label">Total Hours:</span>
              <span class="total-amount">${T(e.totalHours,2)} hours</span>
            </div>
            <div class="total-row">
              <span class="total-label">Total Amount:</span>
              <span class="total-amount">${G(e.totalAmount)}</span>
            </div>
            <div class="total-row">
              <span class="total-label">Total Paid:</span>
              <span class="total-amount">${G(e.totalPaid)}</span>
            </div>
            ${e.totalOutstanding>0?`
              <div class="total-row">
                <span class="total-label">Outstanding Balance:</span>
                <span class="total-amount" style="color: #e53e3e;">${G(e.totalOutstanding)}</span>
              </div>
            `:``}
          </div>

          <div class="footer">
            Generated on ${new Date().toLocaleDateString(`en-US`,{year:`numeric`,month:`long`,day:`numeric`})}
          </div>
        </body>
      </html>
    `;t.document.write(n),t.document.close(),t.focus(),setTimeout(()=>{t.print()},250)};return s(C,{get children(){return[(()=>{var e=u(E);return e._$owner=g(),e})(),s(S,{title:`Year-End Receipt Report`,description:`Generate detailed year-end reports for families with session details, hours, and payment information.`}),(()=>{var e=u(D),i=e.firstChild,a=i.firstChild,c=a.firstChild.nextSibling,f=a.nextSibling,g=f.firstChild.nextSibling,y=f.nextSibling,[b,x]=d(y.nextSibling);return c.addEventListener(`change`,e=>L(parseInt(e.currentTarget.value))),l(c,p(()=>Array.from({length:5},(e,t)=>n-t).map(e=>(()=>{var t=u(k);return r(t,`value`,e),l(t,e),t})()))),g.addEventListener(`change`,e=>{V(e.currentTarget.value),e.currentTarget.value===`all`&&z(``)}),l(i,p((()=>{var e=t(()=>B()===`single`);return()=>e()?(()=>{var e=u(A),t=e.firstChild.nextSibling,n=t.firstChild.nextSibling,[i,a]=d(n.nextSibling);return t.addEventListener(`change`,e=>z(e.currentTarget.value)),l(t,s(o,{get each(){return H()},children:e=>(()=>{var t=u(j),n=t.firstChild,[i,a]=d(n.nextSibling),o=i.nextSibling.nextSibling,[s,c]=d(o.nextSibling);return l(t,p(()=>e.familyName),i,a),l(t,p(()=>v(e.parentFirstName,e.parentLastName,e.familyMembers)),s,c),m(()=>e.id,e=>{r(t,`value`,e)}),t})()}),i,a),m(()=>R(),e=>{r(t,`value`,e)}),e})():void 0})()),b,x),m(()=>({e:h(),t:B(),a:_()}),({e,t,a:n},i)=>{(e!==i?.e||!n)&&r(c,`value`,e),(t!==i?.t||!n)&&r(g,`value`,t)}),e})(),s(a,{get when(){return t(()=>B()===`single`)()&&U()},children:e=>(()=>{var n=u(M),r=n.firstChild,a=r.firstChild,c=a.firstChild,[f,m]=d(c.nextSibling),g=f.nextSibling.nextSibling,[_,v]=d(g.nextSibling),y=a.nextSibling.firstChild,b=y.nextSibling,x=r.nextSibling,S=x.firstChild.nextSibling,C=S.firstChild,w=C.firstChild.nextSibling,E=C.nextSibling,D=E.firstChild.nextSibling,O=E.nextSibling,[k,A]=d(O.nextSibling),j=k.nextSibling,[P,F]=d(j.nextSibling),I=x.nextSibling,L=I.firstChild.nextSibling,R=I.nextSibling,z=R.firstChild,B=z.firstChild.nextSibling,[V,H]=d(B.nextSibling),U=z.nextSibling.firstChild.firstChild.nextSibling,W=R.nextSibling,J=W.firstChild.nextSibling,Y=J.firstChild,ce=Y.firstChild.nextSibling,X=Y.nextSibling,Z=X.firstChild.nextSibling,le=Z.firstChild,[ue,de]=d(le.nextSibling),Q=X.nextSibling,fe=Q.firstChild.nextSibling,$=Q.nextSibling,pe=$.firstChild.nextSibling,me=$.nextSibling,[he,ge]=d(me.nextSibling),_e=W.nextSibling,[ve,ye]=d(_e.nextSibling);return l(a,p(()=>e().familyName),f,m),l(a,p(()=>h()),_,v),y.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`var(--color-text)`}),y.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#1a202c`}),y._$$click=()=>se(e()),b.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`#38a169`}),b.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#2f855a`}),b._$$click=()=>oe(e()),l(w,p(()=>e().familyName)),l(D,p(()=>e().parentName)),l(S,p((()=>{var n=t(()=>!!e().email);return()=>n()?(()=>{var t=u(ee),n=t.firstChild.nextSibling;return l(n,p(()=>e().email)),t})():e().email})()),k,A),l(S,p((()=>{var n=t(()=>!!e().phone);return()=>n()?(()=>{var t=u(te),n=t.firstChild.nextSibling;return l(n,p(()=>e().phone)),t})():e().phone})()),P,F),l(L,s(o,{get each(){return e().children},children:e=>{let t=new Date(e.dateOfBirth),n=h()-t.getFullYear();var r=u(ne),i=r.firstChild,a=i.firstChild,[o,s]=d(a.nextSibling),c=o.nextSibling.nextSibling,[f,m]=d(c.nextSibling),g=i.nextSibling,_=g.firstChild.nextSibling,[v,y]=d(_.nextSibling),b=v.nextSibling.nextSibling,[x,S]=d(b.nextSibling);return l(i,p(()=>e.firstName),o,s),l(i,p(()=>e.lastName),f,m),l(g,n,v,y),l(g,p(()=>h()),x,S),r}})),l(z,p(()=>e().totalSessions),V,H),l(U,s(o,{get each(){return e().sessions},children:e=>(()=>{var n=u(N),r=n.firstChild,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling,s=o.firstChild,[c,f]=d(s.nextSibling),m=c.nextSibling.nextSibling,[h,g]=d(m.nextSibling),_=o.nextSibling,v=_.nextSibling,y=v.nextSibling,b=y.nextSibling;return l(r,p(()=>K(e.date))),l(i,p(()=>e.serviceName)),l(a,p(()=>e.children.map(e=>`${e.firstName} ${e.lastName}`).join(`, `)||`N/A`)),l(o,p(()=>q(e.startTime)),c,f),l(o,p(()=>q(e.endTime)),h,g),l(_,p(()=>T(e.hours,2))),l(v,p((()=>{var n=t(()=>!!e.hourlyRate);return()=>n()?G(e.hourlyRate):`N/A`})())),l(y,p(()=>G(e.sessionAmount))),l(b,p(()=>G(e.totalAmount))),n})()})),l(ce,p(()=>e().totalSessions)),l(Z,p(()=>T(e().totalHours,2)),ue,de),l(fe,p(()=>G(e().totalAmount))),l(pe,p(()=>G(e().totalPaid))),l(J,p((()=>{var n=t(()=>e().totalOutstanding>0);return()=>n()&&(()=>{var t=u(re),n=t.firstChild.nextSibling;return l(n,p(()=>G(e().totalOutstanding))),t})()})()),he,ge),l(n,p((()=>{var n=t(()=>!!(e().standaloneExpenses&&e().standaloneExpenses.length>0));return()=>n()?(()=>{var t=u(ie),n=t.firstChild,r=n.firstChild.nextSibling,[i,a]=d(r.nextSibling),c=n.nextSibling.firstChild.firstChild.nextSibling,f=c.firstChild,[m,h]=d(f.nextSibling),g=m.nextSibling.firstChild.nextSibling;return l(n,p(()=>e().standaloneExpenses.length),i,a),l(c,s(o,{get each(){return e().standaloneExpenses},children:e=>(()=>{var t=u(ae),n=t.firstChild,r=n.nextSibling,i=r.nextSibling,a=i.firstChild,o=i.nextSibling;return l(n,p(()=>K(e.expenseDate))),l(r,p(()=>e.description)),l(a,p(()=>e.category||`Uncategorized`)),l(o,p(()=>G(e.amount))),t})()}),m,h),l(g,p(()=>G(e().totalStandaloneExpenses))),t})():void 0})()),ve,ye),i(),n})()}),s(a,{get when(){return t(()=>B()===`all`)()&&W()},children:n=>(()=>{var r=u(P),i=r.firstChild,a=i.firstChild.nextSibling,[c,_]=d(a.nextSibling),v=i.nextSibling,[y,b]=d(v.nextSibling);return l(i,p(()=>h()),c,_),l(r,s(o,{get each(){return n()},children:n=>(()=>{var r=u(F),i=r.firstChild,a=i.firstChild,o=a.firstChild,s=o.nextSibling,c=a.nextSibling,_=i.nextSibling,v=_.firstChild,y=v.firstChild.nextSibling,b=v.nextSibling,x=b.firstChild.nextSibling,S=b.nextSibling,C=S.firstChild.nextSibling,w=S.nextSibling,E=w.firstChild.nextSibling,D=w.nextSibling,[O,k]=d(D.nextSibling),A=g();return l(o,p(()=>n.familyName)),l(s,p(()=>n.parentName)),c.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`var(--color-text)`}),c.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#1a202c`}),l(y,p(()=>n.totalSessions)),l(x,p(()=>T(n.totalHours,2))),l(C,p(()=>G(n.totalAmount))),l(E,p(()=>G(n.totalPaid))),l(_,p((()=>{var e=t(()=>n.totalOutstanding>0);return()=>e()&&(()=>{var e=u(I),t=e.firstChild.nextSibling;return l(t,p(()=>G(n.totalOutstanding))),e})()})()),O,k),m(()=>`/reports/year-end?family=${n.familyId}&year=${h()}`,(t,n)=>{t!==n&&e(c,`href`,t),f(c,A)}),r})()}),y,b),r})()}),s(a,{get when(){return t(()=>B()===`single`)()&&!R()},get children(){var e=u(O),t=e.firstChild.nextSibling,n=t.firstChild.nextSibling,[r,i]=d(n.nextSibling);return l(t,p(()=>h()),r,i),e}})]}})}h([`click`]);export{L as default};