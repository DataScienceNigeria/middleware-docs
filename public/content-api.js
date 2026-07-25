/* AI-DPI Middleware Docs – API Reference */
window.DOCS = window.DOCS || { pages: {} };
function _api(id,title,desc,body){window.DOCS.pages[id]={title:title,section:"API Reference",description:desc,body:body};}

_api("api-overview","Overview & Conventions","Base URL, authentication, content types, errors and versioning.",`
<p class="lead">All endpoints are served under <code>/api/v1</code> from your deployment's base URL. Two endpoints are public; everything else requires a bearer token.</p>
<h2>Base URL</h2>
<div class="code-group"><pre data-lang="text"><code class="language-bash">http://localhost:8000/api/v1</code></pre></div>
<h2>Authentication</h2>
<p>Send the token from <code>/auth/token</code> (or your OIDC provider) as a bearer credential on every protected request:</p>
<div class="code-group"><pre data-lang="bash"><code class="language-bash">Authorization: Bearer &lt;token&gt;</code></pre></div>
<h2>Endpoint index</h2>
<table><thead><tr><th>Method</th><th>Path</th><th>Role</th><th>Description</th></tr></thead><tbody>
<tr><td><span class="badge get">GET</span></td><td><code>/health</code></td><td>public</td><td>Health check</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/auth/token</code></td><td>public</td><td>Get JWT</td></tr>
<tr><td><span class="badge get">GET</span></td><td><code>/api/v1/auth/me</code></td><td>any</td><td>Verify token</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/ai</code></td><td>user</td><td>Chat with RAG context</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/ai/stream</code></td><td>admin</td><td>Streaming chat (SSE)</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/extract</code></td><td>user</td><td>Structured extraction</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/translate</code></td><td>user</td><td>Translation</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/stt/transcribe</code></td><td>user</td><td>Speech → text</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/tts/synthesize</code></td><td>user</td><td>Text → speech</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/tts/stream</code></td><td>user</td><td>Text → speech (chunked stream)</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/agent/run</code></td><td>user</td><td>Run agentic loop with tools</td></tr>
<tr><td><span class="badge get">GET</span></td><td><code>/api/v1/agent/tools</code></td><td>user</td><td>List available agent tools</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/documents/ingest</code></td><td>admin</td><td>Ingest document</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/documents/ingest/text</code></td><td>admin</td><td>Ingest raw text</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/api/v1/ai/add_vector_db</code></td><td>admin</td><td>Embed &amp; store text</td></tr>
<tr><td><span class="badge get">GET</span></td><td><code>/api/v1/ai/session/{id}</code></td><td>admin</td><td>Get session history</td></tr>
<tr><td><span class="badge delete">DEL</span></td><td><code>/api/v1/ai/session/{id}</code></td><td>admin</td><td>Clear session</td></tr>
</tbody></table>
<h2>Errors</h2>
<table><thead><tr><th>Status</th><th>Meaning</th></tr></thead><tbody>
<tr><td><code>401</code></td><td>Missing or invalid token</td></tr>
<tr><td><code>403</code></td><td>Token lacks the required role</td></tr>
<tr><td><code>422</code></td><td>Request body failed validation</td></tr>
<tr><td><code>429</code></td><td>Rate limit exceeded</td></tr>
</tbody></table>
`);

_api("api-auth","Authentication","Mint and verify tokens: /auth/token and /auth/me.",`
<p class="lead">Exchange client credentials for a JWT, then verify it. These are the entry points to every protected endpoint.</p>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/auth/token</span><span class="role">public</span></div>
<p>Form-encoded <code>username</code> and <code>password</code> (the client id and secret from config). Returns an access token.</p>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/auth/token \\
  -d "username=my-client&amp;password=change-me"</code></pre>
<pre data-lang="Response"><code class="language-json">{ "access_token": "eyJhbGciOi...", "token_type": "bearer" }</code></pre>
</div>
<div class="endpoint"><span class="badge get">GET</span><span class="path">/api/v1/auth/me</span><span class="role">any role</span></div>
<p>Returns the identity and roles encoded in the presented token.</p>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl http://localhost:8000/api/v1/auth/me -H "Authorization: Bearer &lt;token&gt;"</code></pre></div>
<p>See <a href="#/authentication">Authentication &amp; RBAC</a> for OIDC configuration.</p>
`);

