/* AI-DPI Middleware Docs – Capabilities */
window.DOCS = window.DOCS || { pages: {} };
function _cap(id,title,desc,body){window.DOCS.pages[id]={title:title,section:"Capabilities",description:desc,body:body};}

_cap("llm-chat","LLM Chat & Streaming","Multi-turn chat with optional RAG context and SSE streaming.",`
<p class="lead">The core chat endpoint accepts a list of messages and a provider, optionally retrieves RAG context, and returns a completion. A streaming variant delivers tokens over Server-Sent Events.</p>
<h2>Basic chat</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/ai \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"messages":[{"role":"user","content":"Summarise the eligibility rules"}],"provider":"anthropic"}'</code></pre>
<pre data-lang="Python"><code class="language-python">import requests
r = requests.post("http://localhost:8000/api/v1/ai",
  headers={"Authorization": f"Bearer {token}"},
  json={"messages":[{"role":"user","content":"Summarise the eligibility rules"}],"provider":"anthropic"})
print(r.json())</code></pre>
</div>
<h2>Streaming</h2>
<p>Use <code>/api/v1/ai/stream</code> (admin role) to receive tokens incrementally over SSE &mdash; ideal for responsive chat UIs.</p>
<h2>With RAG context</h2>
<p>If documents have been ingested, chat automatically retrieves and prepends relevant context. No extra parameters are required. See <a href="#/rag">RAG &amp; Document Ingestion</a>.</p>
<h2>With session history</h2>
<p>Add a <code>session_id</code> for multi-turn memory. See <a href="#/sessions">Sessions &amp; History</a>. Full request/response shapes are in the <a href="#/api-chat">Chat API reference</a>.</p>
`);

_cap("rag","RAG & Document Ingestion","Ingest documents, OCR scanned pages, chunk, embed and retrieve.",`
<p class="lead">Retrieval-Augmented Generation grounds chat answers in your own documents. Upload a file; the middleware extracts text (with OCR for scans), chunks it, embeds the chunks, and stores them in a vector database for retrieval at query time.</p>
${DIAGRAM_RAG}
<h2>Ingest a document</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/documents/ingest \\
  -H "Authorization: Bearer &lt;admin-token&gt;" \\
  -F "file=@report.pdf" -F "ocr_backend=tesseract" -F "language=eng"</code></pre>
</div>
<h2>Ingest raw text</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/documents/ingest/text \\
  -H "Authorization: Bearer &lt;admin-token&gt;" \\
  -d "text=The eligibility criteria are...&amp;source=policy-manual"</code></pre>
</div>
<h2>Supported formats</h2>
<div class="pillrow">
<span class="pill">PDF</span><span class="pill">DOCX</span><span class="pill">DOC</span><span class="pill">PPTX</span><span class="pill">XLSX</span><span class="pill">CSV</span><span class="pill">RTF</span><span class="pill">ODT</span><span class="pill">TXT</span><span class="pill">MD</span><span class="pill">PNG</span><span class="pill">JPG</span><span class="pill">TIFF</span><span class="pill">BMP</span><span class="pill">WEBP</span>
</div>
<div class="callout callout-success"><div class="callout-title">Zero-config retrieval</div><p>Once ingested, chat retrieves relevant chunks automatically &mdash; no change to your chat requests.</p></div>
<p>See <a href="#/api-documents">Documents API</a> and <a href="#/vector-databases">Vector Databases</a>.</p>
`);

_cap("ocr","OCR Pipeline","Native PDF text, Tesseract, and LLM-vision fallback for scanned documents.",`
<p class="lead">Scanned documents and images are handled by a layered OCR pipeline: native text extraction where possible, Tesseract for local sovereign OCR, and an optional LLM-vision backend for the highest quality.</p>
<h2>Backends</h2>
<table><thead><tr><th>Backend</th><th>Mode</th><th>Best for</th></tr></thead><tbody>
<tr><td><code>tesseract</code></td><td>Local, sovereign</td><td>Offline deployments, bulk processing</td></tr>
<tr><td><code>llm</code></td><td>Cloud vision (Claude / GPT-4o)</td><td>Hard scans, handwriting, higher accuracy</td></tr>
</tbody></table>
<h2>Choosing a backend</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/documents/ingest \\
  -H "Authorization: Bearer &lt;admin-token&gt;" \\
  -F "file=@scanned.pdf" -F "ocr_backend=llm"</code></pre>
</div>
<p>Specify the recognition <code>language</code> (e.g. <code>eng</code>) for Tesseract to improve accuracy. OCR feeds directly into the <a href="#/rag">RAG pipeline</a>.</p>
`);

