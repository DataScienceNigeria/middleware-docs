/* AI-DPI Middleware Docs – content (core: structure, nav, getting started) */
window.DOCS = window.DOCS || { pages: {} };

window.DOCS.meta = {
  title: "AI-DPI Middleware",
  tagline: "Open, model-agnostic AI middleware for Digital Public Infrastructure",
  version: "v1.0",
  repo: "https://github.com/Data-Science-Nigeria/ai-dpi-middleware",
  org: "Data Science Nigeria"
};

/* Sidebar navigation – every page in the docs */
window.DOCS.nav = [
  {
    group: "Getting Started",
    items: [
      { id: "introduction", title: "Introduction" },
      { id: "architecture", title: "Architecture" },
      { id: "quickstart", title: "Quickstart" },
      { id: "installation", title: "Installation" },
      { id: "configuration", title: "Configuration" }
    ]
  },
  {
    group: "Core Concepts",
    items: [
      { id: "dpi-overview", title: "DPI & the Middleware" },
      { id: "providers", title: "Providers & Model-Agnostic Design" },
      { id: "sovereignty", title: "Sovereignty & Offline" },
      { id: "authentication", title: "Authentication & RBAC" },
      { id: "sessions", title: "Sessions & History" },
      { id: "rate-limiting", title: "Rate Limiting & Caching" },
      { id: "audit-observability", title: "Audit & Observability" },
      { id: "guardrails", title: "Guardrails & Safety" }
    ]
  },
  {
    group: "Capabilities",
    items: [
      { id: "llm-chat", title: "LLM Chat & Streaming" },
      { id: "rag", title: "RAG & Document Ingestion" },
      { id: "ocr", title: "OCR Pipeline" },
      { id: "extraction", title: "Structured Extraction" },
      { id: "translation", title: "Translation" },
      { id: "stt", title: "Speech-to-Text" },
      { id: "tts", title: "Text-to-Speech" },
      { id: "embeddings", title: "Embeddings" },
      { id: "vector-databases", title: "Vector Databases" },
      { id: "agents", title: "Agent Runtime" },
      { id: "workflows", title: "Workflow Orchestration" },
      { id: "human-in-the-loop", title: "Human-in-the-Loop" }
    ]
  },
  {
    group: "API Reference",
    items: [
      { id: "api-overview", title: "Overview & Conventions" },
      { id: "api-auth", title: "Authentication" },
      { id: "api-chat", title: "Chat & Streaming" },
      { id: "api-sessions", title: "Sessions" },
      { id: "api-extract", title: "Extraction" },
      { id: "api-translate", title: "Translation" },
      { id: "api-stt", title: "Speech-to-Text" },
      { id: "api-tts", title: "Text-to-Speech" },
      { id: "api-documents", title: "Documents" },
      { id: "api-embeddings", title: "Embeddings" },
      { id: "api-agent", title: "Agent" },
      { id: "api-health", title: "Health" }
    ]
  },
  {
    group: "Deployment",
    items: [
      { id: "deploy-docker", title: "Docker Compose" },
      { id: "deploy-sovereign", title: "Sovereign Deployment" },
      { id: "provider-matrix", title: "Provider Matrix" },
      { id: "config-reference", title: "Config Reference" }
    ]
  },
  {
    group: "DPI Examples",
    items: [
      { id: "example-social-protection", title: "Social Protection: Voice Enrollment" },
      { id: "example-health", title: "Health: Clinical Notes" },
      { id: "example-chatbot", title: "Citizen Multilingual Chatbot" }
    ]
  },
  {
    group: "Resources",
    items: [
      { id: "roadmap", title: "Roadmap" },
      { id: "faq", title: "FAQ" }
    ]
  }
];

/* ---------- Getting Started ---------- */