_api("api-chat","Chat & Streaming","POST /ai and POST /ai/stream – parameters and responses.",`
<p class="lead">The chat endpoints accept messages plus a provider and return a completion, optionally grounded in RAG context and session history.</p>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/ai</span><span class="role">user</span></div>
<h2>Parameters</h2>
<table><thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead><tbody>
<tr><td><code>messages</code></td><td>array</td><td>Chat messages, each <code>{role, content}</code></td></tr>
<tr><td><code>provider</code></td><td>string</td><td>anthropic · openai · groq · gemini · ollama</td></tr>
<tr><td><code>model</code></td><td>string?</td><td>Provider model id (optional)</td></tr>
<tr><td><code>session_id</code></td><td>string?</td><td>Enables multi-turn history</td></tr>
</tbody></table>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/ai \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"messages":[{"role":"user","content":"Hello"}],"provider":"anthropic"}'</code></pre>
<pre data-lang="Response"><code class="language-json">{ "content": "Hello! How can I help?", "provider": "anthropic", "model": "claude-..." }</code></pre>
</div>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/ai/stream</span><span class="role">admin</span></div>
<p>Same body; responds with a Server-Sent Events stream of incremental tokens. See <a href="#/llm-chat">LLM Chat &amp; Streaming</a>.</p>
`);

_api("api-sessions","Sessions","Inspect and clear Redis-backed conversation history.",`
<p class="lead">Manage stored multi-turn history for a <code>session_id</code>. Both endpoints require the admin role.</p>
<div class="endpoint"><span class="badge get">GET</span><span class="path">/api/v1/ai/session/{session_id}</span><span class="role">admin</span></div>
<p>Returns the stored message history for a session.</p>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl http://localhost:8000/api/v1/ai/session/user-123 -H "Authorization: Bearer &lt;admin-token&gt;"</code></pre></div>
<div class="endpoint"><span class="badge delete">DELETE</span><span class="path">/api/v1/ai/session/{session_id}</span><span class="role">admin</span></div>
<p>Clears the session.</p>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X DELETE http://localhost:8000/api/v1/ai/session/user-123 -H "Authorization: Bearer &lt;admin-token&gt;"</code></pre></div>
<p>Concept: <a href="#/sessions">Sessions &amp; History</a>.</p>
`);

_api("api-extract","Extraction","POST /extract – schema-constrained field extraction.",`
<p class="lead">Extract structured data from text against a JSON Schema, with validation and one automatic retry on failure.</p>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/extract</span><span class="role">user</span></div>
<table><thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead><tbody>
<tr><td><code>text</code></td><td>string</td><td>Source text</td></tr>
<tr><td><code>output_schema</code></td><td>object</td><td>JSON Schema for the result</td></tr>
<tr><td><code>provider</code></td><td>string</td><td>Provider to use</td></tr>
</tbody></table>
<div class="code-group">
<pre data-lang="Response"><code class="language-json">{ "data": { "full_name": "Amina Kofi", "id_number": "GH-12345" }, "valid": true, "errors": [] }</code></pre>
</div>
<p>Guide: <a href="#/extraction">Structured Extraction</a>.</p>
`);

_api("api-translate","Translation","POST /translate – text translation across 100+ languages.",`
<p class="lead">Translate text into a target language using an LLM provider.</p>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/translate</span><span class="role">user</span></div>
<table><thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead><tbody>
<tr><td><code>text</code></td><td>string</td><td>Text to translate</td></tr>
<tr><td><code>target_language</code></td><td>string</td><td>Target language code or name</td></tr>
<tr><td><code>provider</code></td><td>string</td><td>Provider to use</td></tr>
</tbody></table>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/translate \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Welcome","target_language":"ha","provider":"anthropic"}'</code></pre></div>
<p>Guide: <a href="#/translation">Translation</a>.</p>
`);

_api("api-stt","Speech-to-Text","POST /stt/transcribe – audio to text.",`
<p class="lead">Transcribe an uploaded audio file. Choose a provider to match language and accent.</p>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/stt/transcribe</span><span class="role">user</span></div>
<p>Multipart form: <code>file</code> (audio) and <code>provider</code>.</p>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/stt/transcribe \\
  -H "Authorization: Bearer &lt;token&gt;" \\
  -F "file=@recording.wav" -F "provider=intron"</code></pre></div>
<div class="code-group"><pre data-lang="Response"><code class="language-json">{ "text": "I would like to apply for the programme", "provider": "intron" }</code></pre></div>
<p>Guide: <a href="#/stt">Speech-to-Text</a>.</p>
`);