_cap("extraction","Structured Extraction","JSON-Schema-constrained field extraction with validation and retry.",`
<p class="lead">Extract typed fields from free-form text using the provider's native structured-output mode. You supply a JSON Schema; the middleware returns data validated against it, retrying once with the validation error fed back on failure.</p>
<h2>Example</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/extract \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{
    "text": "Full name: Amina Kofi. Date of birth: 1990-03-15. ID: GH-12345.",
    "output_schema": {
      "type": "object",
      "properties": {
        "full_name":     { "type": "string" },
        "date_of_birth": { "type": "string" },
        "id_number":     { "type": "string" }
      },
      "required": ["full_name", "id_number"]
    },
    "provider": "anthropic"
  }'</code></pre>
</div>
<h2>How validation works</h2>
<div class="steps">
  <div class="step"><h3>Constrained generation</h3><p>The schema is passed to the provider's structured-output / JSON mode.</p></div>
  <div class="step"><h3>Validate</h3><p>Output is checked with <code>jsonschema</code>.</p></div>
  <div class="step"><h3>Retry on failure</h3><p>If invalid, the error is fed back and generation is retried once.</p></div>
</div>
<p>Returns <code>{ data, valid, errors }</code>. See <a href="#/api-extract">Extraction API</a>.</p>
`);

_cap("translation","Translation","LLM-backed translation across 100+ languages, including African low-resource languages.",`
<p class="lead">Translation is LLM-backed, covering 100+ languages with particular attention to African low-resource languages. It can be combined with STT and TTS to build fully multilingual voice pipelines.</p>
<h2>Translate text</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/translate \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Welcome to the service","target_language":"yo","provider":"anthropic"}'</code></pre>
</div>
<div class="callout callout-idea"><div class="callout-title">Pipeline pattern</div><p>STT &rarr; translate &rarr; chat &rarr; translate back &rarr; TTS gives a citizen a conversation in their own language. See the <a href="#/example-chatbot">multilingual chatbot example</a>.</p></div>
<p>See <a href="#/api-translate">Translation API</a>.</p>
`);

_cap("stt","Speech-to-Text","Transcribe audio via Whisper, Deepgram, Spitch and Intron.",`
<p class="lead">Convert audio to text across multiple providers, including African-accent-optimised engines. Choose a provider per request to match language, accent, and sovereignty needs.</p>
<h2>Transcribe</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/stt/transcribe \\
  -H "Authorization: Bearer &lt;token&gt;" \\
  -F "file=@recording.wav" -F "provider=intron"</code></pre>
</div>
<h2>Providers</h2>
<table><thead><tr><th>Provider</th><th>Strength</th></tr></thead><tbody>
<tr><td>OpenAI / Groq Whisper</td><td>Broad language coverage</td></tr>
<tr><td>Deepgram Nova-3</td><td>30+ languages, fast</td></tr>
<tr><td>Spitch</td><td>African-accent optimised</td></tr>
<tr><td>Intron Sahara</td><td>23 African languages, 500+ accents</td></tr>
</tbody></table>
<p>See <a href="#/api-stt">Speech-to-Text API</a>.</p>
`);

