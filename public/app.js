const dmData = [
  ["Nuttall & Patel LLP","Tapan Patel","January","Jan 8","Referral (Shawn)","Monthly Bundled $499 · Email-Only $199 · Lead Database $450","Signed Up"],
  ["S E Fleming CPA","Bridgitt Fleming","January","Jan 9","CRM Referral","SE Fleming: Website $99 + Social $299 · High Life CPA: Website $99","Signed Up"],
  ["Canberra Company","Steve Pybrum","January","Jan 20","Webinars","Ads Only Plan $199","Signed Up"],
  ["JRB Consulting Group","Jarred Berman","February","Feb 4","CRM Referral","Website $99 · Google Ads $199 · Yelp Ads $199","Signed Up"],
  ["Harvest Time Tax + Financial Services","Tamecia Shaheed","February","Feb 6","CRM Referral","Yelp Ads $199 · Website $69 (60-day Free Trial)","Signed Up"],
  ["Kruse and Crawford","Rick Kruse","February","Feb 9","CRM Referral","Email Only Plan $199/month","Signed Up"],
  ["Drexler & Associates","Timothy Drexler","February","Feb 13","CRM Referral","Website Custom $199","Signed Up"],
  ["Lugo Advisory","Miguel Lugo","February","Feb 19","CRM Referral","Website $99 + Yelp Ads","Signed Up"],
  ["Jane Watkins Group","Jane Watkins","February","Feb 25","CRM Referral","3-brand plan (Jane Watkins / Koru / Tax Time) · Phases 1–3 · Total $2,589","Signed Up"],
  ["Twenty Two Business Services","Michelle Murphy","March","Mar 5","CRM Referral","Website $99 (free trial) · Social Media $199/month","Signed Up"],
  ["Bateman MacKay LLP","Chris Pickard","March","Mar 12","AAM Conference 2025","Google Ads $199/month","Signed Up"],
  ["Allied Numbers, LLC","Amanda McCormick","March","Mar 27","Direct Calendly","Website Services $99/month","Signed Up"],
];

const cpeData = [
  ["January","Duffy Kruspodin, LLP","Shawna Cloward","CPA Firm","18","3582","Email","Yearly"],
  ["January","Sink Gordon Accountants/Advisors LLP","Justin Minchow","CPA Firm","16","3184","Email","Yearly"],
  ["January","KLRE","Guillermo Rodriguez","CPA Firm","1","199","Email","Yearly"],
  ["January","Wigand Integrated Tax and Advisory","Kendall Chavez","Advisory Firm","5","995","Auto","Yearly"],
  ["January","Elida Craven CPA PLLC","Elida Craven","CPA Firm","3","597","Crisp Chat","Yearly"],
  ["January","OnePoint BFG Wealth Partners","Steven Hemberger","CPA Firm","3","597","Auto","Yearly"],
  ["February","JRB Consulting Group LLC","Jarred Berman","CPA Firm","1","199","CRM Referral","Yearly"],
  ["February","Dept. of Homeland Security – OIG","Devin Polster","Govt. Department","3","597","Inbound Call","Yearly"],
  ["February","NC Dept. of Health and Human Services","Jennifer Baker","Govt. Department","3","597","Crisp Chat","Yearly"],
  ["February","KSM Group CPAs, LLC","Neimi Mousa","CPA Firm","2","398","Rightworks","Yearly"],
  ["March","Community Choice Financial","Michelle Murphy","Lending Company","5","995","Crisp Chat","Yearly"],
  ["March","Saks Global","Sara Leslie","Luxury Retail Brand","45","8955","Email Inquiry","Yearly"],
  ["March","MBE CPAs","Jennifer Richards","CPA Firm","70","20930","Calendly","Yearly"],
];

