import{D as e,E as t,G as n,H as r,I as i,N as a,O as o,P as s,R as c,T as l,_ as u,b as d,c as f,i as p,l as m,o as h,pt as g,u as _,z as v}from"./web-Bag6IgjX.js";import{n as y,t as b}from"./PageContent-CSylmAES.js";import{i as x,n as S,t as C}from"./reports-CU-4uz-y.js";import{r as w}from"./families-D2sA82B2.js";import{i as T}from"./datetime-BmoZ_SHX.js";import{n as E}from"./money-display-BdSv_jQN.js";var D=a(`<wa-button href=/reports appearance=plain size=small>← Back to Reports`,1),O=a(`<div style="background-color:var(--color-surface);padding:1.5rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1);margin-bottom:2rem"><div style=display:flex;gap:1rem;flex-wrap:wrap;align-items:end><div style=flex:1;min-width:200px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>Year</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"></select></div><div style=flex:1;min-width:200px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>View Mode</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"><option value=all>All Families</option><option value=single>Single Family</option></select></div><!$><!/>`),k=a(`<div style="background-color:var(--color-surface);padding:3rem;border-radius:8px;border:1px solid var(--color-border);text-align:center"><div style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:0.5rem>Select a family to view their year-end report</div><div style=color:var(--color-text-muted)>Choose a family from the dropdown above to generate their report for <!$><!/>.`),A=a(`<option>`),j=a(`<div style=flex:2;min-width:250px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>Family</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"><option value>Select a family...</option><!$><!/>`),M=a(`<option><!$><!/> (<!$><!/>)`),ee=a(`<div style="background-color:var(--color-surface);padding:2rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1)"><div style=display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem;flex-wrap:wrap;gap:1rem><h2 style=font-size:1.5rem;font-weight:700;color:var(--color-text)><!$><!/> - <!$><!/> Report</h2><div style=display:flex;gap:0.5rem;flex-wrap:wrap><button style="padding:0.75rem 1.5rem;background-color:var(--color-text);color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:600;transition:background-color 0.2s">📄 Print/PDF</button><button style="padding:0.75rem 1.5rem;background-color:#38a169;color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:600;transition:background-color 0.2s">📊 Export CSV</button></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Family Information</h3><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(250px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Family Name</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Parent/Guardian</div><div style=font-weight:600;color:var(--color-text)></div></div><!$><!/><!$><!/></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Children</h3><div style=display:flex;flex-wrap:wrap;gap:1rem></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Sessions (<!$><!/>)</h3><div style=overflow:auto><table style=width:100%;border-collapse:collapse><thead><tr style=background-color:var(--color-surface-muted)><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Date</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Service</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Children</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Time</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Hours</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Rate</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Amount</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Total</th></tr></thead><tbody></tbody></table></div></div><div style="padding:1.5rem;background-color:var(--color-surface-muted);border-radius:8px;border:1px solid var(--color-border)"><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Summary</h3><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Sessions</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Hours</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)><!$><!/> hrs</div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Amount</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Paid</div><div style=font-size:1.5rem;font-weight:700;color:#38a169></div></div><!$><!/></div></div><!$><!/>`),te=a(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Email</div><div style=font-weight:600;color:var(--color-text)>`),ne=a(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Phone</div><div style=font-weight:600;color:var(--color-text)>`),re=a(`<div style="padding:1rem;background-color:var(--color-surface-muted);border-radius:4px;border:1px solid var(--color-border)"><div style=font-weight:600;color:var(--color-text)><!$><!/> <!$><!/></div><div style=font-size:0.875rem;color:var(--color-text-muted)>Age <!$><!/> as of <!$><!/>`),N=a(`<tr><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"><!$><!/> - <!$><!/></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right;font-weight:600">`),ie=a(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Outstanding</div><div style=font-size:1.5rem;font-weight:700;color:#e53e3e>`),ae=a(`<div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Standalone Expenses (<!$><!/>)</h3><div style="background-color:var(--color-surface);border-radius:8px;border:1px solid var(--color-border);overflow:hidden"><table style=width:100%;border-collapse:collapse><thead><tr style="background-color:var(--color-surface-muted);border-bottom:2px solid var(--color-border)"><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Date</th><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Description</th><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Category</th><th style=padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text)>Amount</th></tr></thead><tbody><!$><!/><tr style=background-color:var(--color-surface-muted);font-weight:700><td colSpan=3 style=padding:0.75rem;text-align:right>Total Standalone Expenses:</td><td style=padding:0.75rem;text-align:right>`),oe=a(`<tr style="border-bottom:1px solid var(--color-border)"><td style=padding:0.75rem></td><td style=padding:0.75rem></td><td style=padding:0.75rem><span style="display:inline-block;padding:0.25rem 0.75rem;border-radius:12px;font-size:0.875rem;font-weight:600;background-color:#e6fffa;color:#234e52"></span></td><td style=padding:0.75rem;text-align:right;font-weight:600>`),P=a(`<div style=display:flex;flex-direction:column;gap:1.5rem><h2 style=font-size:1.5rem;font-weight:700;color:var(--color-text)>All Families - <!$><!/> Reports</h2><!$><!/>`),F=a(`<div style="background-color:var(--color-surface);padding:1.5rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1)"><div style=display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:1rem><div><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:0.25rem></h3><div style=font-size:0.875rem;color:var(--color-text-muted)></div></div><a style="padding:0.5rem 1rem;background-color:var(--color-text);color:#fff;text-decoration:none;border-radius:4px;font-weight:600;transition:background-color 0.2s">View Full Report</a></div><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Sessions</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Hours</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Total Amount</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Paid</div><div style=font-weight:600;color:#38a169></div></div><!$><!/>`),I=a(`<div><div style=font-size:0.875rem;color:var(--color-text-muted)>Outstanding</div><div style=font-weight:600;color:#e53e3e>`);function L(){let a=new Date().getFullYear(),[h,L]=n(a),[R,z]=n(``),[B,V]=n(`all`),H=r(()=>C()),U=r(()=>{let e=R(),t=h();return e&&t?x(e,t):null}),W=r(()=>{let e=h();return B()===`all`&&e?S(e):null}),G=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(Number(String(e??0).replace(/[$,\s]/g,``))||0),K=e=>new Date(e).toLocaleDateString(`en-US`,{year:`numeric`,month:`short`,day:`numeric`}),q=e=>T(e),se=e=>{let t=[];t.push(`Year-End Report ${h()} - ${e.familyName}`),t.push(``),t.push(`Family Information`),t.push(`Family Name,${e.familyName}`),t.push(`Parent/Guardian,${e.parentName}`),e.email&&t.push(`Email,${e.email}`),e.phone&&t.push(`Phone,${e.phone}`),t.push(``),t.push(`Children`),t.push(`First Name,Last Name,Date of Birth`),e.children.forEach(e=>{t.push(`${e.firstName},${e.lastName},${new Date(e.dateOfBirth).toLocaleDateString()}`)}),t.push(``),t.push(`Sessions`),t.push(`Date,Service,Children,Start Time,End Time,Hours,Rate,Amount,Total`),e.sessions.forEach(e=>{let n=e.children.map(e=>`${e.firstName} ${e.lastName}`).join(`; `);t.push([K(e.date),e.serviceName,`"${n}"`,q(e.startTime),q(e.endTime),E(e.hours,2),e.hourlyRate?G(e.hourlyRate):`N/A`,G(e.sessionAmount),G(e.totalAmount)].join(`,`))}),t.push(``),t.push(`Summary`),t.push(`Total Sessions,${e.totalSessions}`),t.push(`Total Hours,${E(e.totalHours,2)}`),t.push(`Total Amount,${G(e.totalAmount)}`),t.push(`Total Paid,${G(e.totalPaid)}`),e.totalOutstanding>0&&t.push(`Outstanding Balance,${G(e.totalOutstanding)}`),e.standaloneExpenses&&e.standaloneExpenses.length>0&&(t.push(``),t.push(`Standalone Expenses`),t.push(`Date,Description,Category,Amount`),e.standaloneExpenses.forEach(e=>{t.push([K(e.expenseDate),e.description,e.category||`Uncategorized`,G(e.amount)].join(`,`))}),t.push(`Total Standalone Expenses,${G(e.totalStandaloneExpenses)}`));let n=t.join(`
`),r=new Blob([n],{type:`text/csv;charset=utf-8;`}),i=document.createElement(`a`),a=URL.createObjectURL(r);i.setAttribute(`href`,a),i.setAttribute(`download`,`${e.familyName}_YearEnd_${h()}.csv`),i.style.visibility=`hidden`,document.body.appendChild(i),i.click(),document.body.removeChild(i)},ce=e=>{let t=window.open(``,`_blank`);if(!t)return;let n=`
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
                    <td>${E(e.hours,2)}</td>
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
              <span class="total-amount">${E(e.totalHours,2)} hours</span>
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
    `;t.document.write(n),t.document.close(),t.focus(),setTimeout(()=>{t.print()},250)};return v(b,{get children(){return[(()=>{var e=m(D);return e._$owner=g(),e})(),v(y,{title:`Year-End Receipt Report`,description:`Generate detailed year-end reports for families with session details, hours, and payment information.`}),(()=>{var e=m(O),n=e.firstChild,r=n.firstChild,c=r.firstChild.nextSibling,l=r.nextSibling,p=l.firstChild.nextSibling,g=l.nextSibling,[y,b]=_(g.nextSibling);return c.addEventListener(`change`,e=>L(parseInt(e.currentTarget.value))),u(c,t(()=>Array.from({length:5},(e,t)=>a-t).map(e=>(()=>{var t=m(A);return o(t,`value`,e),u(t,e),t})()))),p.addEventListener(`change`,e=>{V(e.currentTarget.value),e.currentTarget.value===`all`&&z(``)}),u(n,t((()=>{var e=d(()=>B()===`single`);return()=>e()?(()=>{var e=m(j),n=e.firstChild.nextSibling,r=n.firstChild.nextSibling,[a,s]=_(r.nextSibling);return n.addEventListener(`change`,e=>z(e.currentTarget.value)),u(n,v(i,{get each(){return H()},children:e=>(()=>{var n=m(M),r=n.firstChild,[i,a]=_(r.nextSibling),s=i.nextSibling.nextSibling,[c,l]=_(s.nextSibling);return u(n,t(()=>e.familyName),i,a),u(n,t(()=>w(e.parentFirstName,e.parentLastName,e.familyMembers)),c,l),f(()=>e.id,e=>{o(n,`value`,e)}),n})()}),a,s),f(()=>R(),e=>{o(n,`value`,e)}),e})():void 0})()),y,b),f(()=>({e:h(),t:B(),a:s()}),({e,t,a:n},r)=>{e===r?.e&&n||o(c,`value`,e),t===r?.t&&n||o(p,`value`,t)}),e})(),v(c,{get when(){return d(()=>B()===`single`)()&&U()},children:e=>(()=>{var n=m(ee),r=n.firstChild,a=r.firstChild,o=a.firstChild,[s,c]=_(o.nextSibling),f=s.nextSibling.nextSibling,[p,g]=_(f.nextSibling),y=a.nextSibling.firstChild,b=y.nextSibling,x=r.nextSibling,S=x.firstChild.nextSibling,C=S.firstChild,w=C.firstChild.nextSibling,T=C.nextSibling,D=T.firstChild.nextSibling,O=T.nextSibling,[k,A]=_(O.nextSibling),j=k.nextSibling,[M,P]=_(j.nextSibling),F=x.nextSibling,I=F.firstChild.nextSibling,L=F.nextSibling,R=L.firstChild,z=R.firstChild.nextSibling,[B,V]=_(z.nextSibling),H=R.nextSibling.firstChild.firstChild.nextSibling,U=L.nextSibling,W=U.firstChild.nextSibling,J=W.firstChild,le=J.firstChild.nextSibling,Y=J.nextSibling,X=Y.firstChild.nextSibling,ue=X.firstChild,[de,et]=_(ue.nextSibling),Z=Y.nextSibling,tt=Z.firstChild.nextSibling,Q=Z.nextSibling,$=Q.firstChild.nextSibling,nt=Q.nextSibling,[rt,it]=_(nt.nextSibling),at=U.nextSibling,[ot,st]=_(at.nextSibling);return u(a,t(()=>e().familyName),s,c),u(a,t(()=>h()),p,g),y.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`var(--color-text)`}),y.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#1a202c`}),y._$$click=()=>ce(e()),b.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`#38a169`}),b.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#2f855a`}),b._$$click=()=>se(e()),u(w,t(()=>e().familyName)),u(D,t(()=>e().parentName)),u(S,t((()=>{var n=d(()=>!!e().email);return()=>n()?(()=>{var n=m(te),r=n.firstChild.nextSibling;return u(r,t(()=>e().email)),n})():e().email})()),k,A),u(S,t((()=>{var n=d(()=>!!e().phone);return()=>n()?(()=>{var n=m(ne),r=n.firstChild.nextSibling;return u(r,t(()=>e().phone)),n})():e().phone})()),M,P),u(I,v(i,{get each(){return e().children},children:e=>{let n=new Date(e.dateOfBirth),r=h()-n.getFullYear();var i=m(re),a=i.firstChild,o=a.firstChild,[s,c]=_(o.nextSibling),l=s.nextSibling.nextSibling,[d,f]=_(l.nextSibling),p=a.nextSibling,g=p.firstChild.nextSibling,[v,y]=_(g.nextSibling),b=v.nextSibling.nextSibling,[x,S]=_(b.nextSibling);return u(a,t(()=>e.firstName),s,c),u(a,t(()=>e.lastName),d,f),u(p,r,v,y),u(p,t(()=>h()),x,S),i}})),u(R,t(()=>e().totalSessions),B,V),u(H,v(i,{get each(){return e().sessions},children:e=>(()=>{var n=m(N),r=n.firstChild,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling,s=o.firstChild,[c,l]=_(s.nextSibling),f=c.nextSibling.nextSibling,[p,h]=_(f.nextSibling),g=o.nextSibling,v=g.nextSibling,y=v.nextSibling,b=y.nextSibling;return u(r,t(()=>K(e.date))),u(i,t(()=>e.serviceName)),u(a,t(()=>e.children.map(e=>`${e.firstName} ${e.lastName}`).join(`, `)||`N/A`)),u(o,t(()=>q(e.startTime)),c,l),u(o,t(()=>q(e.endTime)),p,h),u(g,t(()=>E(e.hours,2))),u(v,t((()=>{var t=d(()=>!!e.hourlyRate);return()=>t()?G(e.hourlyRate):`N/A`})())),u(y,t(()=>G(e.sessionAmount))),u(b,t(()=>G(e.totalAmount))),n})()})),u(le,t(()=>e().totalSessions)),u(X,t(()=>E(e().totalHours,2)),de,et),u(tt,t(()=>G(e().totalAmount))),u($,t(()=>G(e().totalPaid))),u(W,t((()=>{var n=d(()=>e().totalOutstanding>0);return()=>n()&&(()=>{var n=m(ie),r=n.firstChild.nextSibling;return u(r,t(()=>G(e().totalOutstanding))),n})()})()),rt,it),u(n,t((()=>{var n=d(()=>!!(e().standaloneExpenses&&e().standaloneExpenses.length>0));return()=>n()?(()=>{var n=m(ae),r=n.firstChild,a=r.firstChild.nextSibling,[o,s]=_(a.nextSibling),c=r.nextSibling.firstChild.firstChild.nextSibling,l=c.firstChild,[d,f]=_(l.nextSibling),p=d.nextSibling.firstChild.nextSibling;return u(r,t(()=>e().standaloneExpenses.length),o,s),u(c,v(i,{get each(){return e().standaloneExpenses},children:e=>(()=>{var n=m(oe),r=n.firstChild,i=r.nextSibling,a=i.nextSibling,o=a.firstChild,s=a.nextSibling;return u(r,t(()=>K(e.expenseDate))),u(i,t(()=>e.description)),u(o,t(()=>e.category||`Uncategorized`)),u(s,t(()=>G(e.amount))),n})()}),d,f),u(p,t(()=>G(e().totalStandaloneExpenses))),n})():void 0})()),ot,st),l(),n})()}),v(c,{get when(){return d(()=>B()===`all`)()&&W()},children:n=>(()=>{var r=m(P),a=r.firstChild,o=a.firstChild.nextSibling,[s,c]=_(o.nextSibling),l=a.nextSibling,[y,b]=_(l.nextSibling);return u(a,t(()=>h()),s,c),u(r,v(i,{get each(){return n()},children:n=>(()=>{var r=m(F),i=r.firstChild,a=i.firstChild,o=a.firstChild,s=o.nextSibling,c=a.nextSibling,l=i.nextSibling,v=l.firstChild,y=v.firstChild.nextSibling,b=v.nextSibling,x=b.firstChild.nextSibling,S=b.nextSibling,C=S.firstChild.nextSibling,w=S.nextSibling,T=w.firstChild.nextSibling,D=w.nextSibling,[O,k]=_(D.nextSibling),A=g();return u(o,t(()=>n.familyName)),u(s,t(()=>n.parentName)),c.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`var(--color-text)`}),c.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#1a202c`}),u(y,t(()=>n.totalSessions)),u(x,t(()=>E(n.totalHours,2))),u(C,t(()=>G(n.totalAmount))),u(T,t(()=>G(n.totalPaid))),u(l,t((()=>{var e=d(()=>n.totalOutstanding>0);return()=>e()&&(()=>{var e=m(I),r=e.firstChild.nextSibling;return u(r,t(()=>G(n.totalOutstanding))),e})()})()),O,k),f(()=>`/reports/year-end?family=${n.familyId}&year=${h()}`,(t,n)=>{t!==n&&e(c,`href`,t),p(c,A)}),r})()}),y,b),r})()}),v(c,{get when(){return d(()=>B()===`single`)()&&!R()},get children(){var e=m(k),n=e.firstChild.nextSibling,r=n.firstChild.nextSibling,[i,a]=_(r.nextSibling);return u(n,t(()=>h()),i,a),e}})]}})}h([`click`]);export{L as default};