_cap("tts","Text-to-Speech","Synthesize natural speech via Groq, OpenAI, ElevenLabs, Spitch and Intron — with streaming support.",`
<p class="lead">Generate spoken audio from text across cloud and African-optimised providers &mdash; the output side of multilingual voice services. Both buffered synthesis and low-latency chunked streaming are supported.</p>
<h2>Synthesize (buffered)</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/tts/synthesize \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Your application was received","provider":"elevenlabs"}' --output reply.mp3</code></pre>
</div>
<h2>Stream (chunked audio)</h2>
<p>Use <code>/api/v1/tts/stream</code> for low time-to-first-byte. Audio chunks are delivered as they are generated &mdash; ideal for voice agents and real-time playback. Supported providers: <strong>openai</strong>, <strong>groq</strong>, <strong>elevenlabs</strong>.</p>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/tts/stream \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Stream this sentence","provider":"openai","response_format":"mp3"}' \\
  | ffplay -nodisp -autoexit -i pipe:0</code></pre>
</div>
<div class="callout callout-info"><div class="callout-title">Streaming vs buffered</div><p><strong>/tts/stream</strong> delivers chunks as they are generated (lower latency, no Redis cache). <strong>/tts/synthesize</strong> returns a complete file with Redis caching for repeated text.</p></div>
<h2>Providers</h2>
<div class="pillrow"><span class="pill">Groq PlayAI / Orpheus</span><span class="pill">OpenAI</span><span class="pill">ElevenLabs (32 langs)</span><span class="pill">Spitch</span><span class="pill">Intron Sahara</span></div>
<p>See <a href="#/api-tts">Text-to-Speech API</a>.</p>
`);

_cap("embeddings","Embeddings","Cloud (OpenAI) or sovereign, key-free local embeddings.",`
<p class="lead">Embeddings turn text into vectors for retrieval. The middleware supports cloud embeddings via OpenAI and fully local, key-free embeddings via sentence-transformers.</p>
<h2>Configuration</h2>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">llm:
  embedding_model:
    provider: "local"            # or "openai"
    model: "all-MiniLM-L6-v2"    # downloaded once on first use</code></pre>
</div>
<h2>Add text directly to the vector store</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/ai/add_vector_db \\
  -H "Authorization: Bearer &lt;admin-token&gt;" -H "Content-Type: application/json" \\
  -d '{"text":"Eligibility requires proof of residence","source":"policy"}'</code></pre>
</div>
<table><thead><tr><th>Model</th><th>Mode</th><th>Size</th></tr></thead><tbody>
<tr><td><code>all-MiniLM-L6-v2</code></td><td>Local</td><td>~90 MB</td></tr>
<tr><td><code>nomic-embed-text</code></td><td>Local (Ollama)</td><td>270 MB</td></tr>
<tr><td>OpenAI embeddings</td><td>Cloud</td><td>—</td></tr>
</tbody></table>
<p>See <a href="#/api-embeddings">Embeddings API</a> and <a href="#/vector-databases">Vector Databases</a>.</p>
`);

_cap("vector-databases","Vector Databases","Weaviate, Qdrant (open-source) and Pinecone (managed).",`
<p class="lead">Embedded chunks are stored in a pluggable vector database. Two open-source options run locally for sovereign deployments; a managed option is available for cloud.</p>
<table><thead><tr><th>Provider</th><th>Type</th><th>Notes</th></tr></thead><tbody>
<tr><td>Weaviate</td><td>Open-source</td><td>Default; runs in Docker, data on disk</td></tr>
<tr><td>Qdrant</td><td>Open-source</td><td>Self-hosted alternative</td></tr>
<tr><td>Pinecone</td><td>Managed</td><td>Cloud, fully hosted</td></tr>
</tbody></table>
<h2>Configuration</h2>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">llm:
  vector_database:
    provider: "weaviate"   # weaviate | qdrant | pinecone
    type: "http"
    http_host: "weaviate"</code></pre>
</div>
<div class="callout callout-info"><div class="callout-title">Sovereign default</div><p>Weaviate ships in the Compose sovereign profile, keeping all vector data on the host.</p></div>
`);