const offData = [
  [1,"January","Scott Fleming","S E Fleming CPA","USA","Full Time","Web Inquiry","1","CPA Firm","NA"],
  [2,"January","Andy Farkas","Farkas Legacy Tax Solutions LLC","USA","Full Time","NA","—","Accounting & Tax Firm","NA"],
  [3,"January","Martisha Watson","Watson CPA PLLC","USA","Full Time","Crisp Chat","1","CPA Firm","NA"],
  [4,"January","James Jackson","JimmyTax, LLC","USA","Outsourcing","Web Inquiry","1","Accounting & Tax Firm","NA"],
  [5,"January","Carol Dunn","Bookkeeping Done Right LLC","USA","Outsourcing","Web Inquiry","1","Accounting & Tax Firm","NA"],
  [6,"January","Padma Gunupati","PG CPA, PC","USA","Outsourcing","7216 Webinar","1","CPA Firm","NA"],
  [7,"January","Bruce Hovinga","Hovinga Tax Service","USA","Outsourcing","7216 Webinar","1","Accounting & Tax Firm","NA"],
  [8,"January","Chuck Johnson","Chuck Johnson CPA LLC","USA","Outsourcing","NA","1","CPA Firm","NA"],
  [9,"January","Joseph Chan","Tax Crunch Accountancy Corporation","USA","Outsourcing","Web Inquiry","1","Accounting & Tax Firm","NA"],
  [10,"January","Suzanne Metzger","Chatters, Metzger & Co PLLC","USA","Full Time","Crisp Chat","1","Accounting & Tax Firm","NA"],
  [11,"January","Christopher Dulin","DULIN CPA","USA","Full Time","NA","1","CPA Firm","NA"],
  [12,"January","Bevin Conrow","Nerdy Bird Financials, LLC","USA","Full Time","CRM Referral","1","Accounting & Tax Firm","Yes"],
  [13,"February","Jovan Stojanovic","1040Abroad","Canada","Outsourcing","Email Campaign","1","Accounting & Tax Firm","NA"],
  [14,"February","Nisla Love","Choose Love Solutions","USA","Part Time","Web Inquiry","0.5","Accounting & Tax Firm","NA"],
  [15,"February","Shad Allen","Allen & Associates, PLLC","USA","Full Time","LinkedIn Referral","1","Accounting & Tax Firm","NA"],
  [16,"February","Joe Michalski","NMS Certified Public Accountants","USA","Full Time","Email Campaign","1","MRF Firm","NA"],
  [17,"February","Jonathon Duhamel","DECH High Voltage","Canada","Outsourcing","Web Inquiry","1","Business","NA"],
  [18,"February","Michael Flores","Company Startups","USA","Outsourcing","Web Inquiry","1","Accounting & Tax Firm","NA"],
  [19,"February","Sandy Suchoff","Lefstein-Suchoff CPA & Associates, LLC","USA","Outsourcing","Email Campaign","1","CPA Firm","NA"],
  [20,"February","Iyanna Vaughn","Lovely Financials Group","USA","Outsourcing","Lost","1","Accounting & Tax Firm","NA"],
  [21,"February","Sandra Stahl","Swan & Gardiner","USA","Full Time","Web Inquiry","2","CPA Firm","NA"],
  [22,"February","Paul Russell","Olympia Business Services","USA","Outsourcing","Telephone Inquiry","1","Accounting & Tax Firm","NA"],
  [23,"February","Solmaz Batkubaei","Dental CPA","USA","Full Time","Crisp Chat","1","CPA Firm","NA"],
  [24,"February","David Weinstein","David Weinstein MBA CPA CFE","USA","Full Time+Outsourcing","LinkedIn","2","Accounting & Tax Firm","NA"],
  [25,"February","Helene Zheng","Numix","USA","Part Time","Conference","0.5","Accounting & Tax Firm","NA"],
  [26,"February","Joseph Lin","Lin CPA & Associates LLC","USA","Outsourcing","Web Inquiry","2","CPA Firm","NA"],
  [27,"February","Lee Klinger","Klinger & Klinger, LLP","USA","Full Time","Email Campaign","1","CPA Firm","NA"],
  [28,"February","Sabrina Mapes","Strategic Vision Advisory Group","USA","Full Time","Web Inquiry","3","Accounting & Tax Firm","NA"],
  [29,"March","Jennifer Blazer","Top Shelf Services LLC","USA","Outsourcing","Web Inquiry","1","Accounting & Tax Firm","NA"],
  [30,"March","Kyle Park","Park Fowler & Co., PLLC","USA","Full Time","Web Inquiry","1","MRF Firm","NA"],
  [31,"March","Robin Snell","Nested Financial & Tax Planner","USA","Outsourcing","Lost","1","Accounting & Tax Firm","NA"],
  [32,"March","Inna Khayut","Katz Khayut and Stroll","USA","Outsourcing","CRM Referral","0.5","Accounting & Tax Firm","Yes"],
  [33,"March","Luke Smith","Bluepoint Financial, LLC","USA","FT+Outsourcing","CRM Referral","2","Accounting & Tax Firm","Yes"],
  [34,"March","Julian Tolliver","Valor CPAs LLC","USA","Full Time","Lost","1","Accounting & Tax Firm","NA"],
  [35,"March","Corrin Woodard","Anne Arundel Accounting & Taxes","USA","Full Time","LinkedIn","1","Accounting & Tax Firm","NA"],
  [36,"March","Amy Brisson","DeJoy & Co. CPAs, RLLP","USA","Full Time","Referral (Convergence Coaching)","1","MRF Firm","NA"],
  [37,"March","Dipan Mann","Dan Jefferson Tax and Financial Accounting, Inc","USA","Full Time","CRM Referral","1","CPA Firm","Yes"],
  [38,"March","Racquelle Randle","Lola Financial","USA","Full Time","Crisp Chat","1","Accounting & Tax Firm","NA"],
  [39,"March","John Roberts","Attracct Accounting Advisors","USA","Full Time","Client Referral (Brandon Hall)","1","Accounting & Tax Firm","NA"],
];

