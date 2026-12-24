import{r as v,j as e,L as Re,n as N}from"./vendor-react-Cf6apOfG.js";import{c7 as te,c8 as xe,u as ht,d as pt,c9 as mt,h as Le,j as ee,ca as xt,aw as he,c as bt}from"./index-DCLrK8VC.js";import{P as ut}from"./PublicWebsiteRenderer-C3tmRl6M.js";import{M as gt}from"./ModulePageHeader-1OAh_FCt.js";import{T as ft,C as _e,r as Me,aw as vt,bc as yt,e as jt,c as wt,a9 as ze,$ as Ge,S as Fe,at as Nt,g as $t,o as pe,ba as Bt,s as kt,bP as Ct,b_ as St,am as Dt,b$ as Pt,aX as It,a5 as Et,aJ as We,b as Ut}from"./vendor-icons-CDKSofYs.js";import"./vendor-export-BcVtptbU.js";import"./vendor-storage-CipNErYE.js";function a(s){return(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(s){const r={0:"০",1:"১",2:"২",3:"৩",4:"৪",5:"৫",6:"৬",7:"৭",8:"৮",9:"৯"};return String(s).replace(/[0-9]/g,n=>r[n]||n)}function be(s){const r=(s||"").trim().replace(/\/+$/,"");return r?/^https?:\/\//i.test(r)?r:`https://${r}`:""}function se(s){return s==="home"?"/":`/${s}/`}function At(s){const r=be(s.seo.siteUrl||s.institution.officialWebsite),n={"@context":"https://schema.org","@type":"School",name:s.institution.nameBn||s.institution.name,alternateName:s.institution.name||void 0,url:r||void 0,telephone:s.institution.officialPhone||void 0,email:s.institution.officialEmail||void 0,identifier:s.institution.eiin?`EIIN-${s.institution.eiin}`:void 0,foundingDate:s.institution.established||void 0,address:s.institution.addressBn?{"@type":"PostalAddress",streetAddress:s.institution.addressBn,addressCountry:"BD"}:void 0},o=JSON.parse(JSON.stringify(n));return JSON.stringify(o,null,2)}function Tt(s){const r=s.appearance.primaryColor||"#0f4c5c",n=s.appearance.accentColor||"#047857",o=`'${s.appearance.bengaliFont||"Noto Serif Bengali"}', 'Hind Siliguri', system-ui, -apple-system, sans-serif`;return`:root {
  --site-primary: ${r};
  --site-accent: ${n};
  --site-bg: #f8fafc;
  --site-surface: #ffffff;
  --site-border: #e2e8f0;
  --site-text: #0f172a;
  --site-muted: #475569;
  --site-font: ${o};
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  font-family: var(--site-font);
  background: var(--site-bg);
  color: var(--site-text);
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}
a { color: var(--site-primary); text-decoration: none; }
a:hover { text-decoration: underline; }
.skip-link {
  position: absolute; left: -9999px; top: 0;
  background: var(--site-primary); color: #fff; padding: 8px 14px; z-index: 100;
}
.skip-link:focus { left: 8px; top: 8px; border-radius: 6px; }
.container { max-width: 1120px; margin: 0 auto; padding: 0 18px; }
.site-header {
  background: var(--site-surface);
  border-bottom: 1px solid var(--site-border);
}
.header-top {
  display: flex; align-items: center; justify-content: space-between;
  gap: 16px; padding: 16px 0;
}
.brand { display: flex; align-items: center; gap: 14px; }
.brand-logo {
  width: 56px; height: 56px; object-fit: contain;
  border-radius: 10px; border: 1px solid var(--site-border); padding: 4px; background: #fff;
}
.brand h1 { margin: 0; font-size: 1.35rem; color: var(--site-text); line-height: 1.25; }
.brand-meta { font-size: 0.82rem; color: var(--site-muted); margin-top: 2px; }
.site-nav {
  background: var(--site-primary);
  color: #fff;
}
.nav-inner {
  display: flex; align-items: center; flex-wrap: wrap; gap: 2px; padding: 4px 0;
}
.nav-link {
  color: rgba(255,255,255,0.92);
  padding: 9px 13px; font-size: 0.9rem; font-weight: 600; border-radius: 6px;
}
.nav-link:hover, .nav-link[aria-current="page"] {
  background: rgba(255,255,255,0.16); color: #fff; text-decoration: none;
}
.notice-ticker {
  background: #f1f5f9; border-bottom: 1px solid var(--site-border);
  padding: 8px 0; font-size: 0.86rem;
}
.ticker-row { display: flex; align-items: center; gap: 10px; overflow-x: auto; white-space: nowrap; }
.ticker-label {
  background: var(--site-accent); color: #fff; font-weight: 700;
  padding: 2px 10px; border-radius: 4px; font-size: 0.78rem; flex-shrink: 0;
}
main { padding: 28px 0 48px; min-height: 62vh; }
.section { margin-bottom: 32px; }
.section-title {
  font-size: 1.25rem; font-weight: 700; margin: 0 0 14px;
  padding-bottom: 8px; border-bottom: 2px solid var(--site-border);
  color: var(--site-text);
}
.hero-box {
  background: var(--site-surface); border: 1px solid var(--site-border);
  border-radius: 12px; padding: 28px; display: grid; gap: 16px;
}
.hero-box h2 { margin: 0; font-size: 1.6rem; color: var(--site-primary); }
.grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; }
.grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
.grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px; }
.card {
  background: var(--site-surface); border: 1px solid var(--site-border);
  border-radius: 10px; padding: 18px;
}
.stat-num { font-size: 1.65rem; font-weight: 800; color: var(--site-primary); }
.stat-label { font-size: 0.85rem; color: var(--site-muted); }
.person-row { display: flex; gap: 14px; align-items: flex-start; }
.avatar {
  width: 64px; height: 64px; border-radius: 8px; object-fit: cover;
  border: 1px solid var(--site-border); background: #f1f5f9; flex-shrink: 0;
}
.muted { color: var(--site-muted); font-size: 0.88rem; }
.badge {
  display: inline-block; padding: 2px 8px; border-radius: 4px;
  font-size: 0.76rem; font-weight: 600; background: #e2e8f0; color: #1e293b;
}
table { width: 100%; border-collapse: collapse; background: #fff; font-size: 0.9rem; }
th, td { padding: 10px 12px; border: 1px solid var(--site-border); text-align: left; }
th { background: #f1f5f9; font-weight: 700; }
.gallery-img { width: 100%; height: 200px; object-fit: cover; border-radius: 8px; display: block; }
.site-footer {
  background: #0f172a; color: #cbd5e1; padding: 32px 0 24px; font-size: 0.86rem;
}
.site-footer a { color: #e2e8f0; }
.footer-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
.footer-bottom {
  margin-top: 22px; padding-top: 16px; border-top: 1px solid #1e293b;
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px;
}
@media (max-width: 640px) {
  .header-top { flex-direction: column; align-items: flex-start; }
  .brand h1 { font-size: 1.15rem; }
}
`}function Ot(){return`document.addEventListener('DOMContentLoaded', function () {
  var filter = document.getElementById('notice-search');
  if (filter) {
    filter.addEventListener('input', function () {
      var q = filter.value.toLowerCase();
      document.querySelectorAll('[data-notice-item]').forEach(function (el) {
        var txt = (el.textContent || '').toLowerCase();
        el.style.display = !q || txt.indexOf(q) !== -1 ? '' : 'none';
      });
    });
  }
});
`}function Ht(s,r){var m,g,$,B,w;const n=s.institution,o=s.narratives;if(r==="home"){const i=s.homeSections.filter(u=>u.visible).sort((u,c)=>u.order-c.order),b=[];for(const u of i){if(u.key==="hero"){const c=s.heroSlides[0];b.push(`<section class="section">
          <div class="hero-box">
            <h2>${a((c==null?void 0:c.titleBn)||n.nameBn)}</h2>
            ${c!=null&&c.subtitleBn||o.taglineBn||o.aboutSummaryBn?`<p class="muted">${a((c==null?void 0:c.subtitleBn)||o.taglineBn||o.aboutSummaryBn)}</p>`:""}
            ${c!=null&&c.imageUrl?`<img src="${a(c.imageUrl)}" alt="${a(n.nameBn)}" style="width:100%;max-height:360px;object-fit:cover;border-radius:8px;" />`:""}
          </div>
        </section>`)}u.key==="stats"&&(s.studentStats.totalStudents>0||s.teachers.length>0||s.academics.classes.length>0)&&b.push(`<section class="section">
          <div class="grid-4">
            ${s.studentStats.totalStudents>0?`<div class="card"><div class="stat-num">${j(s.studentStats.totalStudents)}</div><div class="stat-label">মোট শিক্ষার্থী</div></div>`:""}
            ${s.teachers.length>0?`<div class="card"><div class="stat-num">${j(s.teachers.length)}</div><div class="stat-label">শিক্ষক ও কর্মচারী</div></div>`:""}
            ${s.academics.classes.length>0?`<div class="card"><div class="stat-num">${j(s.academics.classes.length)}</div><div class="stat-label">চালু শ্রেণি</div></div>`:""}
            ${n.established?`<div class="card"><div class="stat-num">${a(j(n.established))}</div><div class="stat-label">স্থাপিত</div></div>`:""}
          </div>
        </section>`),u.key==="messages"&&((m=s.headOfInstitution)!=null&&m.messageBn||(g=s.chairman)!=null&&g.messageBn)&&b.push(`<section class="section">
          <h2 class="section-title">প্রাতিষ্ঠানিক বাণী</h2>
          <div class="grid-2">
            ${($=s.headOfInstitution)!=null&&$.messageBn?`<article class="card">
              <div class="person-row">
                ${s.headOfInstitution.photoUrl?`<img class="avatar" src="${a(s.headOfInstitution.photoUrl)}" alt="${a(s.headOfInstitution.nameBn)}" />`:""}
                <div>
                  <h3 style="margin:0 0 2px;">${a(s.headOfInstitution.nameBn)}</h3>
                  <div class="muted">${a(s.headOfInstitution.designationBn)}</div>
                </div>
              </div>
              <p style="margin-top:12px;">${a(s.headOfInstitution.messageBn)}</p>
            </article>`:""}
            ${(B=s.chairman)!=null&&B.messageBn?`<article class="card">
              <div class="person-row">
                ${s.chairman.photoUrl?`<img class="avatar" src="${a(s.chairman.photoUrl)}" alt="${a(s.chairman.nameBn)}" />`:""}
                <div>
                  <h3 style="margin:0 0 2px;">${a(s.chairman.nameBn)}</h3>
                  <div class="muted">${a(s.chairman.roleLabelBn)}</div>
                </div>
              </div>
              <p style="margin-top:12px;">${a(s.chairman.messageBn)}</p>
            </article>`:""}
          </div>
        </section>`),u.key==="notices_preview"&&s.notices.length>0&&b.push(`<section class="section">
          <h2 class="section-title">সাম্প্রতিক নোটিশ</h2>
          <div class="grid-2">
            ${s.notices.slice(0,6).map(c=>`<article class="card">
              <div class="muted">${a(j(c.publishDate))}</div>
              <h3 style="margin:4px 0 6px;font-size:1rem;">${a(c.titleBn)}</h3>
              <p class="muted" style="margin:0;">${a(c.summaryBn||c.bodyBn.slice(0,140))}</p>
            </article>`).join("")}
          </div>
          <p style="margin-top:12px;"><a href="/notices/">সকল নোটিশ দেখুন →</a></p>
        </section>`),u.key==="teachers_preview"&&s.teachers.length>0&&b.push(`<section class="section">
          <h2 class="section-title">শিক্ষক মণ্ডলী</h2>
          <div class="grid-3">
            ${s.teachers.slice(0,6).map(c=>`<article class="card person-row">
              ${c.photoUrl?`<img class="avatar" src="${a(c.photoUrl)}" alt="${a(c.nameBn)}" />`:""}
              <div>
                <h3 style="margin:0;font-size:0.98rem;">${a(c.nameBn)}</h3>
                <div class="muted">${a(c.designationBn)}</div>
                ${c.departmentOrSubject?`<div class="muted">${a(c.departmentOrSubject)}</div>`:""}
              </div>
            </article>`).join("")}
          </div>
          <p style="margin-top:12px;"><a href="/teachers/">সকল শিক্ষক ও কর্মচারী →</a></p>
        </section>`),u.key==="activities_preview"&&(s.coCurricular.clubs.length>0||s.coCurricular.events.length>0)&&b.push(`<section class="section">
          <h2 class="section-title">সহ-পাঠক্রমিক কার্যক্রম</h2>
          <div class="grid-3">
            ${s.coCurricular.clubs.slice(0,6).map(c=>`<article class="card">
              <h3 style="margin:0 0 4px;font-size:1rem;">${a(c.nameBn)}</h3>
              ${c.motto?`<div class="muted">${a(c.motto)}</div>`:""}
              ${c.moderatorNameBn?`<div class="muted">দায়িত্বপ্রাপ্ত: ${a(c.moderatorNameBn)}</div>`:""}
            </article>`).join("")}
          </div>
        </section>`),u.key==="achievements_preview"&&s.achievements.length>0&&b.push(`<section class="section">
          <h2 class="section-title">উল্লেখযোগ্য অর্জন</h2>
          <div class="grid-3">
            ${s.achievements.slice(0,6).map(c=>`<article class="card">
              <span class="badge">${a(j(c.year))}</span>
              <h3 style="margin:6px 0 4px;font-size:1rem;">${a(c.titleBn)}</h3>
              <p class="muted" style="margin:0;">${a(c.descriptionBn)}</p>
            </article>`).join("")}
          </div>
        </section>`),u.key==="gallery_preview"&&s.gallery.length>0&&b.push(`<section class="section">
          <h2 class="section-title">ফটো গ্যালারি</h2>
          <div class="grid-3">
            ${s.gallery.slice(0,6).map(c=>`<figure class="card" style="margin:0;padding:10px;">
              <img class="gallery-img" src="${a(c.imageUrl)}" alt="${a(c.titleBn)}" />
              <figcaption style="margin-top:8px;font-weight:600;font-size:0.9rem;">${a(c.titleBn)}</figcaption>
            </figure>`).join("")}
          </div>
        </section>`)}return b.join(`
`)}return r==="about"?`<section class="section card">
      <h2 class="section-title">প্রতিষ্ঠান পরিচিতি ও ইতিহাস</h2>
      ${o.aboutSummaryBn?`<p>${a(o.aboutSummaryBn)}</p>`:""}
      ${o.historyBn?`<h3>ইতিহাস</h3><p>${a(o.historyBn)}</p>`:""}
      ${o.missionBn?`<h3>লক্ষ্য (Mission)</h3><p>${a(o.missionBn)}</p>`:""}
      ${o.visionBn?`<h3>উদ্দেশ্য (Vision)</h3><p>${a(o.visionBn)}</p>`:""}
      <table style="margin-top:16px;">
        <tbody>
          <tr><th>প্রতিষ্ঠানের নাম</th><td>${a(n.nameBn)}</td></tr>
          ${n.eiin?`<tr><th>EIIN</th><td>${a(j(n.eiin))}</td></tr>`:""}
          ${n.mpoCode?`<tr><th>MPO কোড</th><td>${a(j(n.mpoCode))}</td></tr>`:""}
          ${n.established?`<tr><th>স্থাপিত</th><td>${a(j(n.established))}</td></tr>`:""}
          ${n.board?`<tr><th>শিক্ষা বোর্ড</th><td>${a(n.board)}</td></tr>`:""}
          ${n.addressBn?`<tr><th>ঠিকানা</th><td>${a(n.addressBn)}</td></tr>`:""}
        </tbody>
      </table>
    </section>`:r==="teachers"?`<section class="section">
      <h2 class="section-title">কর্মরত শিক্ষক ও কর্মচারী (${j(s.teachers.length)} জন)</h2>
      <div class="grid-3">
        ${s.teachers.map(i=>`<article class="card person-row">
          ${i.photoUrl?`<img class="avatar" src="${a(i.photoUrl)}" alt="${a(i.nameBn)}" />`:""}
          <div>
            <h3 style="margin:0;font-size:1rem;">${a(i.nameBn)}</h3>
            <div class="muted">${a(i.designationBn)}</div>
            ${i.departmentOrSubject?`<div class="muted">বিষয়: ${a(i.departmentOrSubject)}</div>`:""}
            ${i.qualificationSummary?`<div class="muted">${a(i.qualificationSummary)}</div>`:""}
            ${i.publicContactPhone?`<div class="muted">যোগাযোগ: ${a(i.publicContactPhone)}</div>`:""}
          </div>
        </article>`).join("")}
      </div>
      ${s.formerTeachers.length>0?`<h2 class="section-title" style="margin-top:28px;">প্রাক্তন শিক্ষকবৃন্দ</h2>
        <div class="grid-3">
          ${s.formerTeachers.map(i=>`<article class="card">
            <h3 style="margin:0;font-size:0.96rem;">${a(i.nameBn)}</h3>
            <div class="muted">${a(i.designationBn)}</div>
          </article>`).join("")}
        </div>`:""}
    </section>`:r==="committee"?`<section class="section">
      <h2 class="section-title">${a(((w=s.activeCommittee)==null?void 0:w.titleBn)||"পরিচালনা পর্ষদ")}</h2>
      ${s.activeCommittee?`<div class="grid-3">
        ${s.activeCommittee.members.map(i=>`<article class="card person-row">
          ${i.photoUrl?`<img class="avatar" src="${a(i.photoUrl)}" alt="${a(i.nameBn)}" />`:""}
          <div>
            <h3 style="margin:0;font-size:1rem;">${a(i.nameBn)}</h3>
            <div class="muted">${a(i.roleLabelBn)}</div>
            ${i.profession?`<div class="muted">${a(i.profession)}</div>`:""}
            ${i.publicContactPhone?`<div class="muted">${a(i.publicContactPhone)}</div>`:""}
          </div>
        </article>`).join("")}
      </div>`:'<p class="muted">সক্রিয় পরিচালনা পর্ষদের তথ্য প্রকাশের জন্য অপেক্ষমাণ।</p>'}
    </section>`:r==="academics"?`<section class="section">
      <h2 class="section-title">একাডেমিক শ্রেণি ও পাঠ্যক্রম</h2>
      <div class="grid-2">
        ${s.academics.classes.map(i=>`<article class="card">
          <h3 style="margin:0 0 6px;">${a(i.nameBn)}</h3>
          ${i.sectionsBn.length>0?`<div class="muted">শাখা: ${a(i.sectionsBn.join(", "))}</div>`:""}
          ${i.subjectsBn.length>0?`<div class="muted" style="margin-top:6px;">বিষয়সমূহ: ${a(i.subjectsBn.join(", "))}</div>`:""}
        </article>`).join("")}
      </div>
      ${s.studentStats.byClass.length>0?`<h2 class="section-title" style="margin-top:28px;">শ্রেণিভিত্তিক শিক্ষার্থী পরিসংখ্যান</h2>
        <table>
          <thead><tr><th>শ্রেণি</th><th>ছাত্র</th><th>ছাত্রী</th><th>মোট</th></tr></thead>
          <tbody>
            ${s.studentStats.byClass.map(i=>`<tr><td>${a(i.classNameBn)}</td><td>${j(i.maleCount)}</td><td>${j(i.femaleCount)}</td><td><strong>${j(i.totalStudents)}</strong></td></tr>`).join("")}
          </tbody>
        </table>`:""}
    </section>`:r==="routines"?`<section class="section">
      <h2 class="section-title">পরীক্ষার রুটিন</h2>
      ${s.examRoutines.length>0?`<table>
        <thead><tr><th>পরীক্ষা</th><th>শ্রেণি</th><th>বিষয়</th><th>তারিখ</th><th>সময়</th></tr></thead>
        <tbody>
          ${s.examRoutines.map(i=>`<tr>
            <td>${a(i.examNameBn)}</td>
            <td>${a(i.classNameBn)}</td>
            <td>${a(i.subjectNameBn)}</td>
            <td>${a(j(i.examDate))}</td>
            <td>${a([i.startTime,i.endTime].filter(Boolean).join(" - ")||"—")}</td>
          </tr>`).join("")}
        </tbody>
      </table>`:'<p class="muted">বর্তমানে কোনো প্রকাশিত পরীক্ষার রুটিন নেই।</p>'}
    </section>`:r==="notices"?`<section class="section">
      <h2 class="section-title">নোটিশ বোর্ড</h2>
      <input id="notice-search" type="search" placeholder="নোটিশ খুঁজুন..." style="width:100%;max-width:360px;padding:9px 12px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:16px;" />
      <div class="grid-2">
        ${s.notices.map(i=>`<article class="card" data-notice-item>
          <div class="muted">${a(j(i.publishDate))} ${i.pinned?"• পিনকৃত":""}</div>
          <h3 style="margin:4px 0 8px;">${a(i.titleBn)}</h3>
          <p style="margin:0;white-space:pre-line;">${a(i.bodyBn)}</p>
        </article>`).join("")}
      </div>
    </section>`:r==="results"?`<section class="section">
      <h2 class="section-title">প্রকাশিত ফলাফল সারসংক্ষেপ</h2>
      ${s.publishedResults.length>0?`<table>
        <thead><tr><th>পরীক্ষা</th><th>শিক্ষাবর্ষ</th><th>মোট পরীক্ষার্থী</th><th>উত্তীর্ণ</th><th>পাশের হার</th><th>জিপিএ-৫</th></tr></thead>
        <tbody>
          ${s.publishedResults.map(i=>`<tr>
            <td>${a(i.examNameBn)}</td>
            <td>${a(j(i.year))}</td>
            <td>${j(i.totalExaminees)}</td>
            <td>${j(i.totalPassed)}</td>
            <td><strong>${j(i.passRatePercent)}%</strong></td>
            <td>${j(i.gpa5Count)}</td>
          </tr>`).join("")}
        </tbody>
      </table>`:'<p class="muted">এখনো কোনো অনুমোদিত ফলাফল প্রকাশ করা হয়নি।</p>'}
    </section>`:r==="admission"?`<section class="section card">
      <h2 class="section-title">ভর্তি তথ্য</h2>
      ${o.admissionCircularBn?`<p style="white-space:pre-line;">${a(o.admissionCircularBn)}</p>`:'<p class="muted">ভর্তি বিজ্ঞপ্তি প্রকাশের অপেক্ষায় রয়েছে।</p>'}
      ${o.admissionSeatInfoBn?`<h3 style="margin-top:16px;">আসন ও যোগ্যতা</h3><p style="white-space:pre-line;">${a(o.admissionSeatInfoBn)}</p>`:""}
      ${s.fees.length>0?`<h3 style="margin-top:16px;">নির্ধারিত ফি কাঠামো</h3>
        <table><thead><tr><th>খাত</th><th>পরিমাণ (টাকা)</th></tr></thead><tbody>
          ${s.fees.map(i=>`<tr><td>${a(i.nameBn)}</td><td>${j(i.amountBdt)}</td></tr>`).join("")}
        </tbody></table>`:""}
    </section>`:r==="calendar"?`<section class="section">
      <h2 class="section-title">একাডেমিক ক্যালেন্ডার ও ছুটি</h2>
      ${s.calendar.length>0?`<table>
        <thead><tr><th>তারিখ</th><th>বিবরণ</th><th>ধরণ</th></tr></thead>
        <tbody>
          ${s.calendar.map(i=>`<tr>
            <td>${a(j(i.date))}</td>
            <td>${a(i.titleBn)}</td>
            <td>${i.category==="holiday"?"ছুটি":i.category==="exam"?"পরীক্ষা":"সহ-পাঠক্রমিক"}</td>
          </tr>`).join("")}
        </tbody>
      </table>`:'<p class="muted">ক্যালেন্ডার তথ্য হালনাগাদ করা হচ্ছে।</p>'}
    </section>`:r==="activities"?`<section class="section">
      <h2 class="section-title">সহ-পাঠক্রমিক ক্লাব ও কার্যক্রম</h2>
      <div class="grid-3">
        ${s.coCurricular.clubs.map(i=>`<article class="card">
          <h3 style="margin:0 0 4px;">${a(i.nameBn)}</h3>
          ${i.motto?`<div class="muted">${a(i.motto)}</div>`:""}
          ${i.descriptionBn?`<p class="muted">${a(i.descriptionBn)}</p>`:""}
        </article>`).join("")}
      </div>
    </section>`:r==="gallery"?`<section class="section">
      <h2 class="section-title">ফটো গ্যালারি</h2>
      <div class="grid-3">
        ${s.gallery.map(i=>`<figure class="card" style="margin:0;padding:10px;">
          <img class="gallery-img" src="${a(i.imageUrl)}" alt="${a(i.titleBn)}" />
          <figcaption style="margin-top:8px;font-weight:600;">${a(i.titleBn)}</figcaption>
          ${i.captionBn?`<div class="muted">${a(i.captionBn)}</div>`:""}
        </figure>`).join("")}
      </div>
    </section>`:r==="achievements"?`<section class="section">
      <h2 class="section-title">প্রাতিষ্ঠানিক অর্জনসমূহ</h2>
      <div class="grid-2">
        ${s.achievements.map(i=>`<article class="card">
          <span class="badge">${a(j(i.year))}</span>
          <h3 style="margin:6px 0;">${a(i.titleBn)}</h3>
          <p class="muted" style="margin:0;">${a(i.descriptionBn)}</p>
        </article>`).join("")}
      </div>
    </section>`:r==="contact"?`<section class="section card">
      <h2 class="section-title">যোগাযোগ</h2>
      <p><strong>${a(n.nameBn)}</strong></p>
      ${n.addressBn?`<p>ঠিকানা: ${a(n.addressBn)}</p>`:""}
      ${n.officialPhone?`<p>অফিশিয়াল ফোন: ${a(n.officialPhone)}</p>`:""}
      ${n.officialEmail?`<p>ইমেইল: ${a(n.officialEmail)}</p>`:""}
      ${o.contactHoursBn?`<p>অফিস সময়: ${a(o.contactHoursBn)}</p>`:""}
    </section>`:r==="privacy"?`<section class="section card">
      <h2 class="section-title">গোপনীয়তা নীতি (Privacy Policy)</h2>
      <p style="white-space:pre-line;">${a(o.privacyPolicyBn)}</p>
    </section>`:r==="accessibility"?`<section class="section card">
      <h2 class="section-title">প্রবেশগম্যতা ঘোষণা (Accessibility)</h2>
      <p style="white-space:pre-line;">${a(o.accessibilityStatementBn)}</p>
    </section>`:`<section class="section card"><p>${a(n.nameBn)}</p></section>`}function Rt(s,r){const n=s.institution,o=r==="home"?s.seo.metaTitleBn||n.nameBn:`${xe[r]} — ${n.nameBn}`,m=s.seo.metaDescriptionBn||`${n.nameBn}${n.addressBn?` - ${n.addressBn}`:""}`,g=be(s.seo.siteUrl||n.officialWebsite),$=g?`${g}${se(r)}`:"",B=s.navigation.filter(i=>i.visible&&s.enabledPages[i.pageKey]).sort((i,b)=>i.order-b.order),w=s.appearance.showNoticeTicker&&s.notices.length>0?`<div class="notice-ticker">
          <div class="container ticker-row">
            <span class="ticker-label">নোটিশ</span>
            ${s.notices.slice(0,5).map(i=>`<a href="/notices/">${a(i.titleBn)}</a>`).join(' <span aria-hidden="true">•</span> ')}
          </div>
        </div>`:"";return`<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${a(o)}</title>
  <meta name="description" content="${a(m)}" />
  <meta name="robots" content="${s.seo.robotsAllowIndex?"index,follow":"noindex,nofollow"}" />
  ${$?`<link rel="canonical" href="${a($)}" />`:""}
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="bn_BD" />
  <meta property="og:title" content="${a(o)}" />
  <meta property="og:description" content="${a(m)}" />
  ${s.seo.ogImageUrl?`<meta property="og:image" content="${a(s.seo.ogImageUrl)}" />`:""}
  <link rel="stylesheet" href="/assets/site.css" />
  <script type="application/ld+json">
${At(s)}
  <\/script>
</head>
<body>
  <a class="skip-link" href="#main-content">মূল অংশে যান</a>
  <header class="site-header">
    <div class="container header-top">
      <div class="brand">
        ${n.logoUrl?`<img class="brand-logo" src="${a(n.logoUrl)}" alt="${a(n.nameBn)}" />`:""}
        <div>
          <h1>${a(n.nameBn)}</h1>
          <div class="brand-meta">
            ${s.appearance.showAddressInHeader&&n.addressBn?a(n.addressBn):""}
            ${s.appearance.showEiinInHeader&&n.eiin?` • EIIN: ${a(j(n.eiin))}`:""}
          </div>
        </div>
      </div>
    </div>
    <nav class="site-nav" aria-label="প্রধান নেভিগেশন">
      <div class="container nav-inner">
        ${B.map(i=>`<a class="nav-link" href="${se(i.pageKey)}"${i.pageKey===r?' aria-current="page"':""}>${a(i.labelBn)}</a>`).join(`
        `)}
      </div>
    </nav>
    ${w}
  </header>

  <main id="main-content" class="container">
    ${Ht(s,r)}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <strong style="color:#fff;">${a(n.nameBn)}</strong>
          ${n.addressBn?`<p>${a(n.addressBn)}</p>`:""}
          ${n.officialPhone?`<p>ফোন: ${a(n.officialPhone)}</p>`:""}
          ${n.officialEmail?`<p>ইমেইল: ${a(n.officialEmail)}</p>`:""}
        </div>
        <div>
          <strong style="color:#fff;">প্রয়োজনীয় লিংক</strong>
          <ul style="list-style:none;padding:0;margin:8px 0 0;line-height:1.9;">
            <li><a href="/notices/">নোটিশ বোর্ড</a></li>
            <li><a href="/teachers/">শিক্ষক ও কর্মচারী</a></li>
            <li><a href="/privacy/">গোপনীয়তা নীতি</a></li>
            <li><a href="/accessibility/">প্রবেশগম্যতা</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${j(new Date().getFullYear())} ${a(n.nameBn)}</span>
        <span>${a(s.appearance.footerNoteBn||"Biddalok Institutional Publication")}</span>
      </div>
    </div>
  </footer>
  <script src="/assets/site.js" defer><\/script>
</body>
</html>`}function me(s,r=[]){const n=te(s,r);if(!n.safe)throw new Error(`Public export blocked due to privacy boundary violation: ${n.violations.join("; ")}`);const o={},m=Object.keys(s.enabledPages).filter(b=>s.enabledPages[b]);m.includes("home")||m.unshift("home");for(const b of m){const u=b==="home"?"index.html":`${b}/index.html`;o[u]=Rt(s,b)}o["assets/site.css"]=Tt(s),o["assets/site.js"]=Ot(),o["assets/site-data.json"]=JSON.stringify(s,null,2);const g=be(s.seo.siteUrl||s.institution.officialWebsite),$=s.generatedAt.slice(0,10),B=m.map(b=>{const u=g?`${g}${se(b)}`:se(b);return`  <url>
    <loc>${a(u)}</loc>
    <lastmod>${$}</lastmod>
  </url>`}).join(`
`);o["sitemap.xml"]=`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${B}
</urlset>
`,o["robots.txt"]=s.seo.robotsAllowIndex?`User-agent: *
Allow: /
${g?`Sitemap: ${g}/sitemap.xml
`:""}`:`User-agent: *
Disallow: /
`,o["404.html"]=`<!doctype html>
<html lang="bn">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>পৃষ্ঠা পাওয়া যায়নি — ${a(s.institution.nameBn)}</title>
  <link rel="stylesheet" href="/assets/site.css" />
</head>
<body>
  <main class="container" style="padding:64px 18px;text-align:center;">
    <h1>৪০৪ — অনুরোধকৃত পৃষ্ঠাটি পাওয়া যায়নি</h1>
    <p class="muted">${a(s.institution.nameBn)}</p>
    <p><a href="/">মূল পৃষ্ঠায় ফিরে যান</a></p>
  </main>
</body>
</html>`,o._redirects=m.filter(b=>b!=="home").map(b=>`/${b} /${b}/index.html 200`).join(`
`)+`
`;const w=te(o,r);if(!w.safe)throw new Error(`Static build artifact blocked by security scanner: ${w.violations.join("; ")}`);let i=0;return Object.values(o).forEach(b=>{i+=new TextEncoder().encode(b).byteLength}),{files:o,contentHash:s.contentHash,generatedAt:s.generatedAt,pageCount:m.length,totalBytes:i}}const Lt=(()=>{const s=new Uint32Array(256);for(let r=0;r<256;r++){let n=r;for(let o=0;o<8;o++)n=n&1?3988292384^n>>>1:n>>>1;s[r]=n>>>0}return s})();function _t(s){let r=4294967295;for(let n=0;n<s.length;n++)r=Lt[(r^s[n])&255]^r>>>8;return(r^4294967295)>>>0}function Mt(s){const r=new TextEncoder,n=[],o=[];let m=0,g=0;for(const[i,b]of Object.entries(s)){const u=r.encode(i),c=r.encode(b),W=_t(c),p=new Uint8Array(30+u.length),D=new DataView(p.buffer);D.setUint32(0,67324752,!0),D.setUint16(4,20,!0),D.setUint16(6,2048,!0),D.setUint16(8,0,!0),D.setUint32(14,W,!0),D.setUint32(18,c.length,!0),D.setUint32(22,c.length,!0),D.setUint16(26,u.length,!0),p.set(u,30);const M=new Uint8Array(46+u.length),C=new DataView(M.buffer);C.setUint32(0,33639248,!0),C.setUint16(4,20,!0),C.setUint16(6,20,!0),C.setUint16(8,2048,!0),C.setUint16(10,0,!0),C.setUint32(16,W,!0),C.setUint32(20,c.length,!0),C.setUint32(24,c.length,!0),C.setUint16(28,u.length,!0),C.setUint32(42,m,!0),M.set(u,46),n.push(p,c),o.push(M),m+=p.length+c.length,g++}let $=0;o.forEach(i=>{$+=i.length});const B=new Uint8Array(22),w=new DataView(B.buffer);return w.setUint32(0,101010256,!0),w.setUint16(8,g,!0),w.setUint16(10,g,!0),w.setUint32(12,$,!0),w.setUint32(16,m,!0),new Blob([...n,...o,B],{type:"application/zip"})}const zt="https://api.github.com";async function O(s,r,n={}){if(typeof navigator<"u"&&navigator.onLine===!1)throw new Error("ইন্টারনেট সংযোগ নেই। গিটহাব ডিপ্লয়মেন্টের জন্য অনলাইন সংযোগ প্রয়োজন; অফলাইনে স্ট্যাটিক ZIP ডাউনলোড করতে পারেন।");const o=await fetch(`${zt}${s}`,{...n,headers:{Accept:"application/vnd.github+json",Authorization:`Bearer ${r.trim()}`,"X-GitHub-Api-Version":"2022-11-28","Content-Type":"application/json",...n.headers||{}}});if(!o.ok){let m="";try{const g=await o.json();m=(g==null?void 0:g.message)||""}catch{}throw o.status===401?new Error("গিটহাব টোকেন অবৈধ বা মেয়াদোত্তীর্ণ হয়েছে (401 Unauthorized)।"):o.status===403?new Error(`গিটহাব রিপোজিটরিতে লেখার অনুমতি নেই (403): ${m||"Contents: Write অনুমতি নিশ্চিত করুন"}`):o.status===404?new Error(`রিপোজিটরি বা ব্রাঞ্চ পাওয়া যায়নি (404): ${m}`):new Error(`গিটহাব API ত্রুটি (${o.status}): ${m||o.statusText}`)}return o}async function Gt(s){const r=new TextEncoder().encode(s),n=new TextEncoder().encode(`blob ${r.byteLength}\0`),o=new Uint8Array(n.byteLength+r.byteLength);o.set(n,0),o.set(r,n.byteLength);const m=await crypto.subtle.digest("SHA-1",o);return Array.from(new Uint8Array(m)).map(g=>g.toString(16).padStart(2,"0")).join("")}async function Ft(s){var $;const{owner:r,repo:n,token:o}=s;if(!r.trim()||!n.trim()||!o.trim())throw new Error("গিটহাব ইউজার/অর্গানাইজেশন, রিপোজিটরি নাম এবং পার্সোনাল অ্যাক্সেস টোকেন আবশ্যক।");const g=await(await O(`/repos/${encodeURIComponent(r.trim())}/${encodeURIComponent(n.trim())}`,o)).json();return{fullName:g.full_name,defaultBranch:g.default_branch,pushPermission:!!(($=g.permissions)!=null&&$.push)}}async function Wt(s){const{owner:r,repo:n,branch:o,token:m,files:g,commitMessage:$}=s,B=r.trim(),w=n.trim(),i=(o||"main").trim();if(!B||!w||!m.trim())throw new Error("রিপোজিটরি তথ্য এবং গিটহাব অ্যাক্সেস টোকেন সঠিকভাবে প্রদান করুন।");const b=te(g,[m.trim()]);if(!b.safe)throw new Error(`ডিপ্লয়মেন্ট বাতিল করা হয়েছে (নিরাপত্তা যাচাই ব্যর্থ): ${b.violations.join("; ")}`);const u=`/repos/${encodeURIComponent(B)}/${encodeURIComponent(w)}`,p=(await(await O(`${u}/git/ref/heads/${encodeURIComponent(i)}`,m)).json()).object.sha,C=(await(await O(`${u}/git/commits/${p}`,m)).json()).tree.sha,x=".biddalok-manifest.json",d=await(await O(`${u}/git/trees/${C}?recursive=1`,m)).json(),P=new Map;for(const k of d.tree||[])k.type==="blob"&&k.path&&k.sha&&P.set(k.path,k.sha);let V=[];const I=P.get(x);if(I)try{const E=await(await O(`${u}/git/blobs/${I}`,m)).json();if(E!=null&&E.content){const F=atob(String(E.content).replace(/\s+/g,"")),A=JSON.parse(F);Array.isArray(A==null?void 0:A.managedPaths)&&(V=A.managedPaths.filter(J=>typeof J=="string"))}}catch{}const Z=Object.keys(g).sort(),R=new Set(Z),ae={...g,[x]:JSON.stringify({generator:"Biddalok Static Site Builder",managedPaths:Z},null,2)},U=[];let L=0,z=0;for(const[k,E]of Object.entries(ae)){const F=await Gt(E);if(P.get(k)===F){z++;continue}const X=await(await O(`${u}/git/blobs`,m,{method:"POST",body:JSON.stringify({content:E,encoding:"utf-8"})})).json();U.push({path:k,mode:"100644",type:"blob",sha:X.sha}),L++}for(const k of V)k!==x&&!R.has(k)&&P.has(k)&&(U.push({path:k,mode:"100644",type:"blob",sha:null}),L++);if(L===0)return{commitSha:p,commitUrl:`https://github.com/${B}/${w}/commit/${p}`,changedFilesCount:0,skippedFilesCount:z,branch:i};const K=await(await O(`${u}/git/trees`,m,{method:"POST",body:JSON.stringify({base_tree:C,tree:U})})).json(),G=await(await O(`${u}/git/commits`,m,{method:"POST",body:JSON.stringify({message:$,tree:K.sha,parents:[p]})})).json();return await O(`${u}/git/refs/heads/${encodeURIComponent(i)}`,m,{method:"PATCH",body:JSON.stringify({sha:G.sha,force:!1})}),{commitSha:G.sha,commitUrl:`https://github.com/${B}/${w}/commit/${G.sha}`,changedFilesCount:L,skippedFilesCount:z,branch:i}}const Vt={notice_ticker:"নোটিশ টিকার",hero:"প্রধান ব্যানার (Hero)",stats:"প্রাতিষ্ঠানিক পরিসংখ্যান",messages:"প্রধান শিক্ষক ও সভাপতির বাণী",notices_preview:"সাম্প্রতিক নোটিশ",teachers_preview:"শিক্ষক মণ্ডলী",activities_preview:"সহ-পাঠক্রমিক ক্লাব",achievements_preview:"উল্লেখযোগ্য অর্জন",gallery_preview:"ফটো গ্যালারি",contact_banner:"যোগাযোগ তথ্য"},Jt=[{name:"প্রাতিষ্ঠানিক টিল",primary:"#0f4c5c",accent:"#047857"},{name:"একাডেমিক নেভি",primary:"#1e3a5f",accent:"#0f766e"},{name:"ক্লাসিক এমারেল্ড",primary:"#065f46",accent:"#b45309"},{name:"স্লেট গ্রাফাইট",primary:"#1e293b",accent:"#2563eb"}],ts=()=>{const{institution:s,staff:r,managingCommittee:n,managingCommitteesList:o,students:m,academicClasses:g,academicSections:$,curriculumMappings:B,masterSubjects:w,examTerms:i,examRoutines:b,examResults:u,gradingRules:c,websiteConfig:W,updateWebsiteConfig:p,publishWebsiteSnapshot:D,unpublishWebsite:M,rollbackWebsiteSnapshot:C}=ht(),{currentUser:x,activeRole:H}=pt(),d=W||mt(),P=v.useMemo(()=>Le(H,"website:publish",x==null?void 0:x.allowedModules),[H,x==null?void 0:x.allowedModules]),V=v.useMemo(()=>Le(H,"website:deploy",x==null?void 0:x.allowedModules),[H,x==null?void 0:x.allowedModules]),[I,Z]=v.useState("overview"),[R,ae]=v.useState("narratives"),[U,L]=v.useState("desktop"),[z,ie]=v.useState([]),[K,le]=v.useState([]),[G,k]=v.useState([]),[E,F]=v.useState([]);v.useEffect(()=>{ee.holidays.toArray().then(ie).catch(()=>ie([])),ee.ccaClubs.toArray().then(le).catch(()=>le([])),ee.ccaEventsCalendar.toArray().then(k).catch(()=>k([])),ee.feeHeads.toArray().then(F).catch(()=>F([]))},[]);const[A,J]=v.useState(""),[X,Ve]=v.useState("general"),[ne,ue]=v.useState(""),[ge,Je]=v.useState(()=>new Date().toISOString().slice(0,10)),[fe,ve]=v.useState(!1),[oe,ye]=v.useState(""),[je,qe]=v.useState("campus"),[we,Ne]=v.useState(""),[Q,$e]=v.useState(""),[Be,ke]=v.useState(!1),[re,Ce]=v.useState(""),[Se,Ye]=v.useState(()=>String(new Date().getFullYear())),[De,Ze]=v.useState("academic"),[ce,Pe]=v.useState(""),[q,Ke]=v.useState(""),[Ie,Ee]=v.useState(!1),[Ue,Ae]=v.useState(!1),[Te,de]=v.useState(null),f=v.useMemo(()=>xt({institution:s,websiteConfig:d,staff:r,managingCommittee:n,managingCommitteesList:o,students:m,academicClasses:g,academicSections:$,curriculumMappings:B,masterSubjects:w,examTerms:i,examRoutines:b,examResults:u,gradingRules:c,holidays:z,ccaClubs:K,ccaEventsCalendar:G,feeHeads:E}),[s,d,r,n,o,m,g,$,B,w,i,b,u,c,z,K,G,E]),_=v.useMemo(()=>te(f),[f]),Oe=d.publicationStatus==="published"&&!!d.lastPublishedHash&&d.lastPublishedHash!==f.contentHash,T=v.useMemo(()=>{if(!_.safe)return null;try{return me(f)}catch{return null}},[f,_.safe]),Xe=async()=>{if(!P){N.error("ওয়েবসাইট প্রকাশনার অনুমতি (website:publish) আপনার অ্যাকাউন্টে নেই।");return}if(!_.safe){N.error(`প্রাইভেসি যাচাই ব্যর্থ: ${_.violations[0]}`);return}const t=D(f,(x==null?void 0:x.name)||"Admin");try{await fetch("/api/website/public-snapshot",{method:"PUT",headers:{"Content-Type":"application/json","X-Requested-With":"BiddalokApp"},body:JSON.stringify(f)})}catch{}he({eventType:"WEBSITE_PUBLISHED",userId:x==null?void 0:x.id,username:x==null?void 0:x.username,role:H||void 0,action:"PUBLISH_PUBLIC_WEBSITE",status:"SUCCESS",details:{snapshotId:t.id,version:t.version,contentHash:t.contentHash}}),N.success(`ওয়েবসাইট সংস্করণ v${t.version} সফলভাবে প্রকাশিত হয়েছে।`)},Qe=()=>{P&&(M(),he({eventType:"WEBSITE_PUBLISHED",userId:x==null?void 0:x.id,username:x==null?void 0:x.username,role:H||void 0,action:"UNPUBLISH_PUBLIC_WEBSITE",status:"SUCCESS"}),N.success("ওয়েবসাইট অপ্রকাশিত করা হয়েছে।"))},et=t=>{if(t.preventDefault(),!A.trim()||!ne.trim()){N.error("নোটিশের শিরোনাম ও বিবরণ আবশ্যক।");return}const l=new Date().toISOString(),h={id:`wnot_${Date.now()}`,titleBn:A.trim(),category:X,bodyBn:ne.trim(),publishDate:ge||l.slice(0,10),pinned:fe,status:"published",createdAt:l,updatedAt:l};p(y=>({...y,notices:[h,...y.notices||[]]})),J(""),ue(""),ve(!1),N.success("নোটিশ যুক্ত হয়েছে।")},tt=async t=>{var h;const l=(h=t.target.files)==null?void 0:h[0];if(l)try{const y=await bt(l,960,.78);$e(y)}catch{N.error("ছবি প্রসেস করতে সমস্যা হয়েছে।")}},st=t=>{if(t.preventDefault(),!oe.trim()||!Q){N.error("ছবির শিরোনাম ও ফাইল আবশ্যক।");return}if(!Be){N.error("পাবলিক গ্যালারিতে প্রকাশের আগে সম্মতি নিশ্চিতকরণ টিক দিন।");return}const l={id:`wgal_${Date.now()}`,titleBn:oe.trim(),category:je,captionBn:we.trim()||void 0,date:new Date().toISOString().slice(0,10),imageUrl:Q,consentConfirmed:!0,status:"published",createdAt:new Date().toISOString()};p(h=>({...h,gallery:[l,...h.gallery||[]]})),ye(""),Ne(""),$e(""),ke(!1),N.success("গ্যালারিতে ছবি যুক্ত হয়েছে।")},at=t=>{if(t.preventDefault(),!re.trim()||!ce.trim()){N.error("অর্জনের শিরোনাম ও বিবরণ আবশ্যক।");return}const l={id:`wach_${Date.now()}`,titleBn:re.trim(),year:Se.trim()||String(new Date().getFullYear()),category:De,descriptionBn:ce.trim(),status:"published",createdAt:new Date().toISOString()};p(h=>({...h,achievements:[l,...h.achievements||[]]})),Ce(""),Pe(""),N.success("অর্জন যুক্ত হয়েছে।")},it=()=>{try{const t=me(f),l=Mt(t.files),h=URL.createObjectURL(l),y=document.createElement("a");y.href=h;const S=(s.eiin||"biddalok-site").replace(/[^a-zA-Z0-9_-]/g,"");y.download=`biddalok-static-website-${S}.zip`,document.body.appendChild(y),y.click(),document.body.removeChild(y),URL.revokeObjectURL(h),N.success(`স্ট্যাটিক সাইট ZIP তৈরি হয়েছে (${Object.keys(t.files).length}টি ফাইল)।`)}catch(t){N.error((t==null?void 0:t.message)||"স্ট্যাটিক সাইট তৈরি ব্যর্থ হয়েছে।")}},lt=async()=>{Ee(!0),de(null);try{const t=await Ft({owner:d.githubDeploy.repoOwner,repo:d.githubDeploy.repoName,branch:d.githubDeploy.branch||"main",token:q});de(`সংযোগ সফল: ${t.fullName} (ডিফল্ট ব্রাঞ্চ: ${t.defaultBranch}, Push অনুমতি: ${t.pushPermission?"আছে":"নেই"})`),N.success("গিটহাব রিপোজিটরি সংযোগ যাচাই হয়েছে।")}catch(t){de((t==null?void 0:t.message)||"যাচাই ব্যর্থ হয়েছে।"),N.error((t==null?void 0:t.message)||"গিটহাব যাচাই ব্যর্থ হয়েছে।")}finally{Ee(!1)}},nt=async()=>{if(!V){N.error("ডিপ্লয়মেন্টের অনুমতি (website:deploy) আপনার অ্যাকাউন্টে নেই।");return}Ae(!0);try{const t=me(f,q?[q]:[]),l=await Wt({owner:d.githubDeploy.repoOwner,repo:d.githubDeploy.repoName,branch:d.githubDeploy.branch||"main",token:q,files:t.files,commitMessage:`chore(website): publish verified static bundle (${t.contentHash})`}),h=new Date().toISOString();p(y=>({...y,githubDeploy:{...y.githubDeploy,lastDeployedAt:h,lastCommitSha:l.commitSha,lastCommitUrl:l.commitUrl,lastDeployedHash:t.contentHash}})),he({eventType:"WEBSITE_DEPLOYED",userId:x==null?void 0:x.id,username:x==null?void 0:x.username,role:H||void 0,action:"DEPLOY_STATIC_GITHUB",status:"SUCCESS",details:{commitSha:l.commitSha,changedFilesCount:l.changedFilesCount,skippedFilesCount:l.skippedFilesCount}}),N.success(l.changedFilesCount===0?"কোনো পরিবর্তন পাওয়া যায়নি; সাইটটি ইতিমধ্যে হালনাগাদ রয়েছে।":`গিটহাবে সফলভাবে ডিপ্লয় হয়েছে (${l.changedFilesCount}টি ফাইল আপডেট)।`)}catch(t){N.error((t==null?void 0:t.message)||"গিটহাব ডিপ্লয়মেন্ট ব্যর্থ হয়েছে।")}finally{Ae(!1)}},He=(t,l,h)=>{const y=l+h;if(y<0||y>=t.length)return t;const S=[...t],Y=S[l];return S[l]=S[y],S[y]=Y,S.map((ct,dt)=>({...ct,order:dt+1}))},ot=[{id:"overview",label:"সারসংক্ষেপ ও প্রকাশনা",icon:Me},{id:"content",label:"পেজ ও কন্টেন্ট",icon:vt},{id:"appearance",label:"ডিজাইন ও নেভিগেশন",icon:yt},{id:"seo",label:"এসইও ও মেটাডাটা",icon:jt},{id:"preview",label:"লাইভ প্রিভিউ",icon:wt},{id:"deploy",label:"ডিপ্লয়মেন্ট",icon:ze}],rt=d.publicationStatus==="published"?Oe?e.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold",children:[e.jsx(ft,{className:"w-3 h-3"}),"প্রকাশিত (হালনাগাদ বাকি)"]}):e.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold",children:[e.jsx(_e,{className:"w-3 h-3"}),"প্রকাশিত"]}):e.jsx("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold",children:d.publicationStatus==="unpublished"?"অপ্রকাশিত":"খসড়া"});return e.jsxs("div",{className:"space-y-5",children:[e.jsx(gt,{icon:e.jsx(Me,{className:"w-5 h-5 text-emerald-700"}),title:"ওয়েবসাইট ম্যানেজমেন্ট",subtitle:"বিদ্যালোক ডাটাবেজ থেকে অনুমোদিত ও নিরাপদ পাবলিক প্রাতিষ্ঠানিক ওয়েবসাইট ব্যবস্থাপনা, প্রিভিউ ও ডিপ্লয়মেন্ট।",badge:rt,actions:e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("a",{href:"#/site",target:"_blank",rel:"noreferrer",className:"px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5",children:[e.jsx(Ge,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"পাবলিক লিংক"})]}),P&&e.jsxs("button",{type:"button",onClick:Xe,disabled:!_.safe,className:"px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[e.jsx(_e,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:Oe?"পরিবর্তন প্রকাশ করুন":"প্রকাশ করুন"})]})]}),tabs:e.jsx("div",{className:"flex items-center gap-1.5",children:ot.map(t=>{const l=t.icon,h=I===t.id;return e.jsxs("button",{type:"button",onClick:()=>Z(t.id),className:`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${h?"bg-slate-900 text-white":"text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"}`,children:[e.jsx(l,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:t.label})]},t.id)})})}),I==="overview"&&e.jsxs("div",{className:"space-y-5",children:[e.jsxs("div",{className:`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${_.safe?"bg-emerald-50/70 border-emerald-200 text-emerald-950":"bg-rose-50 border-rose-200 text-rose-950"}`,children:[e.jsxs("div",{className:"flex items-start gap-2.5 text-xs",children:[e.jsx(Fe,{className:"w-4 h-4 shrink-0 mt-0.5 text-emerald-700"}),e.jsxs("div",{children:[e.jsx("div",{className:"font-bold",children:_.safe?"পাবলিক ডাটা নিরাপত্তা সীমা যাচাইকৃত (Deny-by-Default Allowlist সক্রিয়)":"প্রাইভেসি লঙ্ঘন শনাক্ত হয়েছে — প্রকাশনা স্থগিত"}),e.jsx("p",{className:"text-[11px] opacity-80 mt-0.5",children:"শিক্ষার্থী/অভিভাবকের এনআইডি, জন্ম নিবন্ধন, ব্যাংক/এমএফএস হিসাব, উপবৃত্তি তথ্য, বেতন-ভাতা ও লগইন তথ্য স্বয়ংক্রিয়ভাবে পাবলিক আউটপুট থেকে বাদ দেওয়া হয়েছে।"})]})]}),d.publicationStatus==="published"&&P&&e.jsx("button",{type:"button",onClick:Qe,className:"px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer shrink-0",children:"অপ্রকাশিত করুন"})]}),e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-sm font-bold text-slate-900",children:"ডাটাবেজ থেকে স্বয়ংক্রিয় সংযুক্তি (Single Source of Truth)"}),e.jsxs("span",{className:"text-[11px] text-slate-500 font-mono",children:["Hash: ",f.contentHash]})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs",children:[{label:"প্রতিষ্ঠানের তথ্য",value:f.institution.nameBn||"অসম্পূর্ণ",ok:!!f.institution.nameBn,to:"/institution/settings"},{label:"শিক্ষক ও কর্মচারী (HR)",value:`${f.teachers.length} জন সক্রিয়`,ok:f.teachers.length>0,to:"/hr"},{label:"পরিচালনা পর্ষদ (Committee)",value:f.activeCommittee?`${f.activeCommittee.members.length} জন সদস্য`:"সক্রিয় কমিটি নেই",ok:!!f.activeCommittee,to:"/committee"},{label:"একাডেমিক শ্রেণি",value:`${f.academics.classes.length}টি শ্রেণি`,ok:f.academics.classes.length>0,to:"/academic/class-section"},{label:"প্রকাশিত ফলাফল",value:`${f.publishedResults.length}টি পরীক্ষা`,ok:f.publishedResults.length>0,to:"/exam"},{label:"সহ-পাঠক্রমিক (CCA)",value:`${f.coCurricular.clubs.length}টি ক্লাব`,ok:f.coCurricular.clubs.length>0,to:"/activities"},{label:"প্রকাশিত নোটিশ",value:`${f.notices.length}টি নোটিশ`,ok:f.notices.length>0},{label:"সম্মতিপ্রাপ্ত গ্যালারি ছবি",value:`${f.gallery.length}টি ছবি`,ok:f.gallery.length>0}].map(t=>e.jsxs("div",{className:"p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between gap-2",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-[11px] text-slate-500",children:t.label}),e.jsx("div",{className:"font-bold text-slate-900 mt-0.5 truncate",children:t.value})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:`text-[10px] font-semibold ${t.ok?"text-emerald-700":"text-amber-700"}`,children:t.ok?"সংযুক্ত":"ডাটা নেই (অটো-লুকানো থাকবে)"}),t.to&&e.jsx(Re,{to:t.to,className:"text-[11px] font-semibold text-indigo-700 hover:underline",children:"সম্পাদনা →"})]})]},t.label))})]}),e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-3",children:[e.jsx("h2",{className:"text-sm font-bold text-slate-900",children:"প্রকাশনার ইতিহাস ও পুনরুদ্ধার (Snapshots & Rollback)"}),(d.snapshots||[]).length===0?e.jsx("p",{className:"text-xs text-slate-500",children:"এখনো কোনো সংস্করণ প্রকাশিত হয়নি। উপরের ‘প্রকাশ করুন’ বোতামে ক্লিক করে প্রথম অনুমোদিত সংস্করণ প্রকাশ করুন।"}):e.jsx("div",{className:"divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden text-xs",children:d.snapshots.map((t,l)=>e.jsxs("div",{className:"p-3 flex flex-wrap items-center justify-between gap-2 bg-white",children:[e.jsxs("div",{children:[e.jsxs("span",{className:"font-bold text-slate-900",children:["সংস্করণ v",t.version]}),l===0&&e.jsx("span",{className:"ml-2 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold",children:"সর্বশেষ"}),e.jsxs("div",{className:"text-[11px] text-slate-500 mt-0.5",children:[new Date(t.publishedAt).toLocaleString("bn-BD")," • ",t.publishedByName," •"," ",e.jsx("span",{className:"font-mono",children:t.contentHash})]})]}),l>0&&P&&e.jsxs("button",{type:"button",onClick:()=>{C(t.id)&&N.success(`সংস্করণ v${t.version} পুনরুদ্ধার করা হয়েছে।`)},className:"px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold inline-flex items-center gap-1 cursor-pointer",children:[e.jsx(Nt,{className:"w-3 h-3"}),e.jsx("span",{children:"পুনরুদ্ধার"})]})]},t.id))})]})]}),I==="content"&&e.jsxs("div",{className:"space-y-4",children:[e.jsx("div",{className:"flex flex-wrap gap-1.5 bg-white p-2 rounded-xl border border-slate-200",children:[{id:"narratives",label:"পরিচিতি, বাণী ও নীতিমালা"},{id:"notices",label:`নোটিশ বোর্ড (${d.notices.length})`},{id:"gallery",label:`গ্যালারি (${d.gallery.length})`},{id:"achievements",label:`অর্জন (${d.achievements.length})`},{id:"visibility",label:"পেজ ও পাবলিক অনুমতি"}].map(t=>e.jsx("button",{type:"button",onClick:()=>ae(t.id),className:`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${R===t.id?"bg-slate-900 text-white":"text-slate-600 hover:bg-slate-100"}`,children:t.label},t.id))}),R==="narratives"&&e.jsx("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs",children:[{key:"taglineBn",label:"সংক্ষিপ্ত স্লোগান / ট্যাগলাইন",rows:2},{key:"aboutSummaryBn",label:"প্রতিষ্ঠান পরিচিতি (সংক্ষিপ্ত)",rows:3},{key:"historyBn",label:"প্রতিষ্ঠানের ইতিহাস",rows:4},{key:"missionBn",label:"লক্ষ্য (Mission)",rows:3},{key:"visionBn",label:"উদ্দেশ্য (Vision)",rows:3},{key:"headMessageBn",label:"প্রতিষ্ঠান প্রধানের বাণী",rows:4},{key:"chairmanMessageBn",label:"সভাপতির বাণী",rows:4},{key:"admissionCircularBn",label:"ভর্তি বিজ্ঞপ্তি ও নির্দেশিকা",rows:4},{key:"admissionSeatInfoBn",label:"আসন ও যোগ্যতা",rows:3},{key:"contactHoursBn",label:"অফিস সময়",rows:2},{key:"privacyPolicyBn",label:"গোপনীয়তা নীতি (Privacy Policy)",rows:3},{key:"accessibilityStatementBn",label:"প্রবেশগম্যতা ঘোষণা",rows:3}].map(t=>e.jsxs("div",{className:"space-y-1",children:[e.jsx("label",{className:"block font-bold text-slate-700",children:t.label}),e.jsx("textarea",{rows:t.rows,value:d.narratives[t.key],onChange:l=>p(h=>({...h,narratives:{...h.narratives,[t.key]:l.target.value}})),className:"w-full px-3 py-2 rounded-lg border border-slate-300 bg-white focus:ring-2 focus:ring-slate-900/15 focus:outline-none"})]},t.key))}),R==="notices"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs",children:[e.jsxs("form",{onSubmit:et,className:"bg-white rounded-2xl border border-slate-200 p-4 space-y-3 h-fit",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"নতুন নোটিশ প্রকাশ"}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"শিরোনাম *"}),e.jsx("input",{type:"text",value:A,onChange:t=>J(t.target.value),className:"w-full px-3 py-1.5 rounded-lg border border-slate-300"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"ধরণ"}),e.jsxs("select",{value:X,onChange:t=>Ve(t.target.value),className:"w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white",children:[e.jsx("option",{value:"general",children:"সাধারণ"}),e.jsx("option",{value:"exam",children:"পরীক্ষা"}),e.jsx("option",{value:"admission",children:"ভর্তি"}),e.jsx("option",{value:"holiday",children:"ছুটি"}),e.jsx("option",{value:"scholarship",children:"বৃত্তি/উপবৃত্তি"}),e.jsx("option",{value:"administrative",children:"প্রশাসনিক"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"তারিখ"}),e.jsx("input",{type:"date",value:ge,onChange:t=>Je(t.target.value),className:"w-full px-2 py-1.5 rounded-lg border border-slate-300"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"বিবরণ *"}),e.jsx("textarea",{rows:4,value:ne,onChange:t=>ue(t.target.value),className:"w-full px-3 py-1.5 rounded-lg border border-slate-300"})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:fe,onChange:t=>ve(t.target.checked)}),e.jsx("span",{children:"শীর্ষে পিন করুন (জরুরি নোটিশ)"})]}),e.jsxs("button",{type:"submit",className:"w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer",children:[e.jsx($t,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"নোটিশ যুক্ত করুন"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"সংরক্ষিত নোটিশ তালিকা"}),d.notices.length===0?e.jsx("p",{className:"text-slate-500 py-6 text-center",children:"কোনো নোটিশ যুক্ত করা হয়নি।"}):e.jsx("div",{className:"divide-y divide-slate-100",children:d.notices.map(t=>e.jsxs("div",{className:"py-3 flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("div",{className:"font-bold text-slate-900",children:t.titleBn}),e.jsxs("div",{className:"text-[11px] text-slate-500",children:[t.publishDate," • ",t.status==="published"?"প্রকাশিত":"খসড়া"]}),e.jsx("p",{className:"text-slate-600 mt-1 line-clamp-2",children:t.bodyBn})]}),e.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[e.jsx("button",{type:"button",onClick:()=>p(l=>({...l,notices:l.notices.map(h=>h.id===t.id?{...h,status:h.status==="published"?"draft":"published"}:h)})),className:"px-2 py-1 rounded border border-slate-300 text-[11px] font-semibold cursor-pointer",children:t.status==="published"?"লুকান":"প্রকাশ"}),e.jsx("button",{type:"button",onClick:()=>p(l=>({...l,notices:l.notices.filter(h=>h.id!==t.id)})),className:"p-1.5 rounded text-rose-600 hover:bg-rose-50 cursor-pointer","aria-label":"মুছুন",children:e.jsx(pe,{className:"w-3.5 h-3.5"})})]})]},t.id))})]})]}),R==="gallery"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs",children:[e.jsxs("form",{onSubmit:st,className:"bg-white rounded-2xl border border-slate-200 p-4 space-y-3 h-fit",children:[e.jsxs("div",{className:"font-bold text-slate-900 flex items-center gap-1.5",children:[e.jsx(Bt,{className:"w-4 h-4 text-slate-600"}),e.jsx("span",{children:"গ্যালারিতে ছবি যুক্ত করুন"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"ছবির শিরোনাম *"}),e.jsx("input",{type:"text",value:oe,onChange:t=>ye(t.target.value),className:"w-full px-3 py-1.5 rounded-lg border border-slate-300"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"ক্যাটাগরি"}),e.jsxs("select",{value:je,onChange:t=>qe(t.target.value),className:"w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white",children:[e.jsx("option",{value:"campus",children:"ক্যাম্পাস"}),e.jsx("option",{value:"academic",children:"একাডেমিক"}),e.jsx("option",{value:"sports",children:"ক্রীড়া"}),e.jsx("option",{value:"cultural",children:"সাংস্কৃতিক"}),e.jsx("option",{value:"national_days",children:"জাতীয় দিবস"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"ছবি আপলোড *"}),e.jsx("input",{type:"file",accept:"image/*",onChange:tt,className:"text-[11px]"}),Q&&e.jsx("img",{src:Q,alt:"Preview",className:"mt-2 h-28 w-full object-cover rounded-lg border border-slate-200"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"সংক্ষিপ্ত ক্যাপশন"}),e.jsx("input",{type:"text",value:we,onChange:t=>Ne(t.target.value),className:"w-full px-3 py-1.5 rounded-lg border border-slate-300"})]}),e.jsxs("label",{className:"flex items-start gap-2 text-[11px] text-slate-700 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:Be,onChange:t=>ke(t.target.checked),className:"mt-0.5"}),e.jsx("span",{children:"এই ছবিটি পাবলিক ওয়েবসাইটে প্রকাশের জন্য প্রাতিষ্ঠানিক অনুমোদন ও সম্মতি রয়েছে।"})]}),e.jsx("button",{type:"submit",className:"w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer",children:"গ্যালারিতে সংরক্ষণ"})]}),e.jsxs("div",{className:"lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4",children:[e.jsx("div",{className:"font-bold text-slate-900 mb-3",children:"সংরক্ষিত গ্যালারি"}),d.gallery.length===0?e.jsx("p",{className:"text-slate-500 py-6 text-center",children:"কোনো ছবি যুক্ত করা হয়নি।"}):e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:d.gallery.map(t=>e.jsxs("div",{className:"border border-slate-200 rounded-xl p-2.5 flex flex-col gap-2",children:[e.jsx("img",{src:t.imageUrl,alt:t.titleBn,className:"w-full h-32 object-cover rounded-lg"}),e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsx("div",{className:"font-bold text-slate-900 truncate",children:t.titleBn}),e.jsx("button",{type:"button",onClick:()=>p(l=>({...l,gallery:l.gallery.filter(h=>h.id!==t.id)})),className:"p-1 text-rose-600 hover:bg-rose-50 rounded cursor-pointer",children:e.jsx(pe,{className:"w-3.5 h-3.5"})})]})]},t.id))})]})]}),R==="achievements"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs",children:[e.jsxs("form",{onSubmit:at,className:"bg-white rounded-2xl border border-slate-200 p-4 space-y-3 h-fit",children:[e.jsxs("div",{className:"font-bold text-slate-900 flex items-center gap-1.5",children:[e.jsx(kt,{className:"w-4 h-4 text-slate-600"}),e.jsx("span",{children:"নতুন অর্জন যুক্ত করুন"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"শিরোনাম *"}),e.jsx("input",{type:"text",value:re,onChange:t=>Ce(t.target.value),className:"w-full px-3 py-1.5 rounded-lg border border-slate-300"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"সাল"}),e.jsx("input",{type:"text",value:Se,onChange:t=>Ye(t.target.value),className:"w-full px-2 py-1.5 rounded-lg border border-slate-300"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"ধরণ"}),e.jsxs("select",{value:De,onChange:t=>Ze(t.target.value),className:"w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white",children:[e.jsx("option",{value:"academic",children:"একাডেমিক"}),e.jsx("option",{value:"sports",children:"ক্রীড়া"}),e.jsx("option",{value:"cultural",children:"সাংস্কৃতিক"}),e.jsx("option",{value:"institutional",children:"প্রাতিষ্ঠানিক"})]})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"বিবরণ *"}),e.jsx("textarea",{rows:3,value:ce,onChange:t=>Pe(t.target.value),className:"w-full px-3 py-1.5 rounded-lg border border-slate-300"})]}),e.jsx("button",{type:"submit",className:"w-full py-2 rounded-lg bg-slate-900 text-white font-bold cursor-pointer",children:"অর্জন সংরক্ষণ"})]}),e.jsxs("div",{className:"lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-4 space-y-2",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"সংরক্ষিত অর্জনসমূহ"}),d.achievements.length===0?e.jsx("p",{className:"text-slate-500 py-6 text-center",children:"কোনো অর্জন যুক্ত করা হয়নি।"}):e.jsx("div",{className:"divide-y divide-slate-100",children:d.achievements.map(t=>e.jsxs("div",{className:"py-2.5 flex items-start justify-between gap-2",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"font-bold text-slate-900",children:[t.titleBn," (",t.year,")"]}),e.jsx("p",{className:"text-slate-600 mt-0.5",children:t.descriptionBn})]}),e.jsx("button",{type:"button",onClick:()=>p(l=>({...l,achievements:l.achievements.filter(h=>h.id!==t.id)})),className:"p-1.5 text-rose-600 hover:bg-rose-50 rounded cursor-pointer",children:e.jsx(pe,{className:"w-3.5 h-3.5"})})]},t.id))})]})]}),R==="visibility"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-3",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"পাবলিক পেজ দৃশ্যমানতা"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:Object.keys(xe).map(t=>e.jsxs("label",{className:"flex items-center gap-2 p-2 rounded-lg border border-slate-200 cursor-pointer",children:[e.jsx("input",{type:"checkbox",disabled:t==="home",checked:!!d.enabledPages[t],onChange:l=>p(h=>({...h,enabledPages:{...h.enabledPages,[t]:l.target.checked}}))}),e.jsx("span",{children:xe[t]})]},t))})]}),e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-4",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"ডাটা প্রকাশনা ও পেশাগত যোগাযোগ অনুমতি (Deny by Default)"}),e.jsx("div",{className:"space-y-2",children:[{key:"showStudentStatistics",label:"শ্রেণিভিত্তিক মোট শিক্ষার্থী পরিসংখ্যান (ব্যক্তিগত তথ্য ছাড়া)"},{key:"showPublishedExamResults",label:"অনুমোদিত পরীক্ষার সামগ্রিক ফলাফল সারসংক্ষেপ"},{key:"showCcaClubsAndEvents",label:"সহ-পাঠক্রমিক ক্লাব ও অনুষ্ঠানসমূহ"},{key:"showFormerTeachers",label:"প্রাক্তন শিক্ষক তালিকা"},{key:"showFormerCommittees",label:"পূর্ববর্তী পরিচালনা পর্ষদ আর্কাইভ"},{key:"showFeeStructure",label:"পাবলিক ফি কাঠামো"}].map(t=>e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:!!d.entityVisibility[t.key],onChange:l=>p(h=>({...h,entityVisibility:{...h.entityVisibility,[t.key]:l.target.checked}}))}),e.jsx("span",{children:t.label})]},t.key))}),e.jsxs("div",{className:"pt-2 border-t border-slate-200 space-y-2",children:[e.jsx("div",{className:"font-semibold text-slate-800",children:"কোন শিক্ষকদের পেশাগত ফোন/ইমেইল পাবলিক ওয়েবসাইটে দেখানো যাবে:"}),e.jsx("div",{className:"max-h-40 overflow-y-auto space-y-1 pr-1",children:(r||[]).filter(t=>(t.status||"active")==="active").map(t=>{const l=d.entityVisibility.publishStaffContactIds.includes(t.id);return e.jsxs("label",{className:"flex items-center gap-2 text-[11px] cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:l,onChange:h=>p(y=>{const S=new Set(y.entityVisibility.publishStaffContactIds);return h.target.checked?S.add(t.id):S.delete(t.id),{...y,entityVisibility:{...y.entityVisibility,publishStaffContactIds:Array.from(S)}}})}),e.jsxs("span",{children:[t.nameBn||t.name," (",t.designationBn||t.designation,")"]})]},t.id)})})]})]})]})]}),I==="appearance"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs",children:[e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-4",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"ব্র্যান্ডিং, রঙ ও ফন্ট"}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[f.institution.logoUrl&&e.jsx("img",{src:f.institution.logoUrl,alt:"Logo",className:"w-10 h-10 object-contain rounded border border-slate-200 bg-white p-0.5"}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-slate-800",children:"প্রতিষ্ঠানের লোগো"}),e.jsx("div",{className:"text-[11px] text-slate-500",children:"প্রতিষ্ঠান সেটিংস থেকে স্বয়ংক্রিয়ভাবে ব্যবহৃত হচ্ছে"})]})]}),e.jsx(Re,{to:"/institution/settings",className:"text-indigo-700 font-semibold hover:underline",children:"পরিবর্তন →"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"font-semibold text-slate-700",children:"প্রাতিষ্ঠানিক কালার প্যালেট"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:Jt.map(t=>e.jsxs("button",{type:"button",onClick:()=>p(l=>({...l,appearance:{...l.appearance,primaryColor:t.primary,accentColor:t.accent}})),className:"p-2.5 rounded-lg border border-slate-200 hover:border-slate-400 flex items-center gap-2 cursor-pointer text-left",children:[e.jsx("span",{className:"w-4 h-4 rounded-full shrink-0",style:{background:t.primary}}),e.jsx("span",{className:"w-4 h-4 rounded-full shrink-0",style:{background:t.accent}}),e.jsx("span",{className:"font-semibold text-slate-800",children:t.name})]},t.name))}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 pt-1",children:[e.jsxs("label",{className:"space-y-1",children:[e.jsx("span",{className:"block font-semibold text-slate-700",children:"প্রাইমারি রঙ"}),e.jsx("input",{type:"color",value:d.appearance.primaryColor,onChange:t=>p(l=>({...l,appearance:{...l.appearance,primaryColor:t.target.value}})),className:"w-full h-9 rounded border border-slate-300 cursor-pointer"})]}),e.jsxs("label",{className:"space-y-1",children:[e.jsx("span",{className:"block font-semibold text-slate-700",children:"অ্যাকসেন্ট রঙ"}),e.jsx("input",{type:"color",value:d.appearance.accentColor,onChange:t=>p(l=>({...l,appearance:{...l.appearance,accentColor:t.target.value}})),className:"w-full h-9 rounded border border-slate-300 cursor-pointer"})]})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"বাংলা ফন্ট"}),e.jsxs("select",{value:d.appearance.bengaliFont,onChange:t=>p(l=>({...l,appearance:{...l.appearance,bengaliFont:t.target.value}})),className:"w-full px-3 py-2 rounded-lg border border-slate-300 bg-white",children:[e.jsx("option",{value:"Noto Serif Bengali",children:"Noto Serif Bengali"}),e.jsx("option",{value:"Hind Siliguri",children:"Hind Siliguri"}),e.jsx("option",{value:"Kalpurush",children:"Kalpurush"}),e.jsx("option",{value:"SolaimanLipi",children:"SolaimanLipi"})]})]}),e.jsxs("div",{className:"space-y-2 pt-1",children:[e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:d.appearance.showEiinInHeader,onChange:t=>p(l=>({...l,appearance:{...l.appearance,showEiinInHeader:t.target.checked}}))}),e.jsx("span",{children:"হেডারে EIIN প্রদর্শন করুন"})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:d.appearance.showAddressInHeader,onChange:t=>p(l=>({...l,appearance:{...l.appearance,showAddressInHeader:t.target.checked}}))}),e.jsx("span",{children:"হেডারে ঠিকানা প্রদর্শন করুন"})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:d.appearance.showNoticeTicker,onChange:t=>p(l=>({...l,appearance:{...l.appearance,showNoticeTicker:t.target.checked}}))}),e.jsx("span",{children:"নোটিশ টিকার চালু রাখুন (প্রকাশিত নোটিশ থাকলে)"})]})]})]}),e.jsx("div",{className:"space-y-4",children:e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-3",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"হোমপেজ সেকশন ক্রম ও দৃশ্যমানতা"}),e.jsx("div",{className:"space-y-1.5",children:[...d.homeSections].sort((t,l)=>t.order-l.order).map((t,l,h)=>e.jsxs("div",{className:"flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/70",children:[e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:t.visible,onChange:y=>p(S=>({...S,homeSections:S.homeSections.map(Y=>Y.key===t.key?{...Y,visible:y.target.checked}:Y)}))}),e.jsx("span",{className:"font-semibold text-slate-800",children:Vt[t.key]||t.key})]}),e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx("button",{type:"button",disabled:l===0,onClick:()=>p(y=>({...y,homeSections:He(h,l,-1)})),className:"p-1 rounded hover:bg-slate-200 disabled:opacity-30 cursor-pointer",children:e.jsx(Ct,{className:"w-3.5 h-3.5"})}),e.jsx("button",{type:"button",disabled:l===h.length-1,onClick:()=>p(y=>({...y,homeSections:He(h,l,1)})),className:"p-1 rounded hover:bg-slate-200 disabled:opacity-30 cursor-pointer",children:e.jsx(St,{className:"w-3.5 h-3.5"})})]})]},t.key))})]})})]}),I==="seo"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs",children:[e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-3",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"এসইও, ক্যানোনিকাল ও সার্চ ইনডেক্সিং"}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"পাবলিক ওয়েবসাইট URL (Canonical ও Sitemap এর জন্য)"}),e.jsx("input",{type:"url",placeholder:"https://school.edu.bd",value:d.seo.siteUrl,onChange:t=>p(l=>({...l,seo:{...l.seo,siteUrl:t.target.value}})),className:"w-full px-3 py-2 rounded-lg border border-slate-300"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"মেটা শিরোনাম (Meta Title)"}),e.jsx("input",{type:"text",placeholder:f.institution.nameBn,value:d.seo.metaTitleBn,onChange:t=>p(l=>({...l,seo:{...l.seo,metaTitleBn:t.target.value}})),className:"w-full px-3 py-2 rounded-lg border border-slate-300"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-700 mb-1",children:"মেটা বিবরণ (Meta Description)"}),e.jsx("textarea",{rows:3,value:d.seo.metaDescriptionBn,onChange:t=>p(l=>({...l,seo:{...l.seo,metaDescriptionBn:t.target.value}})),className:"w-full px-3 py-2 rounded-lg border border-slate-300"})]}),e.jsxs("label",{className:"flex items-center gap-2 cursor-pointer pt-1",children:[e.jsx("input",{type:"checkbox",checked:d.seo.robotsAllowIndex,onChange:t=>p(l=>({...l,seo:{...l.seo,robotsAllowIndex:t.target.checked}}))}),e.jsx("span",{children:"সার্চ ইঞ্জিন (Google/Bing/AI) ইনডেক্সিং অনুমোদন করুন (robots: index,follow)"})]})]}),e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-3",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"স্বয়ংক্রিয় robots.txt ও sitemap.xml প্রিভিউ"}),e.jsx("pre",{className:"p-3 rounded-lg bg-slate-900 text-slate-100 text-[11px] overflow-x-auto",children:(T==null?void 0:T.files["robots.txt"])||"—"}),e.jsx("pre",{className:"p-3 rounded-lg bg-slate-900 text-slate-100 text-[11px] max-h-56 overflow-auto",children:(T==null?void 0:T.files["sitemap.xml"])||"—"})]})]}),I==="preview"&&e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-2.5 rounded-xl border border-slate-200 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsxs("button",{type:"button",onClick:()=>L("desktop"),className:`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 font-semibold cursor-pointer ${U==="desktop"?"bg-slate-900 text-white":"text-slate-600 hover:bg-slate-100"}`,children:[e.jsx(Dt,{className:"w-3.5 h-3.5"})," ডেস্কটপ"]}),e.jsxs("button",{type:"button",onClick:()=>L("tablet"),className:`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 font-semibold cursor-pointer ${U==="tablet"?"bg-slate-900 text-white":"text-slate-600 hover:bg-slate-100"}`,children:[e.jsx(Pt,{className:"w-3.5 h-3.5"})," ট্যাবলেট"]}),e.jsxs("button",{type:"button",onClick:()=>L("mobile"),className:`px-2.5 py-1 rounded-lg inline-flex items-center gap-1 font-semibold cursor-pointer ${U==="mobile"?"bg-slate-900 text-white":"text-slate-600 hover:bg-slate-100"}`,children:[e.jsx(It,{className:"w-3.5 h-3.5"})," মোবাইল"]})]}),e.jsxs("div",{className:"text-[11px] text-emerald-700 font-semibold flex items-center gap-1",children:[e.jsx(Fe,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"ইউনিফায়েড পাবলিক রেন্ডারার (ব্যক্তিগত তথ্যমুক্ত)"})]})]}),e.jsx("div",{className:"bg-slate-200/70 rounded-2xl p-3 flex justify-center overflow-x-auto",children:e.jsx("div",{className:"bg-white rounded-xl border border-slate-300 shadow-sm overflow-hidden transition-all",style:{width:U==="mobile"?"390px":U==="tablet"?"768px":"100%",minHeight:"640px"},children:e.jsx(ut,{bundle:f,mode:"preview"})})})]}),I==="deploy"&&e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs",children:[e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-sm font-bold text-slate-900",children:"মোড-ক: স্ট্যাটিক ওয়েবসাইট (GitHub → Cloudflare Pages)"}),e.jsx("p",{className:"text-[11px] text-slate-500 mt-0.5",children:"সম্পূর্ণ ব্যাকএন্ড ও ডাটাবেজমুক্ত দ্রুত ও নিরাপদ স্ট্যাটিক HTML/CSS/JSON/Sitemap বান্ডেল।"})]}),T&&e.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[11px] shrink-0",children:[T.pageCount," পেজ •"," ",Math.max(1,Math.round(T.totalBytes/1024))," KB"]})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:e.jsxs("button",{type:"button",onClick:it,className:"px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold inline-flex items-center gap-1.5 cursor-pointer",children:[e.jsx(Et,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"স্ট্যাটিক সাইট ZIP ডাউনলোড (অফলাইন)"})]})}),e.jsxs("div",{className:"border-t border-slate-200 pt-4 space-y-3",children:[e.jsx("div",{className:"font-bold text-slate-800",children:"গিটহাব রিপোজিটরি কনফিগারেশন"}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-600 mb-1",children:"Owner / Org"}),e.jsx("input",{type:"text",placeholder:"my-school-org",value:d.githubDeploy.repoOwner,onChange:t=>p(l=>({...l,githubDeploy:{...l.githubDeploy,repoOwner:t.target.value}})),className:"w-full px-2.5 py-1.5 rounded-lg border border-slate-300"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-600 mb-1",children:"Repository"}),e.jsx("input",{type:"text",placeholder:"school-website",value:d.githubDeploy.repoName,onChange:t=>p(l=>({...l,githubDeploy:{...l.githubDeploy,repoName:t.target.value}})),className:"w-full px-2.5 py-1.5 rounded-lg border border-slate-300"})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-600 mb-1",children:"Branch"}),e.jsx("input",{type:"text",placeholder:"main",value:d.githubDeploy.branch,onChange:t=>p(l=>({...l,githubDeploy:{...l.githubDeploy,branch:t.target.value}})),className:"w-full px-2.5 py-1.5 rounded-lg border border-slate-300"})]})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block font-semibold text-slate-600 mb-1",children:"GitHub Fine-Grained Token (শুধুমাত্র বর্তমান সেশনের জন্য — ডাটাবেজে সংরক্ষিত হয় না)"}),e.jsx("input",{type:"password",autoComplete:"off",placeholder:"github_pat_...",value:q,onChange:t=>Ke(t.target.value),className:"w-full px-3 py-1.5 rounded-lg border border-slate-300 font-mono"})]}),Te&&e.jsx("div",{className:"p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700",children:Te}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsxs("button",{type:"button",disabled:Ie,onClick:lt,className:"px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[Ie&&e.jsx(We,{className:"w-3.5 h-3.5 animate-spin"}),e.jsx("span",{children:"সংযোগ যাচাই"})]}),V&&e.jsxs("button",{type:"button",disabled:Ue,onClick:nt,className:"px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50",children:[Ue?e.jsx(We,{className:"w-3.5 h-3.5 animate-spin"}):e.jsx(ze,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"গিটহাবে ডিপ্লয় করুন"})]})]}),d.githubDeploy.lastCommitSha&&e.jsxs("div",{className:"text-[11px] text-slate-600 pt-1",children:["সর্বশেষ ডিপ্লয়: ",new Date(d.githubDeploy.lastDeployedAt||"").toLocaleString("bn-BD")," ","•"," ",e.jsx("a",{href:d.githubDeploy.lastCommitUrl,target:"_blank",rel:"noreferrer",className:"text-indigo-700 font-mono hover:underline",children:d.githubDeploy.lastCommitSha.slice(0,8)})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-700 space-y-1",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"Cloudflare Pages সংযোগ নির্দেশিকা:"}),e.jsx("div",{children:"১. Cloudflare Dashboard → Workers & Pages → Create → Connect to Git।"}),e.jsx("div",{children:"২. উপরের গিটহাব রিপোজিটরি ও ব্রাঞ্চ নির্বাচন করুন।"}),e.jsxs("div",{children:["৩. Framework preset: ",e.jsx("code",{children:"None"}),", Build command: ফাঁকা, Build output directory: ",e.jsx("code",{children:"/"}),"।"]}),e.jsx("div",{children:"৪. প্রতিবার গিটহাবে ডিপ্লয় করলেই Cloudflare স্বয়ংক্রিয়ভাবে লাইভ আপডেট করবে।"})]})]})]}),e.jsxs("div",{className:"bg-white rounded-2xl border border-slate-200 p-5 space-y-4 h-fit",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-sm font-bold text-slate-900",children:"মোড-খ: সম্পূর্ণ বিদ্যালোক কাস্টম হোস্টিং (Public + Protected App)"}),e.jsx("p",{className:"text-[11px] text-slate-500 mt-0.5",children:"একই Node.js সার্ভারে লগইনবিহীন পাবলিক ওয়েবসাইট এবং রোল-ভিত্তিক সুরক্ষিত বিদ্যালোক অ্যাপ।"})]}),e.jsxs("div",{className:"space-y-2 text-[11px]",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-bold text-slate-800",children:"পাবলিক ওয়েবসাইট রুট (লগইনমুক্ত)"}),e.jsx("code",{className:"text-emerald-700",children:"#/site"})," •"," ",e.jsx("code",{className:"text-slate-600",children:"GET /api/public/website"})]}),e.jsxs("a",{href:"#/site",target:"_blank",rel:"noreferrer",className:"px-2.5 py-1 rounded-lg bg-white border border-slate-300 font-semibold text-slate-700 hover:bg-slate-100 inline-flex items-center gap-1",children:[e.jsx(Ge,{className:"w-3 h-3"})," খুলুন"]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2",children:[e.jsx(Ut,{className:"w-4 h-4 text-slate-600 shrink-0 mt-0.5"}),e.jsxs("div",{children:[e.jsx("div",{className:"font-bold text-slate-800",children:"প্রাইভেট অ্যাপ্লিকেশন সুরক্ষা"}),e.jsxs("p",{className:"text-slate-600 mt-0.5 leading-relaxed",children:["সকল প্রশাসনিক রুট বিদ্যমান ",e.jsx("code",{children:"useAuthStore"})," ও RBAC দ্বারা সুরক্ষিত। সার্ভার-সাইড এন্ডপয়েন্ট ",e.jsx("code",{children:"/api/public/website"})," শুধুমাত্র প্রাইভেসি-যাচাইকৃত অনুমোদিত পাবলিক স্ন্যাপশট পরিবেশন করে; কোনো শিক্ষার্থী, এনআইডি বা আর্থিক ডাটাবেজ টেবিল এতে অ্যাক্সেসযোগ্য নয়।"]})]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 space-y-1",children:[e.jsx("div",{className:"font-bold text-slate-900",children:"সামঞ্জস্যপূর্ণ হোস্টিং প্রোফাইল:"}),e.jsxs("div",{children:["• Node.js 20+ VPS / Docker (",e.jsx("code",{children:"deployment/Dockerfile"}),") অথবা রিভার্স-প্রক্সি (Nginx/Caddy + TLS)।"]}),e.jsxs("div",{children:["• সাধারণ PHP শেয়ার্ড হোস্টিং-এ সম্পূর্ণ বিদ্যালোক ব্যাকএন্ড চলবে না — সেক্ষেত্রে উপরের ",e.jsx("strong",{children:"মোড-ক (স্ট্যাটিক ZIP / Cloudflare Pages)"})," ব্যবহার করুন।"]})]})]})]})]})]})};export{ts as Website,ts as default};