_api("api-tts","Text-to-Speech","POST /tts/synthesize and /tts/stream – text to audio.",`
<p class="lead">Synthesize speech from text. Two endpoints: a standard response returning the full audio file, and a streaming response that delivers audio chunks as they are generated for lower time-to-first-byte.</p>

<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/tts/synthesize</span><span class="role">user</span></div>
<p>Returns complete audio as a binary response. Result is cached in Redis by content hash.</p>
<table><thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead><tbody>
<tr><td><code>text</code></td><td>string</td><td>Text to synthesize</td></tr>
<tr><td><code>provider</code></td><td>string</td><td>groq · openai · elevenlabs · spitch · intron</td></tr>
<tr><td><code>model</code></td><td>string</td><td>Provider model override (optional)</td></tr>
<tr><td><code>voice</code></td><td>string</td><td>Voice name or ID (optional)</td></tr>
<tr><td><code>response_format</code></td><td>string</td><td>mp3 · wav · flac · aac · opus · pcm (default mp3)</td></tr>
<tr><td><code>speed</code></td><td>float</td><td>Playback speed 0.25–4.0 (OpenAI only)</td></tr>
<tr><td><code>instructions</code></td><td>string</td><td>Vocal direction (gpt-4o-mini-tts only)</td></tr>
<tr><td><code>language</code></td><td>string</td><td>BCP-47 language code (ElevenLabs / Spitch / Intron)</td></tr>
</tbody></table>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/tts/synthesize \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Your application was received","provider":"elevenlabs","model":"eleven_flash_v2_5"}' \\
  --output reply.mp3</code></pre></div>

<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/tts/stream</span><span class="role">user</span></div>
<p>Returns audio as a chunked <code>StreamingResponse</code>. Same request body as <code>/synthesize</code>. Not cached.</p>
<div class="callout callout-info"><div class="callout-title">Streaming provider support</div><p><strong>openai</strong>, <strong>groq</strong>, and <strong>elevenlabs</strong> support streaming. Spitch and Intron do not &mdash; use <code>/synthesize</code> for those.</p></div>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash"># Stream audio directly to a file
curl -X POST http://localhost:8000/api/v1/tts/stream \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Processing your request now","provider":"openai","model":"tts-1","response_format":"mp3"}' \\
  --output stream.mp3

# Pipe directly to a player (macOS)
curl -X POST http://localhost:8000/api/v1/tts/stream \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Hello from the AI-DPI middleware","provider":"groq"}' | afplay -</code></pre></div>
<p>Guide: <a href="#/tts">Text-to-Speech</a>.</p>
`);

_api("api-documents","Documents","POST /documents/ingest and /ingest/text – RAG ingestion.",`
<p class="lead">Ingest documents and raw text into the RAG store. Both require the admin role.</p>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/documents/ingest</span><span class="role">admin</span></div>
<p>Multipart form: <code>file</code>, optional <code>ocr_backend</code> (<code>tesseract</code> | <code>llm</code>) and <code>language</code>.</p>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/documents/ingest \\
  -H "Authorization: Bearer &lt;admin-token&gt;" \\
  -F "file=@report.pdf" -F "ocr_backend=tesseract" -F "language=eng"</code></pre></div>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/documents/ingest/text</span><span class="role">admin</span></div>
<p>Form fields: <code>text</code> and <code>source</code>.</p>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/documents/ingest/text \\
  -H "Authorization: Bearer &lt;admin-token&gt;" \\
  -d "text=The eligibility criteria are...&amp;source=policy-manual"</code></pre></div>
<p>Guide: <a href="#/rag">RAG &amp; Document Ingestion</a>.</p>
`);

_api("api-embeddings","Embeddings","POST /ai/add_vector_db – embed and store text.",`
<p class="lead">Embed a piece of text and store the vector directly in the configured vector database. Admin role required.</p>
<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/ai/add_vector_db</span><span class="role">admin</span></div>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/ai/add_vector_db \\
  -H "Authorization: Bearer &lt;admin-token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Eligibility requires proof of residence","source":"policy"}'</code></pre></div>
<p>Guides: <a href="#/embeddings">Embeddings</a> · <a href="#/vector-databases">Vector Databases</a>.</p>
`);

