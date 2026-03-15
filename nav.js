/* =====================================================
   NMC MCA — nav.js
   3-layer header:
     Layer 1 — .site-header (logo + name + disclosure)
     Layer 2 — .site-header (logo + name)
     Layer 3 — #navbar (2 rows: utility + main)
   All links from the original site preserved.
   Overflow solved by splitting into 2 nav rows.
===================================================== */
(function(){
'use strict';

var NAV = `
<!-- ─── Site header — logo + college name + disclosure (right) ─── -->
<header class="site-header" role="banner" aria-label="Site identity">
  <div class="container site-header__inner">

    <a href="index.html" class="site-header__logo-link" aria-label="Go to NMC MCA home page">
      <img
        src="nmclogo.jpeg"
        alt="Nehru Memorial College — MCA Department logo"
        class="site-header__logo-img"
        width="76" height="76"
        onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'"
      />
      <div class="site-header__logo-fallback" aria-hidden="true">NMC</div>
    </a>

    <div class="site-header__text">
      <div class="site-header__college">Nehru Memorial College (Autonomous)</div>
      <div class="site-header__dept">Department of Master of Computer Applications</div>
      <div class="site-header__meta" aria-label="College details">
        <span>Puthanampatti – 621 007, Tiruchirappalli Dt, Tamil Nadu</span>
        <span class="site-header__sep" aria-hidden="true">|</span>
        <span>Bharathidasan University</span>
        <span class="site-header__sep" aria-hidden="true">|</span>
        <span class="site-header__badge">NAAC A+</span>
        <span class="site-header__badge">AICTE Approved</span>
      </div>
    </div>

    <!-- Mandatory Disclosure — right-aligned -->
    <a href="https://www.nmc.ac.in/nmcmca/mandatorydisclosure/Mandatory%20Disclosure%20MCA.pdf"
       target="_blank" rel="noopener"
       class="site-header__disclosure"
       aria-label="Mandatory Disclosure 2023-24 PDF">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      <span>Mandatory Disclosure<br><small>2023–24</small></span>
    </a>

    <!-- Hamburger: mobile only -->
    <button class="nav-ham" id="navHam"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="navDrawer">
      <span></span><span></span><span></span>
    </button>

  </div>
</header>

<!-- ─── LAYER 3: Navbar — two rows ─── -->
<nav id="navbar" role="navigation" aria-label="Main navigation">

  <!-- Row A: utility / secondary links -->
  <div id="nav-row-top" role="menubar" aria-label="Secondary navigation">
    <div class="container nav-top-inner">

      <div class="nav-top-left">
        <a href="index.html" class="nav-top-link" data-page="index" role="menuitem">Home</a>
        <a href="mailto:mcanmc@nmc.ac.in" class="nav-top-link" role="menuitem">Contact</a>
        <a href="https://www.nmc.ac.in/nmcmca/mca-student-feedback.php" target="_blank" rel="noopener" class="nav-top-link" role="menuitem">Feedback</a>
        <a href="https://www.aicte-india.org/feedback/index.php" target="_blank" rel="noopener" class="nav-top-link" role="menuitem">AICTE Feedback</a>
        <a href="aicte-approvals.html" class="nav-top-link" data-page="aicte-approvals" role="menuitem">Reports</a>
      </div>



    </div>
  </div>

  <!-- Row B: primary / main links with dropdowns -->
  <div id="nav-row-main">
    <div class="container nav-main-inner">
      <div class="nav-links" role="menubar" aria-label="Primary navigation">

        <a href="vision-mission.html" data-page="vision-mission" role="menuitem">Vision &amp; Mission</a>

        <a href="board-of-governors.html" data-page="board-of-governors" role="menuitem">Board of Governors</a>

        <!-- Academic dropdown -->
        <div class="nav-dropdown" role="none">
          <button role="menuitem" aria-haspopup="true" aria-expanded="false">Academic ▾</button>
          <div class="nav-dropdown__menu" role="menu" aria-label="Academic">
            <a href="programmes.html" data-page="programmes" role="menuitem">Programmes</a>
            <a href="peo.html" data-page="peo" role="menuitem">Programme Educational Objectives</a>
            <a href="pso.html" data-page="pso" role="menuitem">Programme Specific Outcomes (PSO)</a>
            <a href="po.html" data-page="po" role="menuitem">Programme Outcomes (PO)</a>
            <a href="course-structure.html" data-page="course-structure" role="menuitem">Course Structure</a>
            <hr role="separator"/>
            <div class="submenu-label" role="presentation">Faculty</div>
            <a href="faculty.html" data-page="faculty" role="menuitem">Teaching Faculty</a>
            <a href="supporting-staff.html" data-page="supporting-staff" role="menuitem">Supporting Staff</a>
            <hr role="separator"/>
            <a href="https://www.nmc.ac.in/nmcmca/mou/Principal-AV%20sir.pdf" target="_blank" rel="noopener" role="menuitem">Principal Profile ↗</a>
          </div>
        </div>

        <a href="facilities.html" data-page="facilities" role="menuitem">Facilities</a>

        <!-- Committees dropdown -->
        <div class="nav-dropdown" role="none">
          <button role="menuitem" aria-haspopup="true" aria-expanded="false">Committees ▾</button>
          <div class="nav-dropdown__menu" role="menu" aria-label="Committees">
            <a href="anti-ragging.html" data-page="anti-ragging" role="menuitem">Anti-Ragging Committee</a>
            <a href="grievance.html" data-page="grievance" role="menuitem">Grievance Redressal</a>
            <a href="sc-st-committee.html" data-page="sc-st-committee" role="menuitem">Committee for SC / ST</a>
            <a href="icc-committee.html" data-page="icc-committee" role="menuitem">Internal Complaint Committee (ICC)</a>
          </div>
        </div>

        <!-- Certificates dropdown -->
        <div class="nav-dropdown" role="none">
          <button role="menuitem" aria-haspopup="true" aria-expanded="false">Certificates ▾</button>
          <div class="nav-dropdown__menu" role="menu" aria-label="Certificates">
            <a href="https://www.nmc.ac.in/nmcmca/mou/Fire%20and%20Safety%20Certificate_AICTE.pdf" target="_blank" rel="noopener" role="menuitem">Fire and Safety Certificate ↗</a>
            <a href="https://www.nmc.ac.in/nmcmca/mou/Form%20D_AICTE.pdf" target="_blank" rel="noopener" role="menuitem">Occupancy Certificate ↗</a>
            <a href="https://www.nmc.ac.in/nmcmca/mou/AUDIT%20STATEMENT%203%20Yrs.pdf" target="_blank" rel="noopener" role="menuitem">Accounted Audited Statement ↗</a>
          </div>
        </div>

        <!-- AICTE Reports dropdown -->
        <div class="nav-dropdown" role="none">
          <button role="menuitem" aria-haspopup="true" aria-expanded="false">AICTE Reports ▾</button>
          <div class="nav-dropdown__menu" role="menu" aria-label="AICTE Approval Reports">
            <a href="aicte-approvals.html" data-page="aicte-approvals" role="menuitem">Extension of Approval (EoA)</a>
            <a href="https://www.nmc.ac.in/nmcmca/mou/LoA%20Report%2021-22.PDF" target="_blank" rel="noopener" role="menuitem">Letter of Approval 2021–22 ↗</a>
          </div>
        </div>

        <!-- Admission dropdown -->
        <div class="nav-dropdown" role="none">
          <button role="menuitem" aria-haspopup="true" aria-expanded="false">Admission ▾</button>
          <div class="nav-dropdown__menu" role="menu" aria-label="Admission">
            <a href="https://www.nmc.ac.in/nmcmca/mou/List%20of%20MCA%20Applicants23.pdf" target="_blank" rel="noopener" role="menuitem">List of MCA Applicants ↗</a>
          </div>
        </div>

      </div>
    </div>
  </div>

</nav>

<!-- ─── Mobile Drawer (slides in from left) ─── -->
<div class="nav-drawer" id="navDrawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
  <div class="nav-drawer__close">
    <div class="nav-drawer__logo">NMC <span>MCA</span></div>
    <div class="nav-drawer__x" id="navDrawerClose" role="button" tabindex="0" aria-label="Close menu">✕</div>
  </div>

  <div class="nav-drawer__section-label">Main Pages</div>
  <a href="index.html" data-page="index">Home</a>
  <a href="vision-mission.html" data-page="vision-mission">Vision &amp; Mission</a>
  <a href="board-of-governors.html" data-page="board-of-governors">Board of Governors</a>
  <a href="facilities.html" data-page="facilities">Facilities</a>

  <div class="nav-drawer__section-label">Academic</div>
  <details>
    <summary>Academic ▾</summary>
    <a href="programmes.html" data-page="programmes">Programmes</a>
    <a href="peo.html" data-page="peo">Programme Educational Objectives</a>
    <a href="pso.html" data-page="pso">Programme Specific Outcomes</a>
    <a href="po.html" data-page="po">Programme Outcomes</a>
    <a href="course-structure.html" data-page="course-structure">Course Structure</a>
    <a href="faculty.html" data-page="faculty">Teaching Faculty</a>
    <a href="supporting-staff.html" data-page="supporting-staff">Supporting Staff</a>
  </details>

  <div class="nav-drawer__section-label">Committees</div>
  <a href="anti-ragging.html" data-page="anti-ragging">Anti-Ragging Committee</a>
  <a href="grievance.html" data-page="grievance">Grievance Redressal</a>
  <a href="sc-st-committee.html" data-page="sc-st-committee">Committee for SC / ST</a>
  <a href="icc-committee.html" data-page="icc-committee">Internal Complaint Committee (ICC)</a>

  <div class="nav-drawer__section-label">Documents &amp; Links</div>
  <a href="aicte-approvals.html" data-page="aicte-approvals">AICTE Approvals</a>
  <a href="https://www.nmc.ac.in/nmcmca/Academics/Academic%20Calender%20-%202025-2026.pdf" target="_blank" rel="noopener">Academic Calendar ↗</a>
  <a href="https://www.nmc.ac.in/nmcmca/syllabus/MCA_Syllabus.pdf" target="_blank" rel="noopener">Detailed Syllabus ↗</a>
  <a href="https://www.nmc.ac.in/nmcmca/mou/Fire%20and%20Safety%20Certificate_AICTE.pdf" target="_blank" rel="noopener">Fire &amp; Safety Certificate ↗</a>
  <a href="https://www.nmc.ac.in/nmcmca/mou/Form%20D_AICTE.pdf" target="_blank" rel="noopener">Occupancy Certificate ↗</a>
  <a href="https://www.nmc.ac.in/nmcmca/mou/AUDIT%20STATEMENT%203%20Yrs.pdf" target="_blank" rel="noopener">Audited Statement ↗</a>
  <a href="https://www.nmc.ac.in/nmcmca/mou/List%20of%20MCA%20Applicants23.pdf" target="_blank" rel="noopener">MCA Applicants List ↗</a>
  <a href="https://www.nmc.ac.in/nmcmca/mou/LoA%20Report%2021-22.PDF" target="_blank" rel="noopener">Letter of Approval 2021–22 ↗</a>
  <a href="https://www.nmc.ac.in/nmcmca/mca-student-feedback.php" target="_blank" rel="noopener">Student Feedback ↗</a>
  <a href="https://www.nmc.ac.in/nmcmca/mandatorydisclosure/Mandatory%20Disclosure%20MCA.pdf" target="_blank" rel="noopener" style="color:var(--gold);font-weight:700;">📋 Mandatory Disclosure 2023–24</a>
  <a href="mailto:mcanmc@nmc.ac.in" style="margin-top:4px;">📧 mcanmc@nmc.ac.in</a>
</div>
`;

/* ── Footer ── */
var FOOTER = `
<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-logo-wrap">
          <img src="nmclogo.jpg"
               alt="NMC MCA Logo"
               class="footer-logo-img"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
          <div class="footer-logo-fallback" style="display:none">
            <div class="footer-logo__icon">NMC</div>
            <div>
              <div class="footer-logo__name">Nehru Memorial College</div>
              <div class="footer-logo__dept">MCA Department</div>
            </div>
          </div>
        </div>
        <div class="footer-ci">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <p>Puthanampatti – 621 007,<br>Tiruchirappalli Dt, Tamil Nadu</p>
        </div>
        <div class="footer-ci">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          <p><a href="mailto:mcanmc@nmc.ac.in">mcanmc@nmc.ac.in</a></p>
        </div>
        <div class="footer-ci">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <p>Affiliated to Bharathidasan University</p>
        </div>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
          <span class="badge badge-gold">NAAC A+</span>
          <span class="badge badge-navy">AICTE Approved</span>
          <span class="badge badge-navy">Autonomous</span>
        </div>
      </div>
      <div>
        <h4 class="footer-h">Quick Links</h4>
        <ul class="footer-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="vision-mission.html">Vision &amp; Mission</a></li>
          <li><a href="board-of-governors.html">Board of Governors</a></li>
          <li><a href="programmes.html">Programmes</a></li>
          <li><a href="faculty.html">Teaching Faculty</a></li>
          <li><a href="supporting-staff.html">Supporting Staff</a></li>
          <li><a href="facilities.html">Facilities</a></li>
          <li><a href="aicte-approvals.html">AICTE Approvals</a></li>
          <li><a href="anti-ragging.html">Anti-Ragging</a></li>
          <li><a href="grievance.html">Grievance Redressal</a></li>
          <li><a href="sc-st-committee.html">SC/ST Committee</a></li>
          <li><a href="icc-committee.html">ICC Committee</a></li>
          <li><a href="https://www.nmc.ac.in" target="_blank" rel="noopener">NMC Main Website ↗</a></li>
          <li><a href="https://www.aicte-india.org" target="_blank" rel="noopener">AICTE India ↗</a></li>
          <li><a href="https://www.bdu.ac.in" target="_blank" rel="noopener">Bharathidasan University ↗</a></li>
        </ul>
      </div>
      <div>
        <h4 class="footer-h">Find Us</h4>
        <div class="footer-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.5!2d78.6849!3d11.0638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf51a3fb01bb3%3A0x1e3b62b8d9f4abcd!2sNehru+Memorial+College!5e0!3m2!1sen!2sin!4v1"
            allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
            title="Nehru Memorial College, Puthanampatti">
          </iframe>
          <a class="footer-map-link" href="https://maps.google.com/?q=Nehru+Memorial+College,Puthanampatti,Tamil+Nadu"
             target="_blank" rel="noopener">↗ Open in Google Maps</a>
        </div>
        <div style="margin-top:14px">
          <p style="font-family:var(--fh);font-size:.76rem;color:rgba(255,255,255,.42)">Director &amp; HOD: Dr. D. Jayachitra</p>
          <p style="font-family:var(--fh);font-size:.76rem;color:rgba(255,255,255,.42)">Principal: Dr. A. Venkatesan</p>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 NMC MCA Department, <a href="https://www.nmc.ac.in" target="_blank" rel="noopener">Nehru Memorial College (Autonomous)</a>. All Rights Reserved.</p>
      <p>NAAC Accredited: <strong style="color:var(--gold)">A+ Grade</strong> &nbsp;|&nbsp; AICTE Approved since 2021–22</p>
    </div>
  </div>
</footer>
`;

function init(){
  var navEl = document.getElementById('nav-placeholder');
  if(navEl) navEl.outerHTML = NAV;
  var ftEl  = document.getElementById('footer-placeholder');
  if(ftEl)  ftEl.outerHTML  = FOOTER;

  /* Active links */
  var page = document.body.dataset.page || 'index';
  document.querySelectorAll('[data-page]').forEach(function(el){
    if(el.dataset.page === page) el.classList.add('active');
  });

  /* Navbar scroll shadow */
  var nb = document.getElementById('navbar');
  if(nb){
    window.addEventListener('scroll', function(){
      nb.classList.toggle('scrolled', window.scrollY > 10);
    }, {passive:true});
  }

  /* Hamburger open */
  var ham    = document.getElementById('navHam');
  var drawer = document.getElementById('navDrawer');
  var closeX = document.getElementById('navDrawerClose');

  function closeDrawer(){
    if(!drawer) return;
    drawer.classList.remove('open');
    if(ham){ ham.classList.remove('open'); ham.setAttribute('aria-expanded','false'); }
    document.body.style.overflow = '';
  }

  if(ham && drawer){
    ham.addEventListener('click', function(){
      var open = drawer.classList.toggle('open');
      ham.classList.toggle('open', open);
      ham.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    if(closeX){
      closeX.addEventListener('click', closeDrawer);
      closeX.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' ') closeDrawer(); });
    }
    document.addEventListener('click', function(e){
      if(!drawer.contains(e.target) && !ham.contains(e.target)) closeDrawer();
    });
    drawer.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeDrawer);
    });
  }

  /* Dropdown aria-expanded */
  document.querySelectorAll('.nav-dropdown').forEach(function(dd){
    var trigger = dd.querySelector('button') || dd.querySelector('[aria-haspopup]');
    if(!trigger) return;
    dd.addEventListener('mouseenter', function(){ trigger.setAttribute('aria-expanded','true'); });
    dd.addEventListener('mouseleave', function(){ trigger.setAttribute('aria-expanded','false'); });
  });

  /* Tabs */
  document.querySelectorAll('.tab-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var wrap = btn.closest('[data-tabs]') || btn.parentElement.parentElement;
      wrap.querySelectorAll('.tab-btn').forEach(function(b){ b.classList.remove('active'); });
      wrap.querySelectorAll('.tab-content').forEach(function(c){ c.classList.remove('active'); });
      btn.classList.add('active');
      var tc = document.getElementById('tab-' + btn.dataset.tab);
      if(tc) tc.classList.add('active');
    });
  });
}

if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
