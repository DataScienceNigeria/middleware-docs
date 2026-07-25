/* AI-DPI Middleware Docs – Deployment, DPI Examples, Resources */
window.DOCS = window.DOCS || { pages: {} };
function _pg(id,title,section,desc,body){window.DOCS.pages[id]={title:title,section:section,description:desc,body:body};}

/* ---------- Deployment ---------- */

_pg("deploy-docker","Docker Compose","Deployment","Run the API and dependencies with the bundled Compose file.",`
<p class="lead">The bundled <code>docker-compose.yml</code> defines the API and Redis by default, and adds Weaviate and Ollama under the <code>sovereign</code> profile. This is the recommended path from evaluation to production.</p>
${DIAGRAM_DEPLOY}
<h2>Cloud mode</h2>
<div class="code-group"><pre data-lang="bash"><code class="language-bash"># Starts API + Redis
docker compose up -d
docker compose logs -f api</code></pre></div>
<h2>Sovereign mode</h2>
<div class="code-group"><pre data-lang="bash"><code class="language-bash"># Adds Weaviate + Ollama
docker compose --profile sovereign up -d</code></pre></div>
<h2>Services</h2>
<table><thead><tr><th>Service</th><th>Profile</th><th>Role</th></tr></thead><tbody>
<tr><td>api</td><td>default</td><td>The FastAPI gateway</td></tr>
<tr><td>redis</td><td>default</td><td>Sessions, cache, rate limits</td></tr>
<tr><td>weaviate</td><td>sovereign</td><td>Local vector database</td></tr>
<tr><td>ollama</td><td>sovereign</td><td>Local LLM inference</td></tr>
</tbody></table>
<div class="callout callout-warn"><div class="callout-title">Edit config first</div><p>Replace placeholders in <code>app/default_config.yaml</code> before starting. See <a href="#/configuration">Configuration</a>.</p></div>
`);

_pg("deploy-sovereign","Sovereign Deployment","Deployment","Run the full stack offline – no keys, no data egress.",`
<p class="lead">Sovereign mode runs every capability locally: Ollama for inference, sentence-transformers for embeddings, Weaviate for vectors, and Tesseract for OCR. All four ship in the Compose file.</p>
<h2>1. Configure</h2>
<div class="code-group"><pre data-lang="yaml"><code class="language-yaml">llm:
  providers:
    ollama:
      base_url: "http://ollama:11434"
      default_model: "qwen2.5:0.5b"
  embedding_model:
    provider: "local"
    model: "all-MiniLM-L6-v2"
  vector_database:
    provider: "weaviate"
    type: "http"
    http_host: "weaviate"</code></pre></div>
<h2>2. Start &amp; pull a model</h2>
<div class="code-group"><pre data-lang="bash"><code class="language-bash">docker compose --profile sovereign up -d

# Pull a model (first time only – ~400 MB)
docker compose exec ollama ollama pull qwen2.5:0.5b</code></pre></div>
<h2>3. Chat fully offline</h2>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/ai \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"messages":[{"role":"user","content":"Hello"}],"provider":"ollama","model":"qwen2.5:0.5b"}'</code></pre></div>
<h2>Recommended models</h2>
<table><thead><tr><th>Use case</th><th>Model</th><th>Size</th></tr></thead><tbody>
<tr><td>Local dev / testing</td><td><code>qwen2.5:0.5b</code> ★</td><td>397 MB</td></tr>
<tr><td>General chat</td><td><code>llama3.2</code></td><td>2 GB</td></tr>
<tr><td>Long context / reasoning</td><td><code>qwen2.5:7b</code></td><td>4 GB</td></tr>
<tr><td>Multilingual (African langs)</td><td><code>aya-expanse:8b</code></td><td>5 GB</td></tr>
<tr><td>Low-resource device</td><td><code>phi3.5:mini</code></td><td>2 GB</td></tr>
<tr><td>Embeddings</td><td><code>nomic-embed-text</code></td><td>270 MB</td></tr>
</tbody></table>
<h2>Custom / fine-tuned models</h2>
<p>Register a GGUF model (fine-tuned on local-language or domain data) with Ollama:</p>
<div class="code-group"><pre data-lang="bash"><code class="language-bash">cat &gt; Modelfile &lt;&lt;EOF
FROM /models/my-custom-model.gguf
SYSTEM "You are a DPI assistant for Nigerian public services."
PARAMETER temperature 0.9
EOF

docker compose exec ollama ollama create my-model -f /models/Modelfile</code></pre></div>
<p>Supported input: GGUF (native). Convert Hugging Face safetensors with llama.cpp first. Concept: <a href="#/sovereignty">Sovereignty &amp; Offline</a>.</p>
`);

