/* AI-DPI Middleware Docs – shared content helpers: icons + diagrams.
   Loaded BEFORE the content-*.js files so they can interpolate ICO() and DIAGRAM_*. */

(function () {
  var P = {
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h8"/>',
    extract: '<path d="M4 4h16v6H4z"/><path d="M4 14h10v6H4z"/><path d="M18 14v6"/><path d="M21 17l-3 3-3-3"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 19v3"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 8h.01"/><path d="M7 17h.01"/>',
    key: '<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9"/><path d="M17 5l3 3"/><path d="M14 8l3 3"/>',
    bolt: '<path d="M13 2L3 14h7l-1 8 10-12h-7z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>',
    translate: '<path d="M4 5h8"/><path d="M8 3v2c0 4-2 7-5 9"/><path d="M5 9c0 3 3 5 6 6"/><path d="M13 21l4-9 4 9"/><path d="M14.5 17h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    layers: '<path d="M12 2l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h6a4 4 0 0 0 4-4V8"/><path d="M6 16V9a4 4 0 0 1 4-4h5"/>',
    flow: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h4a2 2 0 0 1 2 2v9"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3"/><path d="M13 15h4"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 6a3 3 0 0 1 0 6"/><path d="M18 14a6 6 0 0 1 3 5"/>',
    cloud: '<path d="M6 18a4 4 0 0 1 0-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 18 18z"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    gauge: '<path d="M12 13l4-4"/><path d="M3 18a9 9 0 1 1 18 0"/><circle cx="12" cy="13" r="1.5"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M2 13h2"/><path d="M20 13h2"/>',
    sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M19 6a8 8 0 0 1 0 12"/>',
    sliders: '<path d="M4 6h10"/><path d="M18 6h2"/><circle cx="16" cy="6" r="2"/><path d="M4 12h2"/><path d="M10 12h10"/><circle cx="8" cy="12" r="2"/><path d="M4 18h12"/><path d="M20 18h0"/><circle cx="18" cy="18" r="2"/>',
    handshake: '<path d="M11 17l2 2 3-3"/><path d="M3 12l4-4 5 5"/><path d="M21 12l-4-4-3 3"/><path d="M7 8l-4 4 3 3 4-4"/>'
  };

  window.ICO = function (name) {
    var d = P[name] || P.book;
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" stroke-linejoin="round" width="20" height="20" aria-hidden="true">' + d + '</svg>';
  };

  /* ---------- Diagram building blocks (theme-adaptive via CSS vars) ---------- */

  function box(label, sub, opts) {
    opts = opts || {};
    var bg = opts.bg || 'var(--fd-card)';
    var bd = opts.accent ? 'var(--fd-foreground)' : 'var(--fd-border)';
    var w = opts.w ? 'flex:' + opts.w + ';' : 'flex:1;';
    return '<div style="' + w + 'min-width:0;background:' + bg + ';border:1px solid ' + bd +
      ';border-radius:10px;padding:12px 14px;text-align:center;">' +
      '<div style="font-weight:600;font-size:13.5px;color:var(--fd-foreground);line-height:1.3;">' + label + '</div>' +
      (sub ? '<div style="font-size:12px;color:var(--fd-muted-foreground);margin-top:3px;line-height:1.35;">' + sub + '</div>' : '') +
      '</div>';
  }

  function arrowDown() {
    return '<div style="display:flex;justify-content:center;color:var(--fd-muted-foreground);font-size:14px;line-height:1;padding:2px 0;">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M6 13l6 6 6-6"/></svg></div>';
  }

  function lane(title, inner) {
    return '<div style="border:1px dashed var(--fd-border);border-radius:12px;padding:14px;background:color-mix(in srgb, var(--fd-muted) 45%, transparent);">' +
      '<div style="font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--fd-muted-foreground);margin-bottom:10px;">' + title + '</div>' +
      inner + '</div>';
  }

  function row(boxes) {
    return '<div style="display:flex;gap:10px;flex-wrap:wrap;">' + boxes.join('') + '</div>';
  }

  window.DIAGRAM_ARCH =
    '<div class="diagram"><div style="display:flex;flex-direction:column;gap:8px;">' +
      lane('Clients', row([
        box('Citizen apps', 'Web, mobile, USSD/IVR'),
        box('Ministry services', 'Back-office systems'),
        box('Partner integrations', 'Webhooks &amp; batch')
      ])) +
      arrowDown() +
      lane('Gateway &amp; Middleware', row([
        box('Auth &amp; RBAC', 'JWT / OIDC'),
        box('Rate limit', 'Per-role'),
        box('Cache', 'Redis'),
        box('Audit &amp; metrics', 'Trace IDs')
      ])) +
      arrowDown() +
      lane('Service Layer', row([
        box('Chat / RAG'), box('Extraction'), box('Translate'),
        box('STT / TTS'), box('Documents'), box('Agent')
      ])) +
      arrowDown() +
      lane('Provider Layer', row([
        box('Cloud LLMs', 'Anthropic, OpenAI, Groq, Gemini'),
        box('Sovereign', 'Ollama, local embeddings'),
        box('Speech', 'Deepgram, Spitch, Intron, ElevenLabs'),
        box('Vector DB', 'Weaviate, Qdrant, Pinecone')
      ])) +
    '</div></div>';

  window.DIAGRAM_LIFECYCLE =
    '<div class="diagram"><div style="display:flex;flex-direction:column;gap:6px;">' +
      box('Incoming request', 'POST /api/v1/ai with Bearer token', { accent: true }) + arrowDown() +
      box('Authentication middleware', 'Verify JWT signature / OIDC JWKS, resolve identity') + arrowDown() +
      box('RBAC check', 'Confirm the caller holds the role the endpoint requires') + arrowDown() +
      box('Rate limit', 'Increment per-role counter in Redis; reject on overflow') + arrowDown() +
      box('Cache lookup', 'Return cached response on hit (optional)') + arrowDown() +
      box('Service execution', 'RAG retrieval &rarr; provider call &rarr; post-processing') + arrowDown() +
      box('Audit log', 'Record request, response, provider, tokens, trace ID') + arrowDown() +
      box('Response to client', 'JSON or SSE stream', { accent: true }) +
    '</div></div>';

  window.DIAGRAM_RAG =
    '<div class="diagram"><div style="display:flex;flex-direction:column;gap:6px;">' +
      box('Upload', 'PDF, DOCX, PPTX, XLSX, image, raw text', { accent: true }) + arrowDown() +
      box('Extract / OCR', 'Native text, Tesseract, or LLM-vision fallback') + arrowDown() +
      box('Chunk', 'Sentence-aware splitting with configurable overlap') + arrowDown() +
      box('Embed', 'sentence-transformers (local) or OpenAI') + arrowDown() +
      box('Store', 'Vectors written to Weaviate / Qdrant / Pinecone') +
      '<div style="height:14px;"></div>' +
      box('Query time', 'Chat embeds the question, retrieves top-k chunks, prepends them as context', { accent: true }) +
    '</div></div>';

  window.DIAGRAM_DEPLOY =
    '<div class="diagram"><div style="display:flex;gap:14px;flex-wrap:wrap;">' +
      '<div style="flex:1;min-width:240px;">' +
        lane('Cloud mode', '<div style="display:flex;flex-direction:column;gap:6px;">' +
          box('API + Redis', 'docker compose up -d') + arrowDown() +
          box('Cloud providers', 'Anthropic / OpenAI / Groq / Gemini') +
        '</div>') +
      '</div>' +
      '<div style="flex:1;min-width:240px;">' +
        lane('Sovereign mode', '<div style="display:flex;flex-direction:column;gap:6px;">' +
          box('API + Redis + Weaviate + Ollama', 'docker compose --profile sovereign up -d') + arrowDown() +
          box('All local', 'No data leaves the host') +
        '</div>') +
      '</div>' +
    '</div></div>';
})();