window.DOCS.pages["introduction"] = {
  title: "Introduction",
  section: "Getting Started",
  description: "An open, model-agnostic AI middleware layer for Digital Public Infrastructure.",
  body: `
<p class="lead">AI-DPI Middleware is an open, model-agnostic AI layer for <strong>Digital Public Infrastructure (DPI)</strong>. It delivers LLM chat, RAG document intelligence, speech, translation, and structured extraction through a single secure FastAPI gateway &mdash; with plug-and-play provider switching and no vendor lock-in.</p>

<div class="callout callout-info">
  <div class="callout-title">Built for the public sector</div>
  <p>Developed and maintained by <a href="https://datasciencenigeria.org" target="_blank" rel="noreferrer">Data Science Nigeria</a>, the middleware is designed for governments and public institutions that need AI capabilities while retaining control over data, cost, and sovereignty.</p>
</div>

<h2>Why a middleware?</h2>
<p>Public-sector teams adopting AI face three recurring problems: vendor lock-in, fragmented integration surfaces, and data-sovereignty constraints. Wiring each ministry or service directly to a proprietary model API couples national infrastructure to a single commercial provider, scatters authentication and audit logic across dozens of codebases, and makes offline or on-premise operation nearly impossible.</p>
<p>AI-DPI Middleware solves this by sitting between your applications and any AI provider. Your services speak one stable HTTP contract; the middleware translates that contract to whichever provider you have configured &mdash; cloud or fully local &mdash; and adds the cross-cutting concerns every government deployment needs: authentication, role-based access, rate limiting, caching, audit logging, and session management.</p>

<h2>What you get</h2>
<div class="cards">
  <div class="card">
    <div class="card-ico">${ICO('chat')}</div>
    <h3>LLM Chat &amp; Streaming</h3>
    <p>Multi-turn chat with optional RAG context across Anthropic, OpenAI, Groq, Gemini, and sovereign Ollama.</p>
  </div>
  <div class="card">
    <div class="card-ico">${ICO('doc')}</div>
    <h3>RAG &amp; Documents</h3>
    <p>Ingest PDF, Office, and image files with OCR; retrieve relevant context automatically on every chat.</p>
  </div>
  <div class="card">
    <div class="card-ico">${ICO('extract')}</div>
    <h3>Structured Extraction</h3>
    <p>JSON-Schema-constrained field extraction with provider-native structured output and validation.</p>
  </div>
  <div class="card">
    <div class="card-ico">${ICO('mic')}</div>
    <h3>Speech &amp; Translation</h3>
    <p>STT, TTS and translation across 100+ languages, including African low-resource languages.</p>
  </div>
  <div class="card">
    <div class="card-ico">${ICO('shield')}</div>
    <h3>Secure by Default</h3>
    <p>Local JWT and OIDC auth, RBAC, per-role rate limits, and structured audit logging on every request.</p>
  </div>
  <div class="card">
    <div class="card-ico">${ICO('server')}</div>
    <h3>Sovereign Mode</h3>
    <p>Run fully offline with Ollama, local embeddings, and on-disk vector storage &mdash; no data leaves the host.</p>
  </div>
</div>

<h2>Capabilities at a glance</h2>
<table>
  <thead><tr><th>Capability</th><th>Providers</th></tr></thead>
  <tbody>
    <tr><td><strong>LLM Chat + Streaming</strong></td><td>Anthropic, OpenAI, Groq, Gemini, Generic OpenAI-compatible, <strong>Ollama (sovereign)</strong></td></tr>
    <tr><td><strong>RAG Ingestion</strong></td><td>PDF, DOCX, PPTX, XLSX, CSV, RTF, ODT, TXT, MD &mdash; OCR for scanned docs</td></tr>
    <tr><td><strong>Structured Extraction</strong></td><td>JSON Schema-constrained extraction, provider-native structured output</td></tr>
    <tr><td><strong>Translation</strong></td><td>LLM-backed, 100+ languages including African low-resource languages</td></tr>
    <tr><td><strong>Speech-to-Text</strong></td><td>Groq Whisper, OpenAI Whisper, Deepgram Nova-3, Spitch, Intron Sahara</td></tr>
    <tr><td><strong>Text-to-Speech</strong></td><td>Groq PlayAI/Orpheus, OpenAI, ElevenLabs, Spitch, Intron Sahara</td></tr>
    <tr><td><strong>Embeddings</strong></td><td>OpenAI (cloud), sentence-transformers <strong>(sovereign, no API key)</strong></td></tr>
    <tr><td><strong>Vector DB</strong></td><td>Weaviate, Qdrant (open-source), Pinecone (managed)</td></tr>
    <tr><td><strong>Auth</strong></td><td>Local JWT (HS256), OIDC RS256/ES256 (Keycloak, Auth0, Google), Token Introspection</td></tr>
    <tr><td><strong>Session History</strong></td><td>Redis-backed multi-turn history with configurable TTL</td></tr>
    <tr><td><strong>Caching + Rate Limiting</strong></td><td>Redis &mdash; per-role limits on every endpoint</td></tr>
    <tr><td><strong>Audit</strong></td><td>Structured JSON audit log with trace IDs on all requests</td></tr>
  </tbody>
</table>

<h2>Where to next</h2>
<div class="cards">
  <a class="card" href="#/quickstart">
    <h3>Quickstart &rarr;</h3>
    <p>Go from clone to your first authenticated chat response in five minutes.</p>
  </a>
  <a class="card" href="#/architecture">
    <h3>Architecture &rarr;</h3>
    <p>Understand how requests flow through auth, middleware, RAG, and providers.</p>
  </a>
  <a class="card" href="#/deploy-sovereign">
    <h3>Sovereign Deployment &rarr;</h3>
    <p>Run the whole stack offline with zero external API calls.</p>
  </a>
  <a class="card" href="#/api-overview">
    <h3>API Reference &rarr;</h3>
    <p>Every endpoint, parameter, and response shape with copy-paste examples.</p>
  </a>
</div>
`
};