_cap("agents","Agent Runtime","A tool-using agentic loop for automated DPI workflows.",`
<p class="lead">The agent runtime lets an LLM call built-in DPI tools autonomously and iterate until it reaches a final answer &mdash; the backbone of use cases like eligibility checking, document Q&amp;A, and external registry lookups.</p>
<h2>Built-in tools</h2>
<table><thead><tr><th>Tool</th><th>Action</th></tr></thead><tbody>
<tr><td><code>search_documents</code></td><td>RAG retrieval — query the vector knowledge base</td></tr>
<tr><td><code>translate_text</code></td><td>Translate text to any of 100+ languages</td></tr>
<tr><td><code>extract_fields</code></td><td>JSON Schema-constrained field extraction from text</td></tr>
<tr><td><code>http_request</code></td><td>Call any external API (NIN, BVN, registry, webhook)</td></tr>
</tbody></table>
<h2>How it works</h2>
<div class="steps">
  <div class="step"><h3>Plan</h3><p>The LLM reads the conversation and decides which tool to call.</p></div>
  <div class="step"><h3>Act</h3><p>The middleware executes the tool and returns results to the model.</p></div>
  <div class="step"><h3>Iterate</h3><p>The model calls more tools or returns a final answer. Capped at 10 iterations.</p></div>
</div>
<h2>Run an agent</h2>
<div class="code-group">
<pre data-lang="cURL"><code class="language-bash">curl -X POST http://localhost:8000/api/v1/agent/run \\
  -H "Authorization: Bearer &lt;token&gt;" -H "Content-Type: application/json" \\
  -d '{
    "messages":[{"role":"user","content":"Search the docs for NIN eligibility and extract the age requirement"}],
    "provider":"anthropic",
    "tools":["search_documents","extract_fields"]
  }'</code></pre>
</div>
<div class="callout callout-info"><div class="callout-title">Provider support</div><p><strong>anthropic</strong> and <strong>openai-compatible providers</strong> (openai, groq) run the full iterative loop. <strong>gemini</strong> and <strong>ollama</strong> run single-shot with tool context injected in the system prompt.</p></div>
<p>Discover registered tools: <code>GET /api/v1/agent/tools</code>. Full reference: <a href="#/api-agent">Agent API</a>.</p>
`);

_cap("workflows","Workflow Orchestration","Named, reusable multi-step pipelines that chain services.",`
<p class="lead">Workflows chain capabilities into named, reusable pipelines &mdash; for example STT &rarr; translate &rarr; extract &rarr; store &rarr; notify. Steps pass outputs to later steps and independent steps can run concurrently.</p>
<h2>Workflow DSL</h2>
<div class="code-group">
<pre data-lang="yaml"><code class="language-yaml">name: document_onboarding
steps:
  - id: ocr
    type: document_ingest
    input: "{{file}}"
    collection: "onboarding_docs"
  - id: extract
    type: chat
    provider: anthropic
    prompt: "Extract name, date_of_birth, ID from: {{ocr.text}}"
  - id: translate
    type: translate
    input: "{{extract.output}}"
    target_language: "{{request.language}}"</code></pre>
</div>
<h2>Run</h2>
<div class="code-group">
<pre data-lang="bash"><code class="language-bash">POST /api/v1/workflow/run
{ "workflow": "document_onboarding", "inputs": { "file": "&lt;base64&gt;", "language": "fr" } }</code></pre>
</div>
<p>Webhook outputs (HMAC-signed, retried) let workflows drive event-driven integrations. See the <a href="#/roadmap">Roadmap</a>.</p>
`);

_cap("human-in-the-loop","Human-in-the-Loop","A review queue that holds low-confidence outputs for human approval.",`
<p class="lead">For high-assurance public services, outputs above a confidence threshold are auto-approved while low-confidence outputs are held in a review queue for a human to approve, edit, or reject before release.</p>
<h2>Review API</h2>
<table><thead><tr><th>Method</th><th>Path</th><th>Description</th></tr></thead><tbody>
<tr><td><span class="badge get">GET</span></td><td><code>/v1/hitl/pending</code></td><td>List pending reviews (admin)</td></tr>
<tr><td><span class="badge get">GET</span></td><td><code>/v1/hitl/{id}</code></td><td>Get a review item</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/v1/hitl/{id}/approve</code></td><td>Approve, with optional edit</td></tr>
<tr><td><span class="badge post">POST</span></td><td><code>/v1/hitl/{id}/reject</code></td><td>Reject with reason</td></tr>
</tbody></table>
<h2>Confidence scoring</h2>
<ul>
  <li><strong>Extraction</strong> &mdash; all required fields populated.</li>
  <li><strong>RAG answers</strong> &mdash; similarity score of the top retrieved chunk.</li>
  <li>Threshold is configurable per workflow step.</li>
</ul>
<div class="callout callout-warn"><div class="callout-title">Roadmap</div><p>Human-in-the-loop builds on workflow orchestration. See the <a href="#/roadmap">Roadmap</a>.</p></div>
`);