const S = {
  dm:  { data: dmData,  filtered: dmData.slice(),  sc: -1, sd: 1 },
  cpe: { data: cpeData, filtered: cpeData.slice(), sc: -1, sd: 1 },
  off: { data: offData, filtered: offData.slice(), sc: -1, sd: 1 },
};

function mBadge(m) {
  const c = { January: 'mj', February: 'mf', March: 'mm' }[m] || 'bgr';
  return `<span class="badge ${c}">${m}</span>`;
}

function catBadge(c) {
  const m = { 'Full Time': 'bb', 'Outsourcing': 'bt', 'Part Time': 'bpk', 'FT+Outsourcing': 'bp', 'Full Time+Outsourcing': 'bp' };
  return `<span class="badge ${m[c] || 'bgr'}">${c}</span>`;
}

function srcBadge(s) {
  return s && s !== 'NA'
    ? `<span class="badge bgr" style="font-size:10px">${s}</span>`
    : `<span style="color:#ccc">—</span>`;
}

function renderDM() {
  const b = document.getElementById('dm-b');
  const d = S.dm.filtered;
  if (!d.length) {
    b.innerHTML = '<tr><td colspan="7" class="nodata">No results found</td></tr>';
    document.getElementById('dm-cnt').textContent = '0 rows';
    return;
  }
  b.innerHTML = d.map(r => `<tr>
    <td><strong>${r[0]}</strong></td><td>${r[1]}</td>
    <td>${mBadge(r[2])}</td><td>${r[3]}</td>
    <td><span class="badge bb" style="font-size:10px">${r[4]}</span></td>
    <td style="font-size:11.5px;color:#555;max-width:280px;white-space:normal">${r[5]}</td>
    <td><span class="badge bg">${r[6]}</span></td>
  </tr>`).join('');
  document.getElementById('dm-cnt').textContent = `Showing ${d.length} rows`;
}

function renderCPE() {
  const b = document.getElementById('cpe-b');
  const d = S.cpe.filtered;
  if (!d.length) {
    b.innerHTML = '<tr><td colspan="8" class="nodata">No results found</td></tr>';
    return;
  }
  b.innerHTML = d.map(r => `<tr>
    <td>${mBadge(r[0])}</td>
    <td><strong>${r[1]}</strong></td><td>${r[2]}</td>
    <td><span class="badge bgr">${r[3]}</span></td>
    <td style="text-align:center;font-weight:600">${r[4]}</td>
    <td style="font-weight:700;color:#1a3c6e">$${Number(r[5]).toLocaleString()}</td>
    <td><span class="badge bt" style="font-size:10px">${r[6]}</span></td>
    <td><span class="badge bg">${r[7]}</span></td>
  </tr>`).join('');
  document.getElementById('cpe-cnt').textContent = `Showing ${d.length} rows`;
  const tot = d.reduce((s, r) => s + Number(r[5]), 0);
  const usr = d.reduce((s, r) => s + Number(r[4]), 0);
  document.getElementById('cpe-rv').textContent = '$' + tot.toLocaleString();
  document.getElementById('cpe-usr').textContent = usr;
}

