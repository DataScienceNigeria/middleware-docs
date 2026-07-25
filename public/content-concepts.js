/* AI-DPI Middleware Docs – Core Concepts */
window.DOCS = window.DOCS || { pages: {} };

window.DOCS.pages["dpi-overview"] = {
  title: "DPI & the Middleware", section: "Core Concepts",
  description: "What Digital Public Infrastructure is and where an AI middleware fits.",
  body: `
<p class="lead">Digital Public Infrastructure (DPI) is the shared, foundational digital systems &mdash; identity, payments, data exchange &mdash; that public and private services build on. AI-DPI Middleware adds a fourth shared layer: <strong>AI capability</strong>, governed and delivered as infrastructure rather than bolted onto each service.</p>

<h2>The DPI approach</h2>
<p>DPI favours open, interoperable building blocks that many services reuse, rather than vertically integrated silos. A national identity system, for example, is consumed by dozens of ministries through one stable interface. AI should follow the same pattern: a single, governed gateway that every public service can call, with consistent security, auditability, and cost control.</p>

<h2>Why AI as infrastructure</h2>
<div class="cards">
  <div class="card"><div class="card-ico">${ICO('lock')}</div><h3>Governance in one place</h3><p>Authentication, RBAC, rate limits and audit live in the gateway, not scattered across services.</p></div>
  <div class="card"><div class="card-ico">${ICO('route')}</div><h3>Portability</h3><p>Swap providers or move to sovereign models without rewriting any consuming service.</p></div>
  <div class="card"><div class="card-ico">${ICO('globe')}</div><h3>Inclusion</h3><p>First-class support for African low-resource languages across speech and translation.</p></div>
  <div class="card"><div class="card-ico">${ICO('eye')}</div><h3>Accountability</h3><p>Every request is traceable, supporting transparency and public oversight.</p></div>
</div>

<h2>Where it fits</h2>
<p>The middleware sits beside existing DPI building blocks. Identity systems authenticate citizens; the middleware authenticates and authorises the services that call AI on their behalf. Data-exchange layers move records between agencies; the middleware turns those records into summaries, translations, extracted fields, or conversational answers.</p>

<div class="callout callout-info"><div class="callout-title">A concrete picture</div><p>A social-protection programme can accept a voice note in a local language, transcribe it, translate it, extract the applicant's declared details against a schema, and route low-confidence cases to a human &mdash; all through one gateway. See the <a href="#/example-social-protection">voice enrollment example</a>.</p></div>
`
};

window.DOCS.pages["providers"] = {
  title: "Providers & Model-Agnostic Design", section: "Core Concepts",
  description: "How the adapter layer keeps you portable across cloud and local models.",
  body: `
<p class="lead">The middleware is model-agnostic by design. Each upstream API &mdash; cloud or local &mdash; is wrapped in a thin adapter that normalises it to a common interface, so the provider becomes a per-request parameter rather than a hard dependency.</p>

<h2>Selecting a provider</h2>
<p>Every capability endpoint accepts a <code>provider</code> field (and usually <code>model</code>). The middleware looks up the configured credentials for that provider and dispatches the call. Switching from a cloud LLM to a sovereign one is a one-word change.</p>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/ai \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"messages":[{"role":"user","content":"Hello"}],"provider":"ollama","model":"llama3.2"}'</code></pre>
</div>

<h2>Supported providers</h2>
<table><thead><tr><th>Provider</th><th>Chat</th><th>STT</th><th>TTS</th><th>Notes</th></tr></thead><tbody>
<tr><td><code>anthropic</code></td><td>✓</td><td>—</td><td>—</td><td>Claude family</td></tr>
<tr><td><code>openai</code></td><td>✓</td><td>✓</td><td>✓</td><td>GPT-4o, Whisper, TTS</td></tr>
<tr><td><code>groq</code></td><td>✓</td><td>✓</td><td>✓</td><td>Llama, Whisper, PlayAI/Orpheus</td></tr>
<tr><td><code>gemini</code></td><td>✓</td><td>—</td><td>—</td><td>Gemini Flash/Pro</td></tr>
<tr><td><code>deepgram</code></td><td>—</td><td>✓</td><td>—</td><td>Nova-3, 30+ languages</td></tr>
<tr><td><code>elevenlabs</code></td><td>—</td><td>—</td><td>✓</td><td>32 languages</td></tr>
<tr><td><code>spitch</code></td><td>—</td><td>✓</td><td>✓</td><td>African-accent optimised</td></tr>
<tr><td><code>intron</code></td><td>—</td><td>✓</td><td>✓</td><td>23 African languages, 500+ accents</td></tr>
<tr><td><strong><code>ollama</code></strong></td><td><strong>✓</strong></td><td>—</td><td>—</td><td><strong>Sovereign – any GGUF model, offline</strong></td></tr>
</tbody></table>

<div class="callout callout-idea"><div class="callout-title">Generic OpenAI-compatible</div><p>Any service exposing an OpenAI-compatible API can be configured as a generic provider, covering self-hosted gateways and regional model vendors.</p></div>

<p>For a fuller capability breakdown see the <a href="#/provider-matrix">Provider Matrix</a>.</p>
`
};