window.DOCS.pages["architecture"] = {
  title: "Architecture",
  section: "Getting Started",
  description: "How requests flow through the gateway: auth, middleware, services, and providers.",
  body: `
<p class="lead">The middleware is a single FastAPI application that exposes a stable HTTP contract and routes every request through a consistent pipeline of cross-cutting middleware before dispatching to a pluggable service and provider layer.</p>

<h2>System overview</h2>
<p>At the highest level there are four tiers: <strong>clients</strong> (your applications), the <strong>gateway</strong> (auth, middleware, routers), the <strong>service layer</strong> (chat, RAG, STT/TTS, extraction&hellip;), and the <strong>provider layer</strong> (cloud APIs or local models). Each tier depends only on the tier below it through a narrow interface, so a provider can be swapped without touching routers, and a router can be added without touching providers.</p>

${DIAGRAM_ARCH}

<h2>Request lifecycle</h2>
<p>Every protected request passes through the same ordered pipeline. Middleware is layered so that authentication happens before rate limiting, and auditing wraps the whole exchange to capture both the request and the eventual response with a shared trace ID.</p>

${DIAGRAM_LIFECYCLE}

<h2>The four layers</h2>
<div class="steps">
  <div class="step">
    <h3>Gateway &amp; middleware</h3>
    <p>The FastAPI app mounts middleware for authentication, RBAC, rate limiting, request logging, metrics, and audit. Cross-cutting concerns live here exactly once, so every endpoint inherits them for free.</p>
  </div>
  <div class="step">
    <h3>Routers</h3>
    <p>Versioned routers under <code>/api/v1</code> define the public contract: <code>/ai</code>, <code>/extract</code>, <code>/translate</code>, <code>/stt</code>, <code>/tts</code>, <code>/documents</code>, <code>/agent</code> and more. Routers validate input with Pydantic schemas and delegate to services.</p>
  </div>
  <div class="step">
    <h3>Services</h3>
    <p>Each capability is a self-contained service (chat, document, extraction, embedding, vectordb, stt, tts, session). Services orchestrate provider calls and shared infrastructure like Redis and the vector store.</p>
  </div>
  <div class="step">
    <h3>Providers</h3>
    <p>Thin adapters normalise each upstream API to a common interface. Adding a provider means implementing that interface &mdash; nothing upstream of it changes.</p>
  </div>
</div>

<h2>Shared infrastructure</h2>
<table>
  <thead><tr><th>Component</th><th>Role</th><th>Default</th></tr></thead>
  <tbody>
    <tr><td>Redis</td><td>Session history, response cache, rate-limit counters</td><td>Required for sessions &amp; limits</td></tr>
    <tr><td>Vector database</td><td>Stores document embeddings for RAG retrieval</td><td>Weaviate (open-source)</td></tr>
    <tr><td>Embedding model</td><td>Turns chunks &amp; queries into vectors</td><td>sentence-transformers (local)</td></tr>
    <tr><td>OCR engine</td><td>Extracts text from scanned documents</td><td>Tesseract (local)</td></tr>
  </tbody>
</table>

<div class="callout callout-info">
  <div class="callout-title">Design principle: one contract, many backends</div>
  <p>Clients never learn which provider answered. That indirection is what makes a migration from a cloud LLM to a sovereign Ollama model a configuration change rather than a code change.</p>
</div>

<h2>Next</h2>
<div class="cards">
  <a class="card" href="#/providers"><h3>Providers &amp; model-agnostic design &rarr;</h3><p>How the adapter layer keeps you portable.</p></a>
  <a class="card" href="#/quickstart"><h3>Quickstart &rarr;</h3><p>Run it locally and make your first call.</p></a>
</div>
`
};

