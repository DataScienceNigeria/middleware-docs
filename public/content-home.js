/* AI-DPI Middleware Docs – landing / home page (full-width, inline styled) */
window.DOCS = window.DOCS || { pages: {} };

(function () {
  function feat(ico, title, desc) {
    return '<div style="border:1px solid var(--fd-border);border-radius:12px;padding:18px;background:var(--fd-card);">' +
      '<div style="display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border:1px solid var(--fd-border);border-radius:10px;color:var(--fd-foreground);background:var(--fd-background);margin-bottom:12px;">' + ICO(ico) + '</div>' +
      '<div style="font-weight:600;font-size:15px;margin-bottom:4px;">' + title + '</div>' +
      '<div style="font-size:13.5px;color:var(--fd-muted-foreground);line-height:1.55;">' + desc + '</div>' +
      '</div>';
  }
  function quick(href, ico, title, desc) {
    return '<a href="' + href + '" style="display:flex;gap:13px;align-items:flex-start;border:1px solid var(--fd-border);border-radius:12px;padding:16px 18px;background:var(--fd-card);transition:border-color .15s,background .15s;" onmouseover="this.style.borderColor=\'var(--fd-foreground)\';this.style.background=\'var(--fd-accent)\'" onmouseout="this.style.borderColor=\'var(--fd-border)\';this.style.background=\'var(--fd-card)\'">' +
      '<div style="color:var(--fd-muted-foreground);flex-shrink:0;margin-top:1px;">' + ICO(ico) + '</div>' +
      '<div><div style="font-weight:600;font-size:14.5px;margin-bottom:2px;">' + title + ' <span style="color:var(--fd-muted-foreground)">→</span></div>' +
      '<div style="font-size:13px;color:var(--fd-muted-foreground);line-height:1.5;">' + desc + '</div></div></a>';
  }

  window.DOCS.home =
  '<div style="max-width:1080px;margin:0 auto;padding:0 24px;">' +

    /* Hero */
    '<section style="padding:84px 0 56px;text-align:center;border-bottom:1px solid var(--fd-border);">' +
      '<div style="display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:500;color:var(--fd-muted-foreground);border:1px solid var(--fd-border);border-radius:30px;padding:5px 14px;margin-bottom:26px;background:var(--fd-card);">' +
        '<span style="width:7px;height:7px;border-radius:50%;background:var(--fd-success);display:inline-block;"></span>' +
        'Open source · MIT · Maintained by Data Science Nigeria</div>' +
      '<h1 style="font-size:clamp(34px,6vw,56px);font-weight:750;letter-spacing:-.03em;line-height:1.05;margin:0 auto 20px;max-width:840px;">' +
        'AI middleware for Digital Public Infrastructure</h1>' +
      '<p style="font-size:clamp(16px,2.4vw,20px);color:var(--fd-muted-foreground);line-height:1.55;max-width:680px;margin:0 auto 32px;">' +
        'One secure FastAPI gateway for LLM chat, RAG, speech, translation and structured extraction – model-agnostic, sovereign-ready, and built for the public sector.</p>' +
      '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
        '<a href="#/quickstart" style="display:inline-flex;align-items:center;gap:8px;background:var(--fd-primary);color:var(--fd-primary-foreground);font-weight:600;font-size:14.5px;padding:11px 22px;border-radius:9px;">Get started ' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
        '<a href="#/api-overview" style="display:inline-flex;align-items:center;gap:8px;border:1px solid var(--fd-border);color:var(--fd-foreground);font-weight:600;font-size:14.5px;padding:11px 22px;border-radius:9px;background:var(--fd-card);">API Reference</a>' +
      '</div>' +
      '<div style="margin-top:34px;display:inline-flex;align-items:stretch;border:1px solid var(--code-border);border-radius:11px;overflow:hidden;background:var(--code-bg);font-family:\'JetBrains Mono\',monospace;font-size:13px;">' +
        '<span style="padding:12px 16px;color:var(--fd-muted-foreground);">$</span>' +
        '<span style="padding:12px 18px 12px 0;color:var(--fd-foreground);">docker compose --profile sovereign up -d</span>' +
      '</div>' +
    '</section>' +

    /* Stat strip */
    '<section style="display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-bottom:1px solid var(--fd-border);">' +
      [['9','LLM &amp; speech providers'],['100+','Languages supported'],['12+','Document formats'],['0','API keys for sovereign mode']]
        .map(function(s,i){return '<div style="padding:28px 18px;text-align:center;'+(i<3?'border-right:1px solid var(--fd-border);':'')+'">' +
          '<div style="font-size:30px;font-weight:750;letter-spacing:-.02em;">'+s[0]+'</div>' +
          '<div style="font-size:13px;color:var(--fd-muted-foreground);margin-top:4px;">'+s[1]+'</div></div>';}).join('') +
    '</section>' +

    /* Features */
    '<section style="padding:56px 0 16px;">' +
      '<h2 style="font-size:26px;font-weight:700;letter-spacing:-.02em;text-align:center;margin:0 0 8px;">Everything a DPI needs from AI</h2>' +
      '<p style="text-align:center;color:var(--fd-muted-foreground);font-size:15.5px;margin:0 auto 32px;max-width:560px;">A single contract in front of every model and modality, with the security and audit controls public services require.</p>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">' +
        feat('chat','LLM Chat &amp; Streaming','Multi-turn chat with RAG context across Anthropic, OpenAI, Groq, Gemini and sovereign Ollama.') +
        feat('doc','RAG &amp; Documents','Ingest PDF, Office and image files with OCR; retrieve relevant context automatically.') +
        feat('extract','Structured Extraction','JSON-Schema-constrained field extraction with native structured output and validation.') +
        feat('translate','Translation','LLM-backed translation across 100+ languages, including African low-resource languages.') +
        feat('mic','Speech','Speech-to-text and text-to-speech via Whisper, Deepgram, Spitch, Intron and ElevenLabs.') +
        feat('server','Sovereign Mode','Run fully offline with Ollama, local embeddings and on-disk vectors. No data leaves the host.') +
        feat('shield','Secure by Default','Local JWT and OIDC auth, RBAC, per-role rate limiting and audit logging on every request.') +
        feat('bot','Agents &amp; Workflows','Tool-using agent runtime and multi-step workflow orchestration for automation.') +
        feat('gauge','Observability','Structured JSON audit logs with trace IDs and Prometheus-ready metrics.') +
      '</div>' +
    '</section>' +

    /* Quick links */
    '<section style="padding:48px 0 80px;">' +
      '<h2 style="font-size:20px;font-weight:700;margin:0 0 18px;">Jump in</h2>' +
      '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:13px;">' +
        quick('#/introduction','book','Introduction','What the middleware is and the problems it solves.') +
        quick('#/architecture','layers','Architecture','How requests flow through auth, services and providers.') +
        quick('#/rag','doc','RAG &amp; Document Ingestion','Upload documents and ground chat in your own content.') +
        quick('#/deploy-sovereign','server','Sovereign Deployment','Run the entire stack with zero external API calls.') +
        quick('#/api-overview','terminal','API Reference','Every endpoint with copy-paste cURL, Python and JS.') +
        quick('#/example-social-protection','users','DPI Examples','End-to-end reference integrations for public services.') +
      '</div>' +
    '</section>' +

    /* Footer */
    '<footer style="border-top:1px solid var(--fd-border);padding:28px 0 60px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;color:var(--fd-muted-foreground);font-size:13px;">' +
      '<span>Developed and maintained by Data Science Nigeria · MIT License</span>' +
      '<a href="https://github.com/Data-Science-Nigeria/ai-dpi-middleware" target="_blank" rel="noreferrer" style="text-decoration:underline;">github.com/Data-Science-Nigeria/ai-dpi-middleware</a>' +
    '</footer>' +
  '</div>';
})();
