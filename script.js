
  /* ===========================
     Small interactive JS
     - theme toggle
     - mobile menu
     - form handling (Formspree + fallback)
     - fill small placeholders
     =========================== */

  (function(){
    // placeholders: replace these strings with your name / title / email
    const NAME = "Your Name";
    const TITLE = "Web Developer";
    const EMAIL = "you@domain.com";

    document.getElementById('brandName').textContent = NAME;
    document.getElementById('brandTitle').textContent = TITLE;
    document.getElementById('heroName').textContent = NAME;
    document.getElementById('aboutName').textContent = NAME;
    document.getElementById('emailPlaceholder').textContent = EMAIL;
    document.getElementById('mailto').href = 'mailto:' + EMAIL;
    document.getElementById('year').textContent = new Date().getFullYear();

    // theme toggle
    const themeBtn = document.getElementById('themeToggle');
    let light = false;
    function updateTheme(){
      document.body.classList.toggle('light', light);
      themeBtn.textContent = light ? '🌙' : '☀️';
    }
    themeBtn.addEventListener('click', ()=>{ light = !light; updateTheme(); });
    // initialize theme based on prefers-color-scheme
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme:light)').matches) {
      light = true;
    }
    updateTheme();

    // mobile menu (simple toggle that clones nav links into overlay)
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    let mobileOpen = false;
    let mobileOverlay;
    hamburger.addEventListener('click', ()=>{
      mobileOpen = !mobileOpen;
      if (mobileOpen){
        mobileOverlay = document.createElement('div');
        mobileOverlay.style.position = 'fixed';
        mobileOverlay.style.inset = '0';
        mobileOverlay.style.background = 'linear-gradient(180deg, rgba(2,6,23,0.94), rgba(2,6,23,0.88))';
        mobileOverlay.style.zIndex = 80;
        mobileOverlay.style.display = 'grid';
        mobileOverlay.style.placeItems = 'center';
        mobileOverlay.innerHTML = '<div style="width:90%;max-width:380px;background:transparent;padding:24px;border-radius:14px;display:flex;flex-direction:column;gap:12px;align-items:center;">' + navLinks.innerHTML + '<button class="cta" onclick="document.getElementById(\\'contact\\').scrollIntoView({behavior:\\'smooth\\'})">Hire me</button><button aria-label=\"close\" style=\"margin-top:6px;padding:8px 12px;border-radius:10px\">Close</button></div>';
        mobileOverlay.querySelector('button[aria-label="close"]').addEventListener('click', closeMobile);
        document.body.appendChild(mobileOverlay);
      } else closeMobile();
    });
    function closeMobile(){ mobileOpen=false; if (mobileOverlay) mobileOverlay.remove(); }

    // Smooth link scrolling for nav anchors (handles in-page)
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', e=>{
        const href = a.getAttribute('href');
        if (href === '#') return;
        const el = document.querySelector(href);
        if (el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); if (mobileOpen) closeMobile(); }
      });
    });

    // Form handling: try Formspree; if blocked or not configured, send via mailto fallback message to user (front-end fallback)
    window.handleFormSubmit = async function(ev){
      ev.preventDefault();
      const form = ev.target;
      const status = document.getElementById('formStatus');
      status.textContent = 'Sending…';
      const data = new FormData(form);

      try {
        // Attempt to submit to action (Formspree)
        const action = form.getAttribute('action');
        if (!action || action.includes('your-form-id')) {
          // Likely placeholder: fallback to opening mailto with prefilled body
          throw new Error('Form endpoint not configured');
        }
        const resp = await fetch(action, {
          method: form.method || 'POST',
          headers: { 'Accept': 'application/json' },
          body: data
        });
        if (resp.ok){
          status.textContent = 'Thanks — message sent!';
          form.reset();
          return true;
        } else {
          const text = await resp.text();
          throw new Error('Network error: ' + resp.status);
        }
      } catch (err) {
        // Fallback: mailto link
        const name = encodeURIComponent(data.get('name') || '');
        const email = encodeURIComponent(data.get('_replyto') || '');
        const subject = encodeURIComponent(data.get('subject') || 'Contact from website');
        const message = encodeURIComponent(data.get('message') || '');
        const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
        const mailto = `mailto:${encodeURIComponent('${EMAIL}') || 'you@domain.com'}?subject=${subject}&body=${body}`;
        // open mail client
        status.innerHTML = 'Could not send automatically — opening your email app as a fallback.';
        window.location.href = mailto;
        return false;
      }
    };

    // keyboard accessibility: allow Enter on project cards to simulate hover open (example)
    document.querySelectorAll('.project').forEach(card=>{
      card.addEventListener('keydown', e=>{
        if (e.key === 'Enter' || e.key === ' ') {
          card.classList.toggle('focused');
        }
      });
    });

  })();