window.DOCS.pages["quickstart"] = {
  title: "Quickstart",
  section: "Getting Started",
  description: "From clone to your first authenticated chat response in about five minutes.",
  body: `
<p class="lead">This guide takes you from a fresh clone to a working, authenticated chat response. You will need either Docker with Compose v2, or Python 3.12+ with <a href="https://docs.astral.sh/uv/" target="_blank" rel="noreferrer">uv</a>.</p>

<div class="callout callout-idea">
  <div class="callout-title">In a hurry?</div>
  <p>The fastest path is Docker: <code>docker compose up -d</code> starts the API and Redis, then you mint a token and chat. The whole flow is four commands.</p>
</div>

<h2>1. Clone the repository</h2>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash">git clone https://github.com/Data-Science-Nigeria/ai-dpi-middleware.git
cd ai-dpi-middleware</code></pre>
</div>

<h2>2. Configure authentication</h2>
<p>Open <code>app/default_config.yaml</code> and replace every <code>[PLACEHOLDER]</code>. At minimum you need an auth issuer with one client. Generate a secret with <code>openssl rand -hex 32</code>.</p>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">auth:
  issuers:
    - issuer: "my-service"
      type: "local"
      key: "your-32-byte-hex-secret"   # openssl rand -hex 32
      algorithm: HS256
      expire_minutes: 60
      my-client:
        secret: "change-me"
        roles: ["user"]
      admin-client:
        secret: "change-me-admin"
        roles: ["admin", "user"]</code></pre>
</div>
<p>Add at least one LLM provider key for cloud mode (skip this entirely for sovereign mode):</p>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">llm:
  providers:
    anthropic:
      api_key: "sk-ant-..."
    openai:
      api_key: "sk-..."
    groq:
      api_key: "gsk_..."</code></pre>
</div>

<h2>3. Run the stack</h2>
<div class="code-group">
<pre data-lang="Docker"><code class="language-bash"># Dev (cloud providers) – starts api + redis only
docker compose up -d

# Sovereign (local models) – adds Weaviate + Ollama
docker compose --profile sovereign up -d

docker compose logs -f api</code></pre>
<pre data-lang="Local (uv)"><code class="language-bash">uv sync
uv run uvicorn app.main:app --reload --port 8000</code></pre>
</div>

<h2>4. Verify &amp; get a token</h2>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash"># Health check
curl http://localhost:8000/health

# Mint a JWT
curl -X POST http://localhost:8000/api/v1/auth/token \\
  -d "username=my-client&amp;password=change-me"</code></pre>
</div>
<p>The interactive OpenAPI explorer is available at <code>http://localhost:8000/docs</code>.</p>

<h2>5. Your first chat</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/ai \\
  -H "Authorization: Bearer &lt;token&gt;" \\
  -H "Content-Type: application/json" \\
  -d '{"messages":[{"role":"user","content":"Hello"}],"provider":"anthropic"}'</code></pre>
<pre data-lang="Python"><code class="language-python">import requests

base = "http://localhost:8000"
token = requests.post(f"{base}/api/v1/auth/token",
    data={"username": "my-client", "password": "change-me"}).json()["access_token"]

resp = requests.post(f"{base}/api/v1/ai",
    headers={"Authorization": f"Bearer {token}"},
    json={"messages": [{"role": "user", "content": "Hello"}], "provider": "anthropic"})
print(resp.json())</code></pre>
<pre data-lang="JavaScript"><code class="language-javascript">const base = "http://localhost:8000";

const auth = await fetch(base + "/api/v1/auth/token", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ username: "my-client", password: "change-me" })
}).then(r => r.json());

const res = await fetch(base + "/api/v1/ai", {
  method: "POST",
  headers: { "Authorization": "Bearer " + auth.access_token, "Content-Type": "application/json" },
  body: JSON.stringify({ messages: [{ role: "user", content: "Hello" }], provider: "anthropic" })
}).then(r => r.json());
console.log(res);</code></pre>
</div>

<div class="callout callout-success">
  <div class="callout-title">You are up and running</div>
  <p>You now have an authenticated gateway answering chat requests. Next, ingest a document so chat can answer from your own content.</p>
</div>

<h2>Next steps</h2>
<div class="cards">
  <a class="card" href="#/rag"><h3>RAG &amp; Document Ingestion &rarr;</h3><p>Upload a PDF and have chat answer from it.</p></a>
  <a class="card" href="#/configuration"><h3>Configuration &rarr;</h3><p>Every config block explained.</p></a>
  <a class="card" href="#/deploy-sovereign"><h3>Go offline &rarr;</h3><p>Run with zero external API calls.</p></a>
</div>
`
};