_api("api-agent","Agent","POST /agent/run and GET /agent/tools – tool-using agentic loop.",`
<p class="lead">Run a multi-step AI agent that reasons over your messages, calls built-in DPI tools autonomously, and iterates until it reaches a final answer — all in a single HTTP request.</p>

<div class="endpoint"><span class="badge post">POST</span><span class="path">/api/v1/agent/run</span><span class="role">user</span></div>
<table><thead><tr><th>Field</th><th>Type</th><th>Description</th></tr></thead><tbody>
<tr><td><code>messages</code></td><td>array</td><td>Conversation messages (role + content). Last message is the goal.</td></tr>
<tr><td><code>provider</code></td><td>string</td><td>anthropic · openai · groq (full loop) · gemini · ollama (single-shot)</td></tr>
<tr><td><code>model</code></td><td>string</td><td>Model override (optional)</td></tr>
<tr><td><code>system</code></td><td>string</td><td>System prompt override (optional)</td></tr>
<tr><td><code>max_tokens</code></td><td>int</td><td>Max tokens per LLM call (default 2048)</td></tr>
<tr><td><code>tools</code></td><td>array</td><td>Restrict to specific tool names. Omit to allow all built-in tools.</td></tr>
</tbody></table>

<h2>Built-in tools</h2>
<table><thead><tr><th>Tool</th><th>Action</th></tr></thead><tbody>
<tr><td><code>search_documents</code></td><td>RAG retrieval — query the vector knowledge base</td></tr>
<tr><td><code>translate_text</code></td><td>Translate text to any of 100+ languages</td></tr>
<tr><td><code>extract_fields</code></td><td>JSON Schema-constrained field extraction from text</td></tr>
<tr><td><code>http_request</code></td><td>Call any external API (NIN, BVN, registry, webhook)</td></tr>
</tbody></table>

<h2>Response</h2>
<table><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody>
<tr><td><code>reply</code></td><td>Final answer from the agent</td></tr>
<tr><td><code>tool_calls</code></td><td>Ordered list of tool invocations: tool name, input, output</td></tr>
<tr><td><code>iterations</code></td><td>Number of tool calls made</td></tr>
<tr><td><code>provider</code> / <code>model</code></td><td>Provider and model used</td></tr>
</tbody></table>

<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/agent/run \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{
    "messages":[{"role":"user","content":"Search the docs for NIN eligibility and extract the age requirement"}],
    "provider":"anthropic",
    "tools":["search_documents","extract_fields"]
  }'</code></pre>
<pre data-lang="Response"><code class="language-json">{
  "reply": "The minimum age requirement for NIN enrollment is 16 years.",
  "provider": "anthropic",
  "model": "claude-sonnet-4-6",
  "tool_calls": [
    {"tool": "search_documents", "input": {"query": "NIN eligibility age"}, "output": "..."},
    {"tool": "extract_fields", "input": {"text": "...", "output_schema": {...}}, "output": "{\"age\": 16}"}
  ],
  "iterations": 2
}</code></pre></div>

<div class="endpoint"><span class="badge get">GET</span><span class="path">/api/v1/agent/tools</span><span class="role">user</span></div>
<p>Returns all registered tools with name, description, and JSON Schema for each tool's parameters.</p>
<div class="code-group"><pre data-lang="cURL"><code class="language-bash">curl http://localhost:8000/api/v1/agent/tools -H "Authorization: Bearer &lt;token&gt;"</code></pre></div>
<p>Guide: <a href="#/agents">Agent Runtime</a>.</p>
`);

_api("api-health","Health","GET /health – liveness and dependency readiness.",`
<p class="lead">A public health endpoint that reports overall status and the state of backend dependencies.</p>
<div class="endpoint"><span class="badge get">GET</span><span class="path">/health</span><span class="role">public</span></div>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl http://localhost:8000/health</code></pre>
<pre data-lang="Response"><code class="language-json">{
  "status": "healthy",
  "checks": { "redis": "ok", "weaviate": "ok", "ollama": "ok" }
}</code></pre>
</div>
<p>Concept: <a href="#/audit-observability">Audit &amp; Observability</a>.</p>
`);
