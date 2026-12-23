import{D as e,E as t,G as n,I as r,N as i,O as a,P as o,R as s,T as c,_ as l,b as u,c as d,i as f,l as p,o as m,pt as h,u as g,z as _}from"./web-Bag6IgjX.js";import{n as v,t as y}from"./PageContent-CSylmAES.js";import{i as b,n as x,t as S}from"./reports-CDYZYrec.js";import{r as C}from"./families-DVk0yY2t.js";import{i as w}from"./datetime-BmoZ_SHX.js";import{n as T}from"./money-display-BdSv_jQN.js";var E=i(`<wa-button href=/reports appearance=plain size=small>← Back to Reports`,1),D=i(`<div style="background-color:var(--color-surface);padding:1.5rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1);margin-bottom:2rem"><div style=display:flex;gap:1rem;flex-wrap:wrap;align-items:end><div style=flex:1;min-width:200px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>Year</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"></select></div><div style=flex:1;min-width:200px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>View Mode</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"><option value=all>All Families</option><option value=single>Single Family</option></select></div><!$><!/>`),O=i(`<div style="background-color:var(--color-surface);padding:3rem;border-radius:8px;border:1px solid var(--color-border);text-align:center"><div style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:0.5rem>Select a family to view their year-end report</div><div style=color:var(--color-text-muted)>Choose a family from the dropdown above to generate their report for <!$><!/>.`),k=i(`<option>`),A=i(`<div style=flex:2;min-width:250px><label style=display:block;margin-bottom:0.5rem;font-weight:600;color:var(--color-text)>Family</label><select style="width:100%;padding:0.75rem;border:1px solid var(--color-border-strong);border-radius:4px;font-size:1rem"><option value>Select a family...</option><!$><!/>`),j=i(`<option><!$><!/> (<!$><!/>)`),M=i(`<div style="background-color:var(--color-surface);padding:2rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1)"><div style=display:flex;justify-content:space-between;align-items:center;margin-bottom:2rem;flex-wrap:wrap;gap:1rem><h2 style=font-size:1.5rem;font-weight:700;color:var(--color-text)><!$><!/> - <!$><!/> Report</h2><div style=display:flex;gap:0.5rem;flex-wrap:wrap><button style="padding:0.75rem 1.5rem;background-color:var(--color-text);color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:600;transition:background-color 0.2s">📄 Print/PDF</button><button style="padding:0.75rem 1.5rem;background-color:#38a169;color:#fff;border:none;border-radius:4px;cursor:pointer;font-weight:600;transition:background-color 0.2s">📊 Export CSV</button></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Family Information</h3><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(250px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Family Name</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Parent/Guardian</div><div style=font-weight:600;color:var(--color-text)></div></div><!$><!/><!$><!/></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Children</h3><div style=display:flex;flex-wrap:wrap;gap:1rem></div></div><div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Sessions (<!$><!/>)</h3><div style=overflow:auto><table style=width:100%;border-collapse:collapse><thead><tr style=background-color:var(--color-surface-muted)><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Date</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Service</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Children</th><th style="padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Time</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Hours</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Rate</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Amount</th><th style="padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text);border:1px solid var(--color-border)">Total</th></tr></thead><tbody></tbody></table></div></div><div style="padding:1.5rem;background-color:var(--color-surface-muted);border-radius:8px;border:1px solid var(--color-border)"><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Summary</h3><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Sessions</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Hours</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)><!$><!/> hrs</div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Amount</div><div style=font-size:1.5rem;font-weight:700;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Total Paid</div><div style=font-size:1.5rem;font-weight:700;color:#38a169></div></div><!$><!/></div></div><!$><!/>`),ee=i(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Email</div><div style=font-weight:600;color:var(--color-text)>`),te=i(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Phone</div><div style=font-weight:600;color:var(--color-text)>`),ne=i(`<div style="padding:1rem;background-color:var(--color-surface-muted);border-radius:4px;border:1px solid var(--color-border)"><div style=font-weight:600;color:var(--color-text)><!$><!/> <!$><!/></div><div style=font-size:0.875rem;color:var(--color-text-muted)>Age <!$><!/> as of <!$><!/>`),N=i(`<tr><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"></td><td style="padding:0.75rem;border:1px solid var(--color-border)"><!$><!/> - <!$><!/></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right"></td><td style="padding:0.75rem;border:1px solid var(--color-border);text-align:right;font-weight:600">`),re=i(`<div><div style=font-size:0.875rem;color:var(--color-text-muted);margin-bottom:0.25rem>Outstanding</div><div style=font-size:1.5rem;font-weight:700;color:#e53e3e>`),ie=i(`<div style=margin-bottom:2rem><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:1rem>Standalone Expenses (<!$><!/>)</h3><div style="background-color:var(--color-surface);border-radius:8px;border:1px solid var(--color-border);overflow:hidden"><table style=width:100%;border-collapse:collapse><thead><tr style="background-color:var(--color-surface-muted);border-bottom:2px solid var(--color-border)"><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Date</th><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Description</th><th style=padding:0.75rem;text-align:left;font-weight:600;color:var(--color-text)>Category</th><th style=padding:0.75rem;text-align:right;font-weight:600;color:var(--color-text)>Amount</th></tr></thead><tbody><!$><!/><tr style=background-color:var(--color-surface-muted);font-weight:700><td colSpan=3 style=padding:0.75rem;text-align:right>Total Standalone Expenses:</td><td style=padding:0.75rem;text-align:right>`),ae=i(`<tr style="border-bottom:1px solid var(--color-border)"><td style=padding:0.75rem></td><td style=padding:0.75rem></td><td style=padding:0.75rem><span style="display:inline-block;padding:0.25rem 0.75rem;border-radius:12px;font-size:0.875rem;font-weight:600;background-color:#e6fffa;color:#234e52"></span></td><td style=padding:0.75rem;text-align:right;font-weight:600>`),P=i(`<div style=display:flex;flex-direction:column;gap:1.5rem><h2 style=font-size:1.5rem;font-weight:700;color:var(--color-text)>All Families - <!$><!/> Reports</h2><!$><!/>`),F=i(`<div style="background-color:var(--color-surface);padding:1.5rem;border-radius:8px;border:1px solid var(--color-border);box-shadow:0 1px 3px rgba(0,0,0,0.1)"><div style=display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;flex-wrap:wrap;gap:1rem><div><h3 style=font-size:1.25rem;font-weight:600;color:var(--color-text);margin-bottom:0.25rem></h3><div style=font-size:0.875rem;color:var(--color-text-muted)></div></div><a style="padding:0.5rem 1rem;background-color:var(--color-text);color:#fff;text-decoration:none;border-radius:4px;font-weight:600;transition:background-color 0.2s">View Full Report</a></div><div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));gap:1rem"><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Sessions</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Hours</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Total Amount</div><div style=font-weight:600;color:var(--color-text)></div></div><div><div style=font-size:0.875rem;color:var(--color-text-muted)>Paid</div><div style=font-weight:600;color:#38a169></div></div><!$><!/>`),I=i(`<div><div style=font-size:0.875rem;color:var(--color-text-muted)>Outstanding</div><div style=font-weight:600;color:#e53e3e>`);function L(){let i=new Date().getFullYear(),[m,L]=n(i),[R,z]=n(``),[B,V]=n(`all`),H=createMemo(()=>S()),U=createMemo(()=>{let e=R(),t=m();return e&&t?b(e,t):null}),W=createMemo(()=>{let e=m();return B()===`all`&&e?x(e):null}),G=e=>new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}).format(Number(String(e??0).replace(/[$,\s]/g,``))||0),K=e=>new Date(e).toLocaleDateString(`en-US`,{year:`numeric`,month:`short`,day:`numeric`}),q=e=>w(e),oe=e=>{let t=[];t.push(`Year-End Report ${m()} - ${e.familyName}`),t.push(``),t.push(`Family Information`),t.push(`Family Name,${e.familyName}`),t.push(`Parent/Guardian,${e.parentName}`),e.email&&t.push(`Email,${e.email}`),e.phone&&t.push(`Phone,${e.phone}`),t.push(``),t.push(`Children`),t.push(`First Name,Last Name,Date of Birth`),e.children.forEach(e=>{t.push(`${e.firstName},${e.lastName},${new Date(e.dateOfBirth).toLocaleDateString()}`)}),t.push(``),t.push(`Sessions`),t.push(`Date,Service,Children,Start Time,End Time,Hours,Rate,Amount,Total`),e.sessions.forEach(e=>{let n=e.children.map(e=>`${e.firstName} ${e.lastName}`).join(`; `);t.push([K(e.date),e.serviceName,`"${n}"`,q(e.startTime),q(e.endTime),T(e.hours,2),e.hourlyRate?G(e.hourlyRate):`N/A`,G(e.sessionAmount),G(e.totalAmount)].join(`,`))}),t.push(``),t.push(`Summary`),t.push(`Total Sessions,${e.totalSessions}`),t.push(`Total Hours,${T(e.totalHours,2)}`),t.push(`Total Amount,${G(e.totalAmount)}`),t.push(`Total Paid,${G(e.totalPaid)}`),e.totalOutstanding>0&&t.push(`Outstanding Balance,${G(e.totalOutstanding)}`),e.standaloneExpenses&&e.standaloneExpenses.length>0&&(t.push(``),t.push(`Standalone Expenses`),t.push(`Date,Description,Category,Amount`),e.standaloneExpenses.forEach(e=>{t.push([K(e.expenseDate),e.description,e.category||`Uncategorized`,G(e.amount)].join(`,`))}),t.push(`Total Standalone Expenses,${G(e.totalStandaloneExpenses)}`));let n=t.join(`
`),r=new Blob([n],{type:`text/csv;charset=utf-8;`}),i=document.createElement(`a`),a=URL.createObjectURL(r);i.setAttribute(`href`,a),i.setAttribute(`download`,`${e.familyName}_YearEnd_${m()}.csv`),i.style.visibility=`hidden`,document.body.appendChild(i),i.click(),document.body.removeChild(i)},se=e=>{let t=window.open(``,`_blank`);if(!t)return;let n=`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Year-End Report - ${e.familyName} - ${m()}</title>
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
          <h1>Year-End Report ${m()}</h1>
          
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
              ${e.children.map(e=>{let t=new Date(e.dateOfBirth),n=m()-t.getFullYear();return`<li>${e.firstName} ${e.lastName} (Age ${n} as of ${m()})</li>`}).join(``)}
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
    `;t.document.write(n),t.document.close(),t.focus(),setTimeout(()=>{t.print()},250)};return _(y,{get children(){return[(()=>{var e=p(E);return e._$owner=h(),e})(),_(v,{title:`Year-End Receipt Report`,description:`Generate detailed year-end reports for families with session details, hours, and payment information.`}),(()=>{var e=p(D),n=e.firstChild,s=n.firstChild,c=s.firstChild.nextSibling,f=s.nextSibling,h=f.firstChild.nextSibling,v=f.nextSibling,[y,b]=g(v.nextSibling);return c.addEventListener(`change`,e=>L(parseInt(e.currentTarget.value))),l(c,t(()=>Array.from({length:5},(e,t)=>i-t).map(e=>(()=>{var t=p(k);return a(t,`value`,e),l(t,e),t})()))),h.addEventListener(`change`,e=>{V(e.currentTarget.value),e.currentTarget.value===`all`&&z(``)}),l(n,t((()=>{var e=u(()=>B()===`single`);return()=>e()?(()=>{var e=p(A),n=e.firstChild.nextSibling,i=n.firstChild.nextSibling,[o,s]=g(i.nextSibling);return n.addEventListener(`change`,e=>z(e.currentTarget.value)),l(n,_(r,{get each(){return H()},children:e=>(()=>{var n=p(j),r=n.firstChild,[i,o]=g(r.nextSibling),s=i.nextSibling.nextSibling,[c,u]=g(s.nextSibling);return l(n,t(()=>e.familyName),i,o),l(n,t(()=>C(e.parentFirstName,e.parentLastName,e.familyMembers)),c,u),d(()=>e.id,e=>{a(n,`value`,e)}),n})()}),o,s),d(()=>R(),e=>{a(n,`value`,e)}),e})():void 0})()),y,b),d(()=>({e:m(),t:B(),a:o()}),({e,t,a:n},r)=>{e===r?.e&&n||a(c,`value`,e),t===r?.t&&n||a(h,`value`,t)}),e})(),_(s,{get when(){return u(()=>B()===`single`)()&&U()},children:e=>(()=>{var n=p(M),i=n.firstChild,a=i.firstChild,o=a.firstChild,[s,d]=g(o.nextSibling),f=s.nextSibling.nextSibling,[h,v]=g(f.nextSibling),y=a.nextSibling.firstChild,b=y.nextSibling,x=i.nextSibling,S=x.firstChild.nextSibling,C=S.firstChild,w=C.firstChild.nextSibling,E=C.nextSibling,D=E.firstChild.nextSibling,O=E.nextSibling,[k,A]=g(O.nextSibling),j=k.nextSibling,[P,F]=g(j.nextSibling),I=x.nextSibling,L=I.firstChild.nextSibling,R=I.nextSibling,z=R.firstChild,B=z.firstChild.nextSibling,[V,H]=g(B.nextSibling),U=z.nextSibling.firstChild.firstChild.nextSibling,W=R.nextSibling,J=W.firstChild.nextSibling,Y=J.firstChild,ce=Y.firstChild.nextSibling,X=Y.nextSibling,Z=X.firstChild.nextSibling,le=Z.firstChild,[ue,de]=g(le.nextSibling),Q=X.nextSibling,et=Q.firstChild.nextSibling,$=Q.nextSibling,tt=$.firstChild.nextSibling,nt=$.nextSibling,[rt,it]=g(nt.nextSibling),at=W.nextSibling,[ot,st]=g(at.nextSibling);return l(a,t(()=>e().familyName),s,d),l(a,t(()=>m()),h,v),y.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`var(--color-text)`}),y.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#1a202c`}),y._$$click=()=>se(e()),b.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`#38a169`}),b.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#2f855a`}),b._$$click=()=>oe(e()),l(w,t(()=>e().familyName)),l(D,t(()=>e().parentName)),l(S,t((()=>{var n=u(()=>!!e().email);return()=>n()?(()=>{var n=p(ee),r=n.firstChild.nextSibling;return l(r,t(()=>e().email)),n})():e().email})()),k,A),l(S,t((()=>{var n=u(()=>!!e().phone);return()=>n()?(()=>{var n=p(te),r=n.firstChild.nextSibling;return l(r,t(()=>e().phone)),n})():e().phone})()),P,F),l(L,_(r,{get each(){return e().children},children:e=>{let n=new Date(e.dateOfBirth),r=m()-n.getFullYear();var i=p(ne),a=i.firstChild,o=a.firstChild,[s,c]=g(o.nextSibling),u=s.nextSibling.nextSibling,[d,f]=g(u.nextSibling),h=a.nextSibling,_=h.firstChild.nextSibling,[v,y]=g(_.nextSibling),b=v.nextSibling.nextSibling,[x,S]=g(b.nextSibling);return l(a,t(()=>e.firstName),s,c),l(a,t(()=>e.lastName),d,f),l(h,r,v,y),l(h,t(()=>m()),x,S),i}})),l(z,t(()=>e().totalSessions),V,H),l(U,_(r,{get each(){return e().sessions},children:e=>(()=>{var n=p(N),r=n.firstChild,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling,s=o.firstChild,[c,d]=g(s.nextSibling),f=c.nextSibling.nextSibling,[m,h]=g(f.nextSibling),_=o.nextSibling,v=_.nextSibling,y=v.nextSibling,b=y.nextSibling;return l(r,t(()=>K(e.date))),l(i,t(()=>e.serviceName)),l(a,t(()=>e.children.map(e=>`${e.firstName} ${e.lastName}`).join(`, `)||`N/A`)),l(o,t(()=>q(e.startTime)),c,d),l(o,t(()=>q(e.endTime)),m,h),l(_,t(()=>T(e.hours,2))),l(v,t((()=>{var t=u(()=>!!e.hourlyRate);return()=>t()?G(e.hourlyRate):`N/A`})())),l(y,t(()=>G(e.sessionAmount))),l(b,t(()=>G(e.totalAmount))),n})()})),l(ce,t(()=>e().totalSessions)),l(Z,t(()=>T(e().totalHours,2)),ue,de),l(et,t(()=>G(e().totalAmount))),l(tt,t(()=>G(e().totalPaid))),l(J,t((()=>{var n=u(()=>e().totalOutstanding>0);return()=>n()&&(()=>{var n=p(re),r=n.firstChild.nextSibling;return l(r,t(()=>G(e().totalOutstanding))),n})()})()),rt,it),l(n,t((()=>{var n=u(()=>!!(e().standaloneExpenses&&e().standaloneExpenses.length>0));return()=>n()?(()=>{var n=p(ie),i=n.firstChild,a=i.firstChild.nextSibling,[o,s]=g(a.nextSibling),c=i.nextSibling.firstChild.firstChild.nextSibling,u=c.firstChild,[d,f]=g(u.nextSibling),m=d.nextSibling.firstChild.nextSibling;return l(i,t(()=>e().standaloneExpenses.length),o,s),l(c,_(r,{get each(){return e().standaloneExpenses},children:e=>(()=>{var n=p(ae),r=n.firstChild,i=r.nextSibling,a=i.nextSibling,o=a.firstChild,s=a.nextSibling;return l(r,t(()=>K(e.expenseDate))),l(i,t(()=>e.description)),l(o,t(()=>e.category||`Uncategorized`)),l(s,t(()=>G(e.amount))),n})()}),d,f),l(m,t(()=>G(e().totalStandaloneExpenses))),n})():void 0})()),ot,st),c(),n})()}),_(s,{get when(){return u(()=>B()===`all`)()&&W()},children:n=>(()=>{var i=p(P),a=i.firstChild,o=a.firstChild.nextSibling,[s,c]=g(o.nextSibling),v=a.nextSibling,[y,b]=g(v.nextSibling);return l(a,t(()=>m()),s,c),l(i,_(r,{get each(){return n()},children:n=>(()=>{var r=p(F),i=r.firstChild,a=i.firstChild,o=a.firstChild,s=o.nextSibling,c=a.nextSibling,_=i.nextSibling,v=_.firstChild,y=v.firstChild.nextSibling,b=v.nextSibling,x=b.firstChild.nextSibling,S=b.nextSibling,C=S.firstChild.nextSibling,w=S.nextSibling,E=w.firstChild.nextSibling,D=w.nextSibling,[O,k]=g(D.nextSibling),A=h();return l(o,t(()=>n.familyName)),l(s,t(()=>n.parentName)),c.addEventListener(`mouseleave`,e=>{e.currentTarget.style.backgroundColor=`var(--color-text)`}),c.addEventListener(`mouseenter`,e=>{e.currentTarget.style.backgroundColor=`#1a202c`}),l(y,t(()=>n.totalSessions)),l(x,t(()=>T(n.totalHours,2))),l(C,t(()=>G(n.totalAmount))),l(E,t(()=>G(n.totalPaid))),l(_,t((()=>{var e=u(()=>n.totalOutstanding>0);return()=>e()&&(()=>{var e=p(I),r=e.firstChild.nextSibling;return l(r,t(()=>G(n.totalOutstanding))),e})()})()),O,k),d(()=>`/reports/year-end?family=${n.familyId}&year=${m()}`,(t,n)=>{t!==n&&e(c,`href`,t),f(c,A)}),r})()}),y,b),i})()}),_(s,{get when(){return u(()=>B()===`single`)()&&!R()},get children(){var e=p(O),n=e.firstChild.nextSibling,r=n.firstChild.nextSibling,[i,a]=g(r.nextSibling);return l(n,t(()=>m()),i,a),e}})]}})}m([`click`]);export{L as default};