_pg("provider-matrix","Provider Matrix","Deployment","Capabilities supported by each provider at a glance.",`
<p class="lead">A single view of which providers cover chat, speech-to-text, and text-to-speech, with the notes that matter for selection.</p>
<table><thead><tr><th>Provider</th><th>Chat</th><th>STT</th><th>TTS</th><th>Notes</th></tr></thead><tbody>
<tr><td><code>anthropic</code></td><td>✓</td><td>—</td><td>—</td><td>Claude Opus, Sonnet, Haiku</td></tr>
<tr><td><code>openai</code></td><td>✓</td><td>✓</td><td>✓</td><td>GPT-4o, Whisper, TTS-1/HD</td></tr>
<tr><td><code>groq</code></td><td>✓</td><td>✓</td><td>✓</td><td>Llama, Whisper, PlayAI/Orpheus</td></tr>
<tr><td><code>gemini</code></td><td>✓</td><td>—</td><td>—</td><td>Gemini Flash/Pro</td></tr>
<tr><td><code>deepgram</code></td><td>—</td><td>✓</td><td>—</td><td>Nova-3, 30+ languages</td></tr>
<tr><td><code>elevenlabs</code></td><td>—</td><td>—</td><td>✓</td><td>32 languages, low-latency</td></tr>
<tr><td><code>spitch</code></td><td>—</td><td>✓</td><td>✓</td><td>African-accent optimised</td></tr>
<tr><td><code>intron</code></td><td>—</td><td>✓</td><td>✓</td><td>23 African languages, 500+ accents</td></tr>
<tr><td><strong><code>ollama</code></strong></td><td><strong>✓</strong></td><td>—</td><td>—</td><td><strong>Sovereign – any GGUF model, offline</strong></td></tr>
</tbody></table>
<div class="callout callout-idea"><div class="callout-title">Mix and match</div><p>Pick a sovereign LLM for chat while still using an African-optimised cloud provider for speech – selection is per request.</p></div>
`);

_pg("config-reference","Config Reference","Deployment","Every configuration block, key, and default in default_config.yaml.",`
<p class="lead">A key-by-key reference for <code>app/default_config.yaml</code>. See <a href="#/configuration">Configuration</a> for a guided walkthrough.</p>
<h2>auth</h2>
<table><thead><tr><th>Key</th><th>Description</th></tr></thead><tbody>
<tr><td><code>issuers[].issuer</code></td><td>Issuer name or IdP URL</td></tr>
<tr><td><code>issuers[].type</code></td><td><code>local</code> or <code>online</code></td></tr>
<tr><td><code>issuers[].key</code></td><td>HS256 signing secret (local)</td></tr>
<tr><td><code>issuers[].algorithm</code></td><td>HS256 / RS256 / ES256</td></tr>
<tr><td><code>issuers[].expire_minutes</code></td><td>Token lifetime (local)</td></tr>
<tr><td><code>issuers[].jwks_uri</code></td><td>JWKS endpoint (online)</td></tr>
<tr><td><code>issuers[].audience</code></td><td>Expected audience (online)</td></tr>
</tbody></table>
<h2>llm</h2>
<table><thead><tr><th>Key</th><th>Description</th></tr></thead><tbody>
<tr><td><code>providers.&lt;name&gt;.api_key</code></td><td>Credential for a cloud provider</td></tr>
<tr><td><code>providers.ollama.base_url</code></td><td>Ollama endpoint</td></tr>
<tr><td><code>providers.ollama.default_model</code></td><td>Fallback model</td></tr>
<tr><td><code>embedding_model.provider</code></td><td><code>local</code> or <code>openai</code></td></tr>
<tr><td><code>embedding_model.model</code></td><td>Embedding model name</td></tr>
<tr><td><code>vector_database.provider</code></td><td>weaviate / qdrant / pinecone</td></tr>
<tr><td><code>vector_database.http_host</code></td><td>Vector DB host</td></tr>
</tbody></table>
<h2>redis &amp; chat</h2>
<table><thead><tr><th>Key</th><th>Description</th></tr></thead><tbody>
<tr><td><code>redis.enabled</code></td><td>Enable sessions, cache, limits</td></tr>
<tr><td><code>redis.url</code></td><td>Connection URL</td></tr>
<tr><td><code>chat.history_limit</code></td><td>Max stored messages per session</td></tr>
<tr><td><code>chat.session_ttl</code></td><td>Session expiry in seconds</td></tr>
</tbody></table>
<h2>guardrails</h2>
<table><thead><tr><th>Key</th><th>Description</th></tr></thead><tbody>
<tr><td><code>guardrails.enabled</code></td><td>Master switch</td></tr>
<tr><td><code>input.detect_prompt_injection</code></td><td>Flag override attempts</td></tr>
<tr><td><code>input.pii_scrubbing</code></td><td>Redact PII before external calls</td></tr>
<tr><td><code>output.validate_against_context</code></td><td>Flag ungrounded answers</td></tr>
</tbody></table>
`);