window.DOCS.pages["sovereignty"] = {
  title: "Sovereignty & Offline", section: "Core Concepts",
  description: "Run the full stack with zero external API calls – no keys, no data egress.",
  body: `
<p class="lead">Sovereign mode runs every capability on local infrastructure: open-weight LLMs via Ollama, key-free local embeddings, on-disk vector storage, and local OCR. No vendor keys, no data leaving the host.</p>

<h2>The sovereign stack</h2>
<table><thead><tr><th>Layer</th><th>Component</th><th>Role</th></tr></thead><tbody>
<tr><td>LLM inference</td><td>Ollama</td><td>Any open-weight model, fully local</td></tr>
<tr><td>Vector database</td><td>Weaviate</td><td>Docker, data on disk</td></tr>
<tr><td>Embeddings</td><td>sentence-transformers</td><td>Downloaded once, cached, no key</td></tr>
<tr><td>OCR</td><td>Tesseract</td><td>Local text extraction</td></tr>
</tbody></table>

<h2>Why it matters for DPI</h2>
<div class="cards">
  <div class="card"><div class="card-ico">${ICO('shield')}</div><h3>Data residency</h3><p>Citizen data never leaves national or institutional boundaries.</p></div>
  <div class="card"><div class="card-ico">${ICO('cloud')}</div><h3>Low-bandwidth</h3><p>Operates in environments with limited or intermittent connectivity.</p></div>
  <div class="card"><div class="card-ico">${ICO('bolt')}</div><h3>No recurring cost</h3><p>No per-token billing once models are downloaded.</p></div>
  <div class="card"><div class="card-ico">${ICO('sliders')}</div><h3>Custom models</h3><p>Run fine-tuned, domain- or language-specific GGUF models.</p></div>
</div>

<p>See <a href="#/deploy-sovereign">Sovereign Deployment</a> for the step-by-step setup, recommended models, and how to register a custom GGUF model.</p>
`
};