window.DOCS.pages["installation"] = {
  title: "Installation",
  section: "Getting Started",
  description: "Prerequisites and the two supported installation paths: Docker and local uv.",
  body: `
<p class="lead">The middleware supports two installation paths. Docker Compose is recommended for everything from local evaluation to production; a local <code>uv</code> environment is ideal for development and contributing.</p>

<h2>Prerequisites</h2>
<table>
  <thead><tr><th>Requirement</th><th>Version</th><th>Needed for</th></tr></thead>
  <tbody>
    <tr><td>Docker + Docker Compose</td><td>v2</td><td>Containerised deployment (recommended)</td></tr>
    <tr><td>Python</td><td>3.12+</td><td>Local development</td></tr>
    <tr><td>uv</td><td>latest</td><td>Python dependency management</td></tr>
    <tr><td>Provider API keys</td><td>&mdash;</td><td>Cloud providers only (none for sovereign mode)</td></tr>
  </tbody>
</table>

<h2>Option A &mdash; Docker Compose</h2>
<p>This is the recommended path. The bundled <code>docker-compose.yml</code> already defines the API, Redis, and &mdash; under the <code>sovereign</code> profile &mdash; Weaviate and Ollama.</p>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash">git clone https://github.com/Data-Science-Nigeria/ai-dpi-middleware.git
cd ai-dpi-middleware

# Edit app/default_config.yaml first (see Configuration)

# Cloud providers – API + Redis
docker compose up -d

# Sovereign – adds Weaviate + Ollama
docker compose --profile sovereign up -d

# Follow logs
docker compose logs -f api</code></pre>
</div>

<h2>Option B &mdash; Local development with uv</h2>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash">uv sync                                          # install dependencies
uv run uvicorn app.main:app --reload --port 8000  # run with hot reload</code></pre>
</div>
<p>You will still need a Redis instance for sessions, caching, and rate limiting. The simplest way is to run just Redis from Compose:</p>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash">docker compose up -d redis</code></pre>
</div>

<h2>Verify the install</h2>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash">curl http://localhost:8000/health
# -> {"status":"healthy", ...}</code></pre>
</div>

<div class="callout callout-warn">
  <div class="callout-title">Before you expose it</div>
  <p>The default config ships with placeholder secrets. Never deploy without replacing every <code>[PLACEHOLDER]</code> and rotating the client secrets. See <a href="#/configuration">Configuration</a> and <a href="#/authentication">Authentication</a>.</p>
</div>

<h2>Running the tests</h2>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash">uv sync
uv run pytest
uv run ruff check .</code></pre>
</div>

<h2>Next</h2>
<div class="cards">
  <a class="card" href="#/configuration"><h3>Configuration &rarr;</h3><p>Walk through every config block.</p></a>
  <a class="card" href="#/quickstart"><h3>Quickstart &rarr;</h3><p>Make your first authenticated call.</p></a>
</div>
`
};