/* ---------- DPI Examples ---------- */

_pg("example-social-protection","Social Protection: Voice Enrollment","DPI Examples","End-to-end voice enrollment for a social-protection programme.",`
<p class="lead">A citizen enrols in a social-protection programme by phone, speaking a local language. The middleware transcribes, translates, extracts eligibility fields against a schema, and routes low-confidence cases to a human.</p>
<h2>Flow</h2>
<div class="steps">
  <div class="step"><h3>Receive audio</h3><p>An IVR call yields an audio file.</p></div>
  <div class="step"><h3>Transcribe</h3><p><code>POST /stt/transcribe</code> with Intron for the local language.</p></div>
  <div class="step"><h3>Translate</h3><p><code>POST /translate</code> to a working language.</p></div>
  <div class="step"><h3>Extract</h3><p><code>POST /extract</code> with an eligibility schema (name, ID, declared income).</p></div>
  <div class="step"><h3>Human review</h3><p>If confidence is below threshold, enqueue for review before approval.</p></div>
</div>
<h2>Extraction schema</h2>
<div class="code-group"><pre data-lang="json"><code class="language-json">{
  "type": "object",
  "properties": {
    "full_name":         { "type": "string" },
    "national_id":       { "type": "string" },
    "declared_income":   { "type": "number" },
    "dependents":        { "type": "integer" }
  },
  "required": ["full_name", "national_id"]
}</code></pre></div>
<div class="callout callout-success"><div class="callout-title">Why it matters</div><p>Citizens without literacy or data access can enrol by voice, in their own language, with human oversight on uncertain cases.</p></div>
`);

_pg("example-health","Health: Clinical Notes","DPI Examples","Summarise handwritten clinical notes into structured output.",`
<p class="lead">A clinician uploads a photo of a handwritten note. The middleware OCRs it, then summarises the patient's conditions and medications into a structured, FHIR-like form.</p>
<h2>Flow</h2>
<div class="steps">
  <div class="step"><h3>Upload</h3><p>The note image is sent to <code>POST /documents/ingest</code> with <code>ocr_backend=llm</code> for handwriting.</p></div>
  <div class="step"><h3>Summarise</h3><p><code>POST /ai</code> with RAG retrieves the note and asks for a structured clinical summary.</p></div>
  <div class="step"><h3>Return</h3><p>A structured summary of conditions and medications is returned for the record.</p></div>
</div>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/documents/ingest \\
  -H "Authorization: Bearer &lt;admin-token&gt;" \\
  -F "file=@note.jpg" -F "ocr_backend=llm"</code></pre></div>
<div class="callout callout-info"><div class="callout-title">Sovereign option</div><p>Use <code>ocr_backend=tesseract</code> and a local LLM to keep patient data on-premise.</p></div>
`);

