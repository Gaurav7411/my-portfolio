// Gaurav Kumar (BCA & MCA) Full-Stack Portfolio Client Engine

document.addEventListener('DOMContentLoaded', () => {
  // 0. Light / Dark Mode Theme Toggle
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeToggleIcon = document.getElementById('theme-toggle-icon');

  function applyTheme(theme) {
    if (theme === 'light') {
      htmlEl.classList.remove('dark');
      htmlEl.classList.add('light');
      if (themeToggleIcon) {
        themeToggleIcon.className = 'fa-solid fa-moon text-base text-slate-700';
      }
    } else {
      htmlEl.classList.remove('light');
      htmlEl.classList.add('dark');
      if (themeToggleIcon) {
        themeToggleIcon.className = 'fa-solid fa-sun text-base text-amber-400';
      }
    }
  }

  let currentTheme = localStorage.getItem('gk_theme') || 'dark';
  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('gk_theme', currentTheme);
      applyTheme(currentTheme);
    });
  }


  // 0.5 Continuous Hero Typing Animation ("I’m Gaurav Kumar. / I Engineer Scalable Web & Cloud Systems.")
  const heroTypingEl = document.getElementById('hero-typing-text');
  if (heroTypingEl) {
    const line1Prefix = 'I’m ';
    const line1Name = 'Gaurav Kumar';
    const line1Suffix = '.';
    const line2Text = 'I Engineer Scalable Web & Cloud Systems.';

    const line1Full = line1Prefix + line1Name + line1Suffix;
    const totalChars = line1Full.length + 1 + line2Text.length; // +1 for line break

    let charIndex = 0;
    let isDeleting = false;

    function renderHeroTyped(count) {
      const l1Count = Math.min(count, line1Full.length);
      const p1 = line1Full.slice(0, Math.min(l1Count, line1Prefix.length));
      const p2 = l1Count > line1Prefix.length
        ? line1Full.slice(line1Prefix.length, Math.min(l1Count, line1Prefix.length + line1Name.length))
        : '';
      const p3 = l1Count > line1Prefix.length + line1Name.length
        ? line1Full.slice(line1Prefix.length + line1Name.length, l1Count)
        : '';

      let htmlOut = `${p1}<span class="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">${p2}</span>${p3}`;

      if (count > line1Full.length) {
        const l2Count = count - line1Full.length - 1;
        const l2Part = line2Text.slice(0, Math.max(0, l2Count));
        htmlOut += `<br />${l2Part}`;
      }
      heroTypingEl.innerHTML = htmlOut;
    }

    function tickHeroTyping() {
      if (!isDeleting) {
        charIndex++;
        renderHeroTyped(charIndex);
        if (charIndex >= totalChars) {
          isDeleting = true;
          setTimeout(tickHeroTyping, 1800); // Pause when full text is visible
          return;
        }
        setTimeout(tickHeroTyping, 65);
      } else {
        charIndex--;
        renderHeroTyped(charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          setTimeout(tickHeroTyping, 450); // Brief pause before re-typing
          return;
        }
        setTimeout(tickHeroTyping, 35);
      }
    }

    // Start the continuous loop
    charIndex = 0;
    renderHeroTyped(0);
    setTimeout(tickHeroTyping, 400);
  }

  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // 2. Live IST Clock
  const clockEl = document.getElementById('live-ist-clock');
  function updateClock() {
    if (!clockEl) return;
    const now = new Date();
    clockEl.textContent = now.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }) + ' IST';
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 3. Contact Info Persistence (LocalStorage + Live UI Sync)
  let savedEmail = localStorage.getItem('gk_email') || 'gauravk07411@gmail.com';
  let savedPhone = localStorage.getItem('gk_phone') || '+91 9568470794';

  function syncContactUI() {
    const emailEls = ['about-email-val', 'card-email-link'];
    emailEls.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = savedEmail;
        if (el.tagName === 'A') el.href = `mailto:${savedEmail}`;
      }
    });

    const cleanTel = savedPhone.replace(/[^+\d]/g, '');
    const phoneEls = ['about-phone-val', 'card-phone-link'];
    phoneEls.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = savedPhone;
        if (el.tagName === 'A') el.href = `tel:${cleanTel}`;
      }
    });

    const gmailWebBtn = document.getElementById('direct-gmail-web-btn');
    if (gmailWebBtn) {
      gmailWebBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(savedEmail)}&su=${encodeURIComponent('Project Inquiry for Gaurav Kumar (BCA & MCA)')}`;
    }

    const footerSummary = document.getElementById('footer-contact-summary');
    if (footerSummary) {
      footerSummary.innerHTML = `<a href="mailto:${savedEmail}" class="hover:underline">${savedEmail}</a> <span class="text-slate-600">•</span> <a href="tel:${cleanTel}" class="hover:underline text-emerald-400">${savedPhone}</a>`;
    }

    const editEmailInput = document.getElementById('edit-email-input');
    if (editEmailInput) editEmailInput.value = savedEmail;

    const editPhoneInput = document.getElementById('edit-phone-input');
    if (editPhoneInput) editPhoneInput.value = savedPhone;
  }
  syncContactUI();

  const toggleEditBtn = document.getElementById('toggle-edit-contact');
  const editorBox = document.getElementById('contact-editor-box');
  const saveContactBtn = document.getElementById('save-contact-info');

  if (toggleEditBtn && editorBox) {
    toggleEditBtn.addEventListener('click', () => {
      editorBox.classList.toggle('hidden');
    });
  }

  if (saveContactBtn) {
    saveContactBtn.addEventListener('click', () => {
      const newEmail = document.getElementById('edit-email-input').value.trim();
      const newPhoneEl = document.getElementById('edit-phone-input');
      const newPhone = newPhoneEl ? newPhoneEl.value.trim() : '';
      if (newEmail) {
        savedEmail = newEmail;
        localStorage.setItem('gk_email', savedEmail);
      }
      if (newPhone) {
        savedPhone = newPhone;
        localStorage.setItem('gk_phone', savedPhone);
      }
      syncContactUI();
      editorBox.classList.add('hidden');
      appendTerminalLog(`[CONFIG] Updated Contact -> ${savedEmail} | ${savedPhone}`, 'text-cyan-400');
    });
  }

  // 4. Live Telemetry & Animated Throughput Bars
  const barsContainer = document.getElementById('live-bars-container');
  const terminalLogs = document.getElementById('live-terminal-logs');
  const barValues = Array.from({ length: 24 }, () => Math.floor(35 + Math.random() * 55));

  function renderBars() {
    if (!barsContainer) return;
    barsContainer.innerHTML = barValues
      .map((val, idx) => {
        const isLatest = idx === barValues.length - 1;
        const colorClass = isLatest
          ? 'bg-gradient-to-t from-cyan-500 to-emerald-400'
          : 'bg-gradient-to-t from-blue-600/60 to-cyan-400/80';
        return `<div class="flex-1 rounded-t-md transition-all duration-500 ${colorClass}" style="height: ${val}%" title="${val} req/s"></div>`;
      })
      .join('');
  }
  renderBars();

  function appendTerminalLog(text, colorClass = 'text-slate-300') {
    if (!terminalLogs) return;
    const timeStr = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false });
    const row = document.createElement('div');
    row.className = colorClass;
    row.textContent = `[${timeStr}] ${text}`;
    terminalLogs.appendChild(row);
    if (terminalLogs.children.length > 35) {
      terminalLogs.removeChild(terminalLogs.firstChild);
    }
    terminalLogs.scrollTop = terminalLogs.scrollHeight;
  }

  let localSeconds = 12;
  let localVisitors = 1428;

  async function fetchLiveTelemetry() {
    localSeconds += 2;
    const hrs = String(Math.floor(localSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((localSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(localSeconds % 60).padStart(2, '0');

    try {
      const response = await fetch('/api/telemetry');
      if (response.ok) {
        const data = await response.json();
        document.getElementById('top-latency').textContent = `${data.latencyMs} ms`;
        document.getElementById('metric-latency').textContent = `${data.latencyMs} ms`;
        document.getElementById('top-visitors').textContent = data.visitorCount.toLocaleString('en-IN');
        document.getElementById('metric-visitors').textContent = data.visitorCount.toLocaleString('en-IN');
        document.getElementById('metric-cpu').textContent = `${data.cpuLoad}%`;
        document.getElementById('metric-memory').textContent = `RAM Usage: ${data.memoryMb} MB`;
        document.getElementById('metric-messages').textContent = data.messagesReceived;

        const uHrs = String(Math.floor(data.uptimeSeconds / 3600)).padStart(2, '0');
        const uMins = String(Math.floor((data.uptimeSeconds % 3600) / 60)).padStart(2, '0');
        const uSecs = String(data.uptimeSeconds % 60).padStart(2, '0');
        document.getElementById('card-uptime').textContent = `${uHrs}h ${uMins}m ${uSecs}s`;

        barValues.shift();
        barValues.push(Math.floor(30 + Math.random() * 68));
        renderBars();

        appendTerminalLog(`GET /api/telemetry 200 OK • ${data.latencyMs}ms • CPU ${data.cpuLoad}%`, 'text-emerald-400');
        return;
      }
    } catch (err) {
      // Fallback if opened as static file without Node server
    }

    localVisitors += Math.floor(Math.random() * 2);
    const simLatency = Math.floor(15 + Math.random() * 14);
    const simCpu = (19 + Math.random() * 12).toFixed(1);
    document.getElementById('top-latency').textContent = `${simLatency} ms`;
    document.getElementById('metric-latency').textContent = `${simLatency} ms`;
    document.getElementById('top-visitors').textContent = localVisitors.toLocaleString('en-IN');
    document.getElementById('metric-visitors').textContent = localVisitors.toLocaleString('en-IN');
    document.getElementById('metric-cpu').textContent = `${simCpu}%`;
    document.getElementById('card-uptime').textContent = `${hrs}h ${mins}m ${secs}s`;

    barValues.shift();
    barValues.push(Math.floor(30 + Math.random() * 68));
    renderBars();
    appendTerminalLog(`STREAM_TICK • latency=${simLatency}ms • active_nodes=4`, 'text-cyan-300');
  }

  fetchLiveTelemetry();
  setInterval(fetchLiveTelemetry, 2000);

  // 5. Project Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-cyan-500', 'text-slate-950', 'font-bold');
        b.classList.add('bg-slate-900', 'text-slate-300');
      });
      btn.classList.add('bg-cyan-500', 'text-slate-950', 'font-bold');
      btn.classList.remove('bg-slate-900', 'text-slate-300');

      const category = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cardCats = card.getAttribute('data-category') || '';
        if (category === 'all' || cardCats.includes(category)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 6. Direct-to-Gmail Contact Form Submission
  const contactForm = document.getElementById('gmail-contact-form');
  const statusBanner = document.getElementById('form-status-banner');
  const submitBtn = document.getElementById('submit-mail-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const phone = document.getElementById('sender-phone').value.trim();
      const subject = document.getElementById('sender-subject').value;
      const message = document.getElementById('sender-message').value.trim();

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Dispatching to Gmail...';
      appendTerminalLog(`POST /api/contact • Dispatching inquiry from ${name}...`, 'text-amber-300');

      const emailBody = `Hello Gaurav Kumar (BCA & MCA),%0D%0A%0D%0AYou have received a new message from your portfolio website:%0D%0A%0D%0AName: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}%0D%0APhone: ${encodeURIComponent(phone || 'N/A')}%0D%0ASubject: ${encodeURIComponent(subject)}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;
      const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(savedEmail)}&su=${encodeURIComponent('[GK Portfolio] ' + subject + ' - ' + name)}&body=${emailBody}`;

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            email,
            phone,
            subject,
            message,
            recipientEmail: savedEmail
          })
        });

        const data = await res.json();

        statusBanner.classList.remove('hidden', 'bg-red-500/15', 'text-red-300', 'border-red-500/40');
        statusBanner.classList.add('bg-emerald-500/15', 'text-emerald-300', 'border', 'border-emerald-500/40');

        if (data.mode === 'SMTP_DIRECT') {
          statusBanner.innerHTML = `<i class="fa-solid fa-circle-check mr-2"></i> <strong>Delivered!</strong> ${data.message}`;
          appendTerminalLog(`[SMTP_OK] Email sent directly to ${savedEmail}`, 'text-emerald-400');
          contactForm.reset();
        } else {
          statusBanner.innerHTML = `
            <div class="space-y-2">
              <div><i class="fa-solid fa-paper-plane mr-2"></i> <strong>Ready to Send!</strong> Opening Gmail to deliver your message to <strong>${savedEmail}</strong>.</div>
              <a href="${gmailComposeUrl}" target="_blank" rel="noopener noreferrer" class="inline-block px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs">
                Click here if Gmail tab didn't open automatically →
              </a>
            </div>
          `;
          appendTerminalLog(`[GMAIL_RELAY] Opening Gmail compose for ${savedEmail}`, 'text-cyan-400');
          window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
          contactForm.reset();
        }
      } catch (err) {
        statusBanner.classList.remove('hidden');
        statusBanner.classList.add('bg-cyan-500/15', 'text-cyan-200', 'border', 'border-cyan-500/40');
        statusBanner.innerHTML = `
          <div class="space-y-2">
            <div><i class="fa-solid fa-envelope mr-2"></i> Opening Gmail directly to send your message to <strong>${savedEmail}</strong>...</div>
            <a href="${gmailComposeUrl}" target="_blank" rel="noopener noreferrer" class="inline-block px-4 py-2 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs">
              Open Gmail Compose →
            </a>
          </div>
        `;
        window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message to Gaurav’s Gmail Now';
      }
    });
  }
});