window.DOCS.pages["authentication"] = {
  title: "Authentication & RBAC", section: "Core Concepts",
  description: "Local JWT, OIDC (Keycloak/Auth0/Google), token introspection, and role mapping.",
  body: `
<p class="lead">Every protected endpoint requires a bearer token. The middleware supports local JWTs it issues itself, and external OIDC tokens validated against an identity provider. Roles attached to the token drive role-based access control on every route.</p>

<h2>Local JWT</h2>
<p>A <code>local</code> issuer signs HS256 tokens. Clients exchange a username/secret for a token, then present it as a bearer credential.</p>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash"># Get a token
curl -X POST http://localhost:8000/api/v1/auth/token \\
  -d "username=my-client&amp;password=my-secret"

# Use it
curl http://localhost:8000/api/v1/ai \\
  -H "Authorization: Bearer eyJ..." -H "Content-Type: application/json" \\
  -d '{"messages":[{"role":"user","content":"Hello"}],"provider":"anthropic"}'</code></pre>
</div>

<h2>OIDC (Keycloak, Auth0, Google)</h2>
<p>An <code>online</code> issuer validates RS256/ES256 tokens from an external IdP using its JWKS endpoint &mdash; no shared secret required.</p>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">auth:
  issuers:
    - issuer: "https://your-idp.example.com"
      type: "online"
      jwks_uri: "https://your-idp.example.com/.well-known/jwks.json"
      audience: "your-api-audience"
      algorithm: "RS256"</code></pre>
</div>
<p>Roles are read from the <code>roles</code> claim, <code>realm_access.roles</code> (Keycloak), or <code>resource_access.&lt;client&gt;.roles</code>.</p>

<h2>Role-based access control</h2>
<p>Endpoints declare a required role. The <code>user</code> role covers everyday inference; <code>admin</code> is required for ingestion, streaming, session management, and embedding writes.</p>
<table><thead><tr><th>Role</th><th>Can do</th></tr></thead><tbody>
<tr><td><code>user</code></td><td>Chat, extract, translate, STT, TTS</td></tr>
<tr><td><code>admin</code></td><td>Everything user can, plus document ingestion, streaming, embeddings, and session inspection/clearing</td></tr>
</tbody></table>

<div class="callout callout-warn"><div class="callout-title">Rotate the shipped secrets</div><p>The default config contains placeholder client secrets. Replace them and generate a fresh signing key with <code>openssl rand -hex 32</code> before any deployment.</p></div>
`
};

window.DOCS.pages["sessions"] = {
  title: "Sessions & History", section: "Core Concepts",
  description: "Redis-backed multi-turn conversation history with configurable TTL.",
  body: `
<p class="lead">Pass a <code>session_id</code> on any chat request to maintain conversation history across calls. The middleware stores prior turns in Redis and prepends them automatically, so clients never resend the full transcript.</p>

<h2>How it works</h2>
<div class="steps">
  <div class="step"><h3>First turn</h3><p>Send a message with a <code>session_id</code>. The exchange is stored under that key.</p></div>
  <div class="step"><h3>Later turns</h3><p>Send only the new message with the same <code>session_id</code>; prior context is prepended before the provider call.</p></div>
  <div class="step"><h3>Expiry</h3><p>History is capped at <code>history_limit</code> messages and expires after <code>session_ttl</code> seconds.</p></div>
</div>

<div class="code-group">
<pre data-lang="bash"><code class="language-bash"># Turn 1
curl ... -d '{"session_id":"user-123","messages":[{"role":"user","content":"What is DPI?"}],"provider":"anthropic"}'
# Turn 2 – prior context prepended automatically
curl ... -d '{"session_id":"user-123","messages":[{"role":"user","content":"Give an example."}],"provider":"anthropic"}'</code></pre>
</div>

<h2>Managing sessions</h2>
<table><thead><tr><th>Method</th><th>Path</th><th>Role</th><th>Description</th></tr></thead><tbody>
<tr><td><span class="badge get">GET</span></td><td><code>/api/v1/ai/session/{id}</code></td><td>admin</td><td>Inspect history</td></tr>
<tr><td><span class="badge delete">DEL</span></td><td><code>/api/v1/ai/session/{id}</code></td><td>admin</td><td>Clear history</td></tr>
</tbody></table>

<div class="callout callout-info"><div class="callout-title">Requires Redis</div><p>Set <code>redis.enabled: true</code>. Configure <code>chat.history_limit</code> and <code>chat.session_ttl</code> to balance context depth against memory.</p></div>
`
};