_pg("example-chatbot","Citizen Multilingual Chatbot","DPI Examples","A FAQ chatbot that answers in the citizen's own language.",`
<p class="lead">A citizen asks a question in any language. The middleware translates it, answers from government FAQ documents via RAG, and replies in the citizen's language &mdash; optionally as speech.</p>
<h2>Flow</h2>
<div class="steps">
  <div class="step"><h3>Input</h3><p>Accept text or voice (<code>POST /stt/transcribe</code> for voice).</p></div>
  <div class="step"><h3>Translate to working language</h3><p><code>POST /translate</code> if needed.</p></div>
  <div class="step"><h3>Answer with RAG</h3><p><code>POST /ai</code> over ingested FAQ documents.</p></div>
  <div class="step"><h3>Reply in citizen's language</h3><p><code>POST /translate</code> back, then optionally <code>POST /tts/synthesize</code>.</p></div>
</div>
<div class="callout callout-idea"><div class="callout-title">One gateway, full pipeline</div><p>Every step is a call to the same gateway with the same auth and audit &mdash; no extra infrastructure to wire up.</p></div>
<p>Related: <a href="#/translation">Translation</a> · <a href="#/rag">RAG</a> · <a href="#/tts">Text-to-Speech</a>.</p>
`);

/* ---------- Resources ---------- */

_pg("roadmap","Roadmap","Resources","What is built and what is planned.",`
<p class="lead">The middleware's core inference and RAG experience is complete. The remaining track hardens it for production DPI automation.</p>
<h2>Completed</h2>
<ul>
  <li>FastAPI core, auth (JWT/OIDC/RBAC), rate limiting, audit logging</li>
  <li>LLM chat + streaming across five provider families</li>
  <li>RAG ingestion, OCR, chunking, embeddings, vector DB</li>
  <li>Translation, STT, TTS across cloud and African-optimised providers</li>
  <li>Schema-constrained extraction with validation and retry</li>
  <li>Redis-backed session history</li>
  <li>Sovereign stack: Ollama + local embeddings + Weaviate + Tesseract</li>
</ul>
<h2>Planned</h2>
<table><thead><tr><th>Feature</th><th>Status</th></tr></thead><tbody>
<tr><td>Agent &amp; tool execution runtime</td><td>Planned</td></tr>
<tr><td>Workflow orchestration</td><td>Planned</td></tr>
<tr><td>Human-in-the-loop review queue</td><td>Planned</td></tr>
<tr><td>Content guardrails &amp; safety filters</td><td>Planned</td></tr>
<tr><td>Prometheus metrics &amp; enhanced health</td><td>Planned</td></tr>
<tr><td>DPI integration examples (reference apps)</td><td>Planned</td></tr>
</tbody></table>
`);

_pg("faq","FAQ","Resources","Common questions about deployment, providers, and data.",`
<p class="lead">Short answers to the questions teams ask most when adopting the middleware.</p>
<h2>Does it lock me into a provider?</h2>
<p>No. Provider selection is per request, and you can run fully sovereign with Ollama and local embeddings. See <a href="#/providers">Providers</a>.</p>
<h2>Can it run without internet?</h2>
<p>Yes. Sovereign mode makes zero external calls. See <a href="#/deploy-sovereign">Sovereign Deployment</a>.</p>
<h2>What does it need to run?</h2>
<p>Docker with Compose v2 (recommended) or Python 3.12+ with uv, plus Redis for sessions, caching, and rate limiting.</p>
<h2>How is access controlled?</h2>
<p>Bearer tokens (local JWT or OIDC) with role-based access on every endpoint. See <a href="#/authentication">Authentication &amp; RBAC</a>.</p>
<h2>What about African languages?</h2>
<p>Translation covers 100+ languages, and Spitch and Intron provide African-accent-optimised speech across many languages and accents.</p>
<h2>Is it auditable?</h2>
<p>Every request emits a structured JSON audit record with a trace ID. See <a href="#/audit-observability">Audit &amp; Observability</a>.</p>
<h2>What licence is it under?</h2>
<p>MIT. Developed and maintained by Data Science Nigeria.</p>
`);
