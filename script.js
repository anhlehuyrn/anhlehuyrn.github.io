/**
 * Huyen Anh LE | Academic Portfolio Interactions
 * Zero dependency vanilla JS for graceful image fallbacks,
 * mobile navigation drawer, active section scroll spy,
 * and interactive project / reflection / certificate modals.
 */

(function () {
  'use strict';

  /* 1. Graceful Image Fallbacks */
  const fallbackImages = document.querySelectorAll('[data-fallback-img]');

  fallbackImages.forEach((img) => {
    const container = img.closest('[data-fallback-container]');
    if (!container) return;

    const markFallback = () => {
      container.classList.remove('is-loaded');
      container.classList.add('is-fallback');
    };

    const markLoaded = () => {
      container.classList.remove('is-fallback');
      container.classList.add('is-loaded');
    };

    img.addEventListener('error', markFallback);
    img.addEventListener('load', () => {
      if (img.naturalWidth === 0) {
        markFallback();
      } else {
        markLoaded();
      }
    });

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        markFallback();
      }
    }
  });

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    });
  }

  /* 3. Active Navigation Scroll Spy */
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('is-active', matches);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-28% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* 4. Interactive Project, Reflection & Certificate Modals */
  const modalData = {
    'project-dongho': {
      kicker: 'Flagship Research · Bachelor Thesis',
      title: 'DongHo.AI: Tactile Audio Semantic Interface for Inclusive Heritage',
      pills: ['$150 Edge BOM', '0.805 mAP@50 (Held Out)', '0.933 Precision', '0.55 ms Audio Trigger'],
      overview:
        'DongHo.AI is a real time, single machine multimodal assistant built for Vietnamese Dong Ho woodblock folk paintings ("The Mice\'s Wedding"). Instead of static museum labels or costly refreshable Braille displays, it lets visitors physically point at characters on a painting and receive audience adapted spoken narration.',
      sections: [
        {
          heading: 'System Architecture',
          items: [
            '<strong>Character Localization:</strong> Custom 7 class YOLOv8n detector running on commodity 640x480 webcam frames.',
            '<strong>Bare Hand Touch Interaction:</strong> MediaPipe Hand Landmarker (index fingertip landmark #8) combined with exponential moving average (EMA) smoothing and a 0.8 s dwell time gate to eliminate phantom touches.',
            '<strong>Stratified Cultural Ontology:</strong> Structured JSON knowledge base covering 7 characters across 4 audience registers (Child, Elderly, Blind, Adult) and 3 languages (Vietnamese, English, Chinese), totaling 84 narration variants.',
            '<strong>Hybrid Audio &amp; Q&amp;A Layer:</strong> Pre rendered offline Microsoft Edge TTS cache (84 MP3 files) for instant touch playback, paired with a context carrying Google Gemini voice assistant for follow up questions.'
          ]
        },
        {
          heading: 'Rigorous Leak Free Evaluation (v2)',
          items: [
            'Evaluated on a leak free held out test split (14 train, 4 validation, 4 unseen test prints; 236 annotated instances), achieving <strong>0.805 mAP@50</strong>, <strong>0.933 Precision</strong>, and <strong>0.691 Recall</strong>.',
            'Measured offline audio cache trigger latency at <strong>0.55 ms mean (1.15 ms p95)</strong> on the real audio mixer, ensuring immediate feedback for visually impaired users.'
          ]
        }
      ],
      links: [
        { label: 'View Repository on GitHub', url: 'https://github.com/anhlehuyrn/DongHoAI', primary: true }
      ]
    },

    'project-ola': {
      kicker: 'TEEP Research Internship · Taiwan (2026)',
      title: 'OLA: Quadrilingual Embodied AR & RAG Cultural Learning System',
      pills: ['Unity 6 & ARCore', '4 Languages (EN / ZH / ML / VI)', 'Node.js AI Proxy', 'Streamlit & Plotly'],
      overview:
        'OLA is an Augmented Reality educational platform designed to introduce the cultural heritage of Vietnam, Taiwan, and Kerala (India). Pointing a mobile camera at a physical cultural card spawns a 3D avatar and floating interactive artifacts, allowing learners to ask spoken questions and receive grounded answers in their own language.',
      sections: [
        {
          heading: 'Technical Architecture',
          items: [
            '<strong>AR Tracking &amp; 3D Avatar:</strong> Built with Unity 6 (AR Foundation / ARCore) and Fungus dialogue flows, featuring localized voice over, floating 3D cultural items, and real time lip sync.',
            '<strong>Vision Aware Voice Q&amp;A:</strong> A lightweight, zero dependency Node.js proxy connects the device to OpenAI transcription, chat, and TTS models while injecting scanned artwork context and per artwork RAG lesson data.',
            '<strong>Quadrilingual Localization:</strong> Unified JSON and CSV localization pipelines switch UI strings, custom Traditional Chinese / Malayalam font fallbacks, and audio clips across 4 languages, cutting multilingual deployment time by 40%.',
            '<strong>Exhibition Telemetry Dashboard:</strong> Companion Python Streamlit and Plotly web dashboard for gallery browsing, AR scan analytics, and cross cultural engagement tracking.'
          ]
        },
        {
          heading: 'Academic Output',
          items: [
            'Presented as an Oral Presentation (Paper ID: 50) at the <strong>2026 International Conference on Taiwan Digital Media Design ("Innovation AI")</strong>.'
          ]
        }
      ],
      links: [
        { label: 'View Repository on GitHub', url: 'https://github.com/anhlehuyrn/OLA-trilingual-project', primary: true }
      ]
    },

    'project-bilibili': {
      kicker: 'Big Data Ecosystem & Responsible AI · SUSTech',
      title: 'Privacy Preserving Real Time Community Health & Sentiment Monitor',
      pills: ['ONNX INT8 (98.3 MB)', '89.4% Acc / 89.1% Macro F1', '61 msgs/sec on CPU', 'Kafka & PyFlink'],
      overview:
        'A real time streaming analytics and Green AI platform for monitoring online community health, sentiment shifts, and sudden toxicity spikes in Bilibili live chatrooms (danmaku). Designed to operate efficiently on standard CPUs while upholding GDPR aligned privacy principles.',
      sections: [
        {
          heading: 'Green AI & Privacy by Design',
          items: [
            '<strong>Quantized CPU Inference:</strong> Converted Erlangshen RoBERTa 110M from FP32 (390.4 MB) to dynamic ONNX INT8 (<strong>98.3 MB</strong>, <strong>3.97x compression</strong>), running at <strong>~61 messages/sec</strong> on CPU with 100% label fidelity vs. FP32.',
            '<strong>Danmaku Calibration:</strong> Combines asymmetric confidence thresholds with Bilibili emoji and livestream slang features, raising Macro F1 to <strong>89.1%</strong> (+36.3 points over the SnowNLP baseline on a 180 message benchmark).',
            '<strong>GDPR Pseudonymization:</strong> Applies one way deployment salted HMAC SHA256 hashing to user IDs at ingestion and scrubs phone numbers, emails, and handles before storage.',
            '<strong>Distributed Streaming &amp; HIL Alerts:</strong> Uses Apache Kafka, PyFlink 1.16 tumbling windows, SQLite WAL persistence, and a bounded 5 minute EWMA / Z score monitor that surfaces advisory alerts for human moderators without automated bans.'
          ]
        }
      ],
      links: [
        { label: 'View Repository on GitHub', url: 'https://github.com/anhlehuyrn/mis300-final-bilibili', primary: true }
      ]
    },

    'cert-teep': {
      kicker: 'Research Internship · Jun to Sep 2026',
      title: 'Taiwan Experience Education Program (TEEP)',
      pills: ['Taiwan', 'Embodied AR & AI', 'Cross Cultural Systems'],
      overview:
        'During my summer research internship in Taiwan, I led the architecture and integration of the OLA quadrilingual AR cultural learning system. Working closely with an international team from Taiwan, India, and Vietnam taught me how to engineer modular localization and RAG pipelines that respect cultural nuance rather than treating translation as an afterthought.',
      sections: [
        {
          heading: 'Key Takeaways',
          items: [
            'Designing secure, low latency client to proxy architectures for mobile AR AI applications.',
            'Coordinating multilingual content, custom script typography (Traditional Chinese and Malayalam), and voice pipelines for real exhibition users.'
          ]
        }
      ],
      cert: {
        type: 'image',
        src: 'assets/certificates/teep-2026.png',
        alt: 'TEEP Research Internship Official Certificate'
      }
    },

    'cert-apec': {
      kicker: 'International Recognition · Oct 2026',
      title: 'APEC Youth 100 WiseDemo Campaign 2026 Delegate',
      pills: ['Fully Funded Delegate', '200+ Submissions', 'APEC Shenzhen Dialogue'],
      overview:
        'Being selected from over 200 Asia Pacific submissions to present DongHo.AI at the APEC Shenzhen Dialogue ("Advancing with AI") reinforced my belief that impactful AI does not require massive compute budgets. Demonstrating a $150 accessible heritage prototype to policymakers and fellow youth innovators showed how inclusive engineering can turn abstract sustainability goals into tangible tools.',
      sections: [
        {
          heading: 'Key Takeaways',
          items: [
            'Communicating technical AI architecture clearly to diverse policy, industry, and civil society audiences.',
            'Exchanging perspectives on equitable digital preservation and low cost edge AI across Asia Pacific economies.'
          ]
        }
      ],
      cert: {
        type: 'image',
        src: 'assets/certificates/apec-wisedemo-2026.png',
        alt: 'APEC Youth 100 WiseDemo Campaign 2026 Certificate'
      }
    },

    'cert-columbia': {
      kicker: 'Summer Program Reflection · Sep to Oct 2026',
      title: 'Introduction to Columbia School Linguistics',
      pills: ['Columbia School Linguistic Society', '15 Hours', 'Functional Linguistics'],
      overview:
        'This intensive seminar introduced me to sign based functional linguistics, which views language not as an autonomous set of formal rules, but as a communicative tool shaped by human cognition, inference, and economy of effort. It directly informed how I structure layered semantic audio prompts in DongHo.AI for different listener needs.',
      sections: [
        {
          heading: 'Key Takeaways',
          items: [
            'Analyzing how speakers select linguistic signals to guide listener inference under cognitive constraints.',
            'Bridging functional linguistic theory with practical audience adaptation in multimodal AI narration.'
          ]
        }
      ],
      cert: {
        type: 'pdf',
        src: 'assets/certificates/columbia-school-2026.pdf',
        label: 'Columbia School Linguistics Certificate (PDF)'
      }
    },

    'cert-costarica': {
      kicker: 'Summer Program Reflection · Aug 2026',
      title: 'Language Policy & Planning Summer School & Nitobe Symposium',
      pills: ['Universidad de Costa Rica (INIL)', 'Sociolinguistics', 'Multilingual Policy'],
      overview:
        'Attending the Language Policy & Planning Summer School and Nitobe Symposium deepened my understanding of linguistic justice, endangered language revitalization, and institutional multilingualism. It helped me see technical accessibility projects like DongHo.AI and OLA within a broader policy framework of cultural equity.',
      sections: [
        {
          heading: 'Key Takeaways',
          items: [
            'Evaluating how digital platforms can either marginalize or empower minority and regional languages.',
            'Applying sociolinguistic frameworks to design fairer multilingual datasets and user interfaces.'
          ]
        }
      ],
      cert: {
        type: 'pdf',
        src: 'assets/certificates/costa-rica-lpp-2026.pdf',
        label: 'Universidad de Costa Rica Certificate (PDF)'
      }
    },

    'cert-sustainmv': {
      kicker: 'Summer Program Reflection · Aug 2026',
      title: 'SustainMV 2026: Digital Innovations & Social Sustainability',
      pills: ['Joint Program by German Universities', 'Digital Innovation', 'Social Sustainability'],
      overview:
        'SustainMV brought together interdisciplinary participants to examine how digital technologies can advance measurable social and environmental sustainability. Discussions on lifecycle impact, frugal innovation, and stakeholder centered design directly shaped my focus on Green AI quantization and low cost edge hardware.',
      sections: [
        {
          heading: 'Key Takeaways',
          items: [
            'Assessing digital solutions through both technical efficiency and long term community sustainability.',
            'Designing frugal, maintainable systems that remain viable outside high resource urban centers.'
          ]
        }
      ],
      cert: {
        type: 'pdf',
        src: 'assets/certificates/sustainmv-2026.pdf',
        label: 'SustainMV 2026 Certificate (PDF)'
      }
    },

    'cert-sjtu': {
      kicker: 'Summer Program Reflection · Jul 2025',
      title: '2025 SJTU SDG July Camp: Internet Law & Ethics',
      pills: ['Shanghai Jiao Tong University', 'AI Ethics', 'GDPR & Privacy Law'],
      overview:
        'This program systematized comparative governance frameworks across the EU (GDPR), the United States, and China regarding data privacy, algorithmic accountability, and platform regulation. Those legal principles directly guided the privacy by design architecture (HMAC SHA256 pseudonymization and PII scrubbing) in my Bilibili streaming monitor.',
      sections: [
        {
          heading: 'Key Takeaways',
          items: [
            'Translating regulatory concepts such as data minimization and purpose limitation into concrete engineering safeguards.',
            'Understanding why human in the loop oversight is essential for automated content moderation.'
          ]
        }
      ],
      cert: {
        type: 'image',
        src: 'assets/certificates/sjtu-sdg-2025.png',
        alt: 'SJTU SDG July Camp 2025 Certificate'
      }
    },

    'cert-tsinghua': {
      kicker: 'Summer Program Reflection · Jul 2024',
      title: '2024 Global Summer School, Tsinghua SIGS',
      pills: ['Tsinghua Shenzhen International Graduate School', 'Data Pipelines', 'Experimental Systems'],
      overview:
        'My first intensive international graduate level summer school at Tsinghua SIGS focused on processing large scale experimental datasets and monitoring scalable data pipelines. It laid the practical systems foundation that I later carried into my Big Data coursework and real time streaming projects.',
      sections: [
        {
          heading: 'Key Takeaways',
          items: [
            'Building reproducible data processing workflows and monitoring pipeline health under realistic loads.',
            'Collaborating across engineering and management perspectives in an international research environment.'
          ]
        }
      ],
      cert: {
        type: 'image',
        src: 'assets/certificates/tsinghua-sigs-2024.jpg',
        alt: 'Tsinghua SIGS Global Summer School 2024 Certificate'
      }
    }
  };

  const modalBackdrop = document.getElementById('detailModal');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  let lastTrigger = null;

  function renderModalContent(entry) {
    let html = '';

    if (entry.pills && entry.pills.length) {
      html += '<div class="modal-meta-row">';
      entry.pills.forEach((pill) => {
        html += `<span class="modal-pill">${pill}</span>`;
      });
      html += '</div>';
    }

    if (entry.overview) {
      html += `<div class="modal-section"><h4>Overview &amp; Reflection</h4><p>${entry.overview}</p></div>`;
    }

    if (entry.sections && entry.sections.length) {
      entry.sections.forEach((sec) => {
        html += `<div class="modal-section"><h4>${sec.heading}</h4><ul class="modal-list">`;
        sec.items.forEach((item) => {
          html += `<li>${item}</li>`;
        });
        html += '</ul></div>';
      });
    }

    if (entry.cert) {
      html += '<div class="modal-section"><h4>Official Certificate</h4>';
      if (entry.cert.type === 'image') {
        html += `<div class="modal-cert-frame"><img src="${entry.cert.src}" alt="${entry.cert.alt}" class="modal-cert-img" loading="lazy" /></div>`;
      } else if (entry.cert.type === 'pdf') {
        html += `<div class="modal-cert-frame"><iframe src="${entry.cert.src}#view=FitH" title="${entry.cert.label}" class="modal-pdf-frame"></iframe></div>`;
      }
      html += '</div>';
    }

    const actions = [];
    if (entry.links) {
      entry.links.forEach((lnk) => {
        const cls = lnk.primary ? 'btn btn-primary' : 'btn btn-secondary';
        actions.push(`<a href="${lnk.url}" class="${cls}" target="_blank" rel="noopener noreferrer">${lnk.label} &nearr;</a>`);
      });
    }
    if (entry.cert) {
      const openLabel = entry.cert.type === 'pdf' ? 'Open Full Certificate (PDF)' : 'Open Full Image';
      actions.push(`<a href="${entry.cert.src}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">${openLabel} &nearr;</a>`);
    }

    if (actions.length) {
      html += `<div class="modal-actions">${actions.join('')}</div>`;
    }

    return html;
  }

  function openModal(key, triggerEl) {
    const entry = modalData[key];
    if (!entry || !modalBackdrop) return;

    lastTrigger = triggerEl || document.activeElement;
    modalKicker.textContent = entry.kicker || '';
    modalTitle.textContent = entry.title || '';
    modalBody.innerHTML = renderModalContent(entry);
    modalBody.scrollTop = 0;

    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-modal]').forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      openModal(el.getAttribute('data-modal'), el);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });
})();