window.DOCS.pages["rate-limiting"] = {
  title: "Rate Limiting & Caching", section: "Core Concepts",
  description: "Per-role rate limits and response caching, both backed by Redis.",
  body: `
<p class="lead">Redis powers two protective layers applied at the gateway: per-role rate limiting on every endpoint, and optional response caching to cut cost and latency for repeated requests.</p>

<h2>Rate limiting</h2>
<p>Each role carries its own request budget. Counters are incremented in Redis per identity; requests beyond the budget receive an HTTP 429. Because limits live in middleware, every endpoint is protected uniformly.</p>

<h2>Caching</h2>
<p>When enabled, identical requests can return a cached response instead of re-invoking a provider. This is especially valuable for high-volume, deterministic calls such as repeated translations of the same content.</p>

<div class="callout callout-idea"><div class="callout-title">Tune per deployment</div><p>Set generous limits for trusted back-office services and tighter limits for public-facing clients. Disable caching for endpoints where freshness matters.</p></div>
`
};

window.DOCS.pages["audit-observability"] = {
  title: "Audit & Observability", section: "Core Concepts",
  description: "Structured JSON audit logs with trace IDs, plus metrics and health checks.",
  body: `
<p class="lead">Transparency and accountability are first-class. Every request is wrapped by audit middleware that emits a structured JSON record with a shared trace ID, and the service exposes metrics and a dependency-aware health check.</p>

<h2>Audit log</h2>
<p>Each record captures the endpoint, identity, provider and model used, token counts where available, RAG retrieval scores, and a trace ID that ties the request to its response &mdash; the basis for public oversight and incident review.</p>

<h2>Metrics</h2>
<p>Prometheus-compatible metrics expose request counts and latency by endpoint and provider, LLM token usage, vector-DB query latency, and OCR processing time.</p>

<h2>Health</h2>
<div class="code-group">
<pre data-lang="json"><code class="language-json">{
  "status": "healthy",
  "checks": {
    "redis": "ok",
    "weaviate": "ok",
    "ollama": "ok"
  }
}</code></pre>
</div>
<p>The health endpoint reflects the live state of backend dependencies so orchestrators can gate traffic on readiness. See <a href="#/api-health">Health API</a>.</p>
`
};

window.DOCS.pages["guardrails"] = {
  title: "Guardrails & Safety", section: "Core Concepts",
  description: "Input and output screening for high-assurance public-sector use.",
  body: `
<p class="lead">For high-assurance deployments, the middleware can screen both inputs and outputs &mdash; detecting prompt injection, optionally scrubbing PII, and validating outputs against context and policy before they reach callers.</p>

<h2>Input guardrails</h2>
<ul>
  <li><strong>Prompt-injection detection</strong> &mdash; flags instruction-override attempts.</li>
  <li><strong>PII scrubbing</strong> &mdash; optionally redacts names, IDs and phone numbers before calls to external providers.</li>
  <li><strong>Policy filter</strong> &mdash; configurable blocklist per deployment.</li>
</ul>

<h2>Output guardrails</h2>
<ul>
  <li><strong>Grounding check</strong> &mdash; flags answers making claims absent from retrieved context.</li>
  <li><strong>Schema validation</strong> &mdash; validates structured outputs against the expected JSON schema.</li>
  <li><strong>Content policy</strong> &mdash; configurable output blocklist.</li>
</ul>

<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">guardrails:
  enabled: true
  input:
    detect_prompt_injection: true
    pii_scrubbing: false        # set true for health/identity deployments
    blocklist: []
  output:
    validate_against_context: true
    hallucination_flag_threshold: 0.3
    blocklist: []</code></pre>
</div>

<div class="callout callout-warn"><div class="callout-title">Roadmap item</div><p>Guardrails are part of the production-hardening track. See the <a href="#/roadmap">Roadmap</a> for status.</p></div>
`
};