function renderOFF() {
  const b = document.getElementById('off-b');
  const d = S.off.filtered;
  if (!d.length) {
    b.innerHTML = '<tr><td colspan="10" class="nodata">No results found</td></tr>';
    return;
  }
  b.innerHTML = d.map(r => `<tr>
    <td style="color:#bbb;font-size:11px">${r[0]}</td>
    <td>${mBadge(r[1])}</td>
    <td><strong>${r[2]}</strong></td>
    <td style="max-width:200px;white-space:normal;font-size:12px">${r[3]}</td>
    <td><span class="badge ${r[4] === 'Canada' ? 'ba' : 'bgr'}">${r[4]}</span></td>
    <td>${catBadge(r[5])}</td>
    <td style="font-size:11px">${srcBadge(r[6])}</td>
    <td style="text-align:center;font-weight:600;color:#1a3c6e">${r[7]}</td>
    <td><span class="badge bgr" style="font-size:10px">${r[8]}</span></td>
    <td>${r[9] === 'Yes' ? '<span class="badge bg">Yes</span>' : '<span style="color:#ddd">—</span>'}</td>
  </tr>`).join('');
  document.getElementById('off-cnt').textContent = `Showing ${d.length} rows`;
  const stf = d.reduce((s, r) => s + (r[7] === '—' ? 0 : Number(r[7]) || 0), 0);
  document.getElementById('off-stf').textContent = stf;
  document.getElementById('off-tot').textContent = d.length;
}

function ft(t) {
  const q = (document.getElementById(t + '-s').value || '').toLowerCase();
  const mon = document.getElementById(t + '-m').value;
  if (t === 'dm') {
    const src = document.getElementById('dm-src').value;
    S.dm.filtered = S.dm.data.filter(r => {
      if (q && !r.join('|').toLowerCase().includes(q)) return false;
      if (mon && r[2] !== mon) return false;
      if (src && r[4] !== src) return false;
      return true;
    });
    applySort('dm'); renderDM();
  } else if (t === 'cpe') {
    const typ = document.getElementById('cpe-t').value;
    S.cpe.filtered = S.cpe.data.filter(r => {
      if (q && !r.join('|').toLowerCase().includes(q)) return false;
      if (mon && r[0] !== mon) return false;
      if (typ && r[3] !== typ) return false;
      return true;
    });
    applySort('cpe'); renderCPE();
  } else {
    const cat = document.getElementById('off-c').value;
    const firm = document.getElementById('off-f').value;
    const country = document.getElementById('off-co').value;
    const crm = document.getElementById('off-cr').value;
    S.off.filtered = S.off.data.filter(r => {
      if (q && !r.join('|').toLowerCase().includes(q)) return false;
      if (mon && r[1] !== mon) return false;
      if (cat && r[5] !== cat) return false;
      if (firm && r[8] !== firm) return false;
      if (country && r[4] !== country) return false;
      if (crm && r[9] !== crm) return false;
      return true;
    });
    applySort('off'); renderOFF();
  }
}

function st(t, col) {
  const s = S[t];
  s.sd = (s.sc === col) ? s.sd * -1 : 1;
  s.sc = col;
  document.querySelectorAll(`#${t}-tbl th`).forEach((th, i) => {
    th.classList.remove('asc', 'desc');
    if (i === col) th.classList.add(s.sd === 1 ? 'asc' : 'desc');
  });
  applySort(t);
  ({ dm: renderDM, cpe: renderCPE, off: renderOFF }[t])();
}

function applySort(t) {
  const s = S[t];
  if (s.sc < 0) return;
  s.filtered.sort((a, b) => {
    const av = String(a[s.sc] || '');
    const bv = String(b[s.sc] || '');
    const an = parseFloat(av.replace(/[^0-9.]/g, ''));
    const bn = parseFloat(bv.replace(/[^0-9.]/g, ''));
    if (!isNaN(an) && !isNaN(bn)) return (an - bn) * s.sd;
    return av.localeCompare(bv) * s.sd;
  });
}

function switchTab(t) {
  document.querySelectorAll('.tab').forEach((el, i) =>
    el.classList.toggle('active', ['summary', 'dm', 'cpe', 'renewals', 'off'][i] === t)
  );
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + t).classList.add('active');
}

renderDM();
renderCPE();
renderOFF();