window.DOCS.pages["configuration"] = {
  title: "Configuration",
  section: "Getting Started",
  description: "The default_config.yaml file: auth, LLM providers, embeddings, vector DB, Redis, and chat.",
  body: `
<p class="lead">All runtime behaviour is driven by <code>app/default_config.yaml</code>. This page walks through each block. For an exhaustive key-by-key listing see the <a href="#/config-reference">Config Reference</a>.</p>

<div class="callout callout-warn">
  <div class="callout-title">Replace every placeholder</div>
  <p>The shipped file contains <code>[PLACEHOLDER]</code> values. The service will refuse to start, or behave insecurely, until they are replaced with real values.</p>
</div>

<h2>Auth</h2>
<p>Defines one or more token issuers. A <code>local</code> issuer signs and verifies its own JWTs; an <code>online</code> issuer validates tokens from an external identity provider via JWKS.</p>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">auth:
  issuers:
    - issuer: "my-service"
      type: "local"
      key: "your-32-byte-hex-secret"   # openssl rand -hex 32
      algorithm: HS256
      expire_minutes: 60
      my-client:
        secret: "change-me"
        roles: ["user"]
      admin-client:
        secret: "change-me-admin"
        roles: ["admin", "user"]</code></pre>
</div>

<h2>LLM providers</h2>
<p>List only the providers you intend to use. Each provider reads its own credentials. The <code>ollama</code> provider needs only a base URL &mdash; no key.</p>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">llm:
  providers:
    anthropic:
      api_key: "sk-ant-..."
    openai:
      api_key: "sk-..."
    groq:
      api_key: "gsk_..."
    ollama:
      base_url: "http://ollama:11434"
      default_model: "qwen2.5:0.5b"</code></pre>
</div>

<h2>Embeddings</h2>
<p>Choose between cloud embeddings (OpenAI) and local, key-free embeddings via sentence-transformers.</p>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">llm:
  embedding_model:
    provider: "local"            # or "openai"
    model: "all-MiniLM-L6-v2"    # downloaded once on first use</code></pre>
</div>

<h2>Vector database</h2>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">llm:
  vector_database:
    provider: "weaviate"   # weaviate | qdrant | pinecone
    type: "http"
    http_host: "weaviate"</code></pre>
</div>

<h2>Redis, sessions &amp; caching</h2>
<p>Redis powers session history, response caching, and rate-limit counters. Session TTL and history length are configured in the <code>chat</code> block.</p>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">redis:
  enabled: true
  url: "redis://redis:6379/0"

chat:
  history_limit: 20      # max stored messages per session
  session_ttl: 3600      # seconds</code></pre>
</div>

<h2>Configuration precedence</h2>
<div class="steps">
  <div class="step"><h3>Defaults</h3><p>Values baked into <code>default_config.yaml</code>.</p></div>
  <div class="step"><h3>Environment overrides</h3><p>Environment variables (see <code>.env.example</code>) override file values for secrets and hosts.</p></div>
  <div class="step"><h3>Request parameters</h3><p>Per-request fields like <code>provider</code> and <code>model</code> override config defaults for that single call.</p></div>
</div>

<h2>Next</h2>
<div class="cards">
  <a class="card" href="#/authentication"><h3>Authentication &amp; RBAC &rarr;</h3><p>Local JWT, OIDC, and role mapping in depth.</p></a>
  <a class="card" href="#/config-reference"><h3>Full config reference &rarr;</h3><p>Every key, type, and default.</p></a>
</div>
`
};
