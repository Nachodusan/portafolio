// =========================================================================
// i18n — Sistema de traducción ES/EN con persistencia en localStorage
// =========================================================================

const dict = {
  es: {
    'nav.capabilities':  'Capacidades',
    'nav.mobile':        'Móviles',
    'nav.work':          'Trabajo',
    'nav.contact':       'Contacto',
    'nav.cv':            'CV',
    'nav.menu':          'Abrir menú',
    'nav.lang':          'EN',
    'nav.lang.aria':     'Cambiar idioma a inglés',

    'menu.home':         'Inicio',

    'hero.meta':         'Disponible · Rol remoto · Argentina | Chile',
    'hero.bio.lbl':      '[ 01 — Quién soy ]',
    'hero.bio.text':     'Desarrollador full stack: construyo aplicaciones completas en web, móvil y backend, y les sumo IA de forma práctica. Estudio Ingeniería en Informática en la UBA y completé el bootcamp de desarrollo web de TripleTen. Me importa entregar software probado —tests automatizados, métricas medidas y documentación clara— y busco un rol remoto donde aportar a un equipo y seguir creciendo.',
    'hero.bio.name':     '— Ignacio Duque Sandoval',
    'hero.cta.line1':    'Iniciar',
    'hero.cta.line2':    'conversación',
    'hero.scroll':       'scroll',
    'hero.badge.aria':   'Gafete 3D arrastrable',

    'cap.label':         'Capacidades',
    'cap.title.a':       'Web, móvil y backend:',
    'cap.title.b':       'con IA aplicada.',
    'cap.lead':          'Aplicaciones completas, de la interfaz al servidor, con IA sumada donde resuelve un problema real. Y software probado: tests automatizados, métricas medidas y documentación clara.',
    'cap.1.title.a':     'Web y',
    'cap.1.title.b':     'backend.',
    'cap.1.desc':        'Interfaces en React y APIs en Node.js y Python sobre PostgreSQL, desplegadas en servidores Linux propios o en AWS. De la base de datos a la pantalla.',
    'cap.2.title.a':     'Apps',
    'cap.2.title.b':     'móviles.',
    'cap.2.desc':        'Apps nativas para iOS y Android en SwiftUI y Jetpack Compose: funcionan sin conexión, sincronizan sin duplicar y pueden transcribir voz o correr un modelo en el teléfono.',
    'cap.3.title.a':     'IA',
    'cap.3.title.b':     'aplicada.',
    'cap.3.desc':        'IA sumada de forma práctica a productos reales: RAG que se abstiene si no encuentra respaldo, servidores MCP para agentes de código y modelos locales cuando los datos no pueden salir de la máquina.',
    'cap.4.title.a':     'Software',
    'cap.4.title.b':     'probado.',
    'cap.4.desc':        'Tests automatizados, CI/CD y métricas medidas: aciertos, latencia, costo y falsas alarmas. Incluye revisar la seguridad del código que escribe una IA.',

    'mobile.label':      'Móviles · Ingeniería',
    'mobile.title.a':    'Hecho para',
    'mobile.title.b':    'cada pantalla.',
    'mobile.lead.html':  'Apps nativas para <strong>iOS &amp; Android</strong> en SwiftUI y Jetpack Compose, y Flutter cuando conviene una sola base de código.',
    'mobile.feat1.h':    'Voz en el teléfono',
    'mobile.feat1.p':    'Transcripción en el dispositivo: el audio no sale del teléfono.',
    'mobile.feat2.h':    'Sincronización sin duplicar',
    'mobile.feat2.p':    'Cola de envíos que se pone al día cuando vuelve la conexión.',
    'mobile.feat3.h':    'Modo Offline',
    'mobile.feat3.p':    'Funcionalidad continua sin conexión a internet.',
    'mobile.feat4.h':    'IA en el dispositivo',
    'mobile.feat4.p':    'Un LLM corriendo en un iPhone 16: 66 tok/s sostenidos.',
    'mobile.drag':       'Arrastra el dispositivo',
    'phone.app.profile': 'Perfil',
    'phone.app.projects':'Proyectos',
    'phone.app.contact': 'Contacto',
    'phone.profile.title':'Perfil Dusan',
    'phone.projects.title':'Proyectos',
    'phone.commits.title':'Commits',
    'phone.contact.title':'Contacto',
    'phone.chat.greet':  '¡Hola! Soy Ignacio. ¿Qué te gustaría saber sobre mis habilidades de desarrollo?',
    'phone.chat.opt1':   '¿Cuál es tu stack preferido?',
    'phone.chat.opt2':   '¿Qué proyectos buscas?',
    'phone.chat.opt3':   '¿Estás disponible?',
    'phone.chat.ans.fav':   'En producción uso React en el front, Node.js con Fastify o Python con FastAPI en el backend, y PostgreSQL como base de datos. En móvil trabajo nativo, con SwiftUI y Jetpack Compose.',
    'phone.chat.ans.projs': 'Busco un rol remoto donde aportar a un equipo: aplicaciones web y móviles completas, y productos que sumen IA de forma práctica, como RAG, servidores MCP o modelos locales.',
    'phone.chat.ans.avail': '¡Sí, estoy disponible! Busco un rol remoto y también converso sobre proyectos freelance. Escríbeme a nachodusan@gmail.com o usa el formulario aquí.',
    'phone.proj.1.h':    '🛡️ Secreview',
    'phone.proj.1.p':    'Seguridad MCP para el código que escribe una IA.',
    'phone.proj.2.h':    '🗄️ sql-agent',
    'phone.proj.2.p':    'Servidor MCP que consulta bases SQL.',
    'phone.proj.3.h':    '🎙️ Bitácora',
    'phone.proj.3.p':    'Diario por voz iOS/Android para la terapia.',
    'phone.proj.4.h':    '📚 Tutor IA',
    'phone.proj.4.p':    'RAG con abstención sobre material oficial.',
    'phone.chart.lbl':   'Contribuciones',
    'phone.form.name':   'Nombre',
    'phone.form.email':  'Email',
    'phone.form.msg':    'Mensaje',
    'phone.form.name.ph':'Tu nombre',
    'phone.form.email.ph':'correo@ejemplo.com',
    'phone.form.msg.ph': 'Mensaje...',
    'phone.form.btn':    'Componer Email',

    'work.label':        'Trabajo Seleccionado · 2024–2026',
    'work.title.a':      'Trabajo',
    'work.title.b':      'seleccionado.',
    'work.lead':         'Nueve proyectos propios, de servidores MCP a apps nativas, con sus números a la vista: tests, latencia, aciertos y costo.',
    'work.morebtn':      'Ver más en GitHub',
    'work.cta':          'Ver en GitHub',
    'work.cta.site':     'Ver sitio',

    'work.p1.tag':       'Proyecto principal · Seguridad · Servidor MCP',
    'work.p1.title':     'Secreview — Seguridad para el código que escribe una IA, antes del commit',
    'work.p1.b1':        'Servidor MCP que revisa el código que escribe un agente (Claude Code, Cursor) antes del commit y le devuelve cada vulnerabilidad con su CWE, línea, parche y confianza, para que se corrija sola.',
    'work.p1.b2':        'Corre 100 % local, sin enviar el código afuera y sin telemetría: combina reglas de Semgrep con un modelo local vía Ollama.',
    'work.p1.b3':        'Responde en 0,36 s con las reglas (review_diff) y después confirma cada hallazgo con el modelo local (review_status).',
    'work.p1.b4':        'Se conecta con Claude Code, Cursor y cualquier programa compatible con MCP; como GitHub Action revisa cada pull request. Se instala con un comando.',
    'work.p1.b5':        'Publicado en prueba abierta (dic. 2026): código a la vista en GitHub, uso gratuito y sitio propio en intheboxes.shop. Más de 2.000 tests, 1.200 de ellos públicos.',
    'work.p1.b6':        'En desarrollo: auditor de las herramientas MCP que lee el agente (tool poisoning, rug pull), con 0,51 % de falsas alarmas sobre 1.187 herramientas reales no vistas, medido con criterios fijados antes y conjuntos de prueba ciegos.',
    'work.p1.cta.gh':    'GitHub · Nachodusan/secreview',
    'work.p1.cta.site':  'Sitio · intheboxes.shop',

    'work.p2.tag':       'Servidor MCP + evaluación',
    'work.p2.title':     'sql-agent — Consulta bases SQL en lenguaje natural y mide si sus respuestas son correctas',
    'work.p2.b1':        'Servidor MCP que responde preguntas en lenguaje natural sobre SQLite y PostgreSQL en sólo lectura. Publicado en PyPI y en el registro oficial de MCP; se integra con Claude Code, Claude Desktop y Cursor.',
    'work.p2.b2':        'Evaluador propio que ejecuta el SQL del agente y compara las filas contra una referencia escrita a mano: 17 de 30 aciertos por US$ 0,07 con DeepSeek-V3.',
    'work.p2.b3':        '11 de los 13 errores eran SQL válido con resultados incorrectos: la respuesta se lee bien y el número está mal. Por eso se comparan filas y no texto.',
    'work.p2.b4':        'Separa el SQL que realmente se ejecutó del que el modelo dice haber corrido, con traza de latencia y costo por paso. 129 tests y CI/CD con GitHub Actions.',

    'work.p3.tag':       'Evaluación de agentes',
    'work.p3.title':     'agent-evals — Verificar qué hizo el agente, no sólo qué respondió',
    'work.p3.b1':        'Framework en Python que verifica paso a paso la trayectoria de un agente de IA: qué herramientas llamó, en qué orden y de qué errores se recuperó. La respuesta final es sólo una de las comprobaciones.',
    'work.p3.b2':        'Un caso pasa si pasaron todos los intentos; lo intermedio se reporta como inestable. Sin dependencias en el núcleo, 30 tests.',

    'work.p4.tag':       'App móvil + IA',
    'work.p4.title':     'Bitácora — Diario por voz con IA para acompañar la terapia',
    'work.p4.b1':        'Apps nativas en SwiftUI y Jetpack Compose que transcriben la voz en el teléfono, funcionan sin conexión y sincronizan sin duplicar.',
    'work.p4.b2':        'Backend en Fastify + PostgreSQL desplegado en un servidor Ubuntu propio, con una instancia aislada por cliente y control del gasto en IA.',
    'work.p4.b3':        'Genera un informe mensual para el psicólogo, con cada dato respaldado por citas literales del paciente.',
    'work.p4.b4':        'Memoria de largo plazo con pgvector y 268 tests automatizados (151 backend, 96 iOS, 21 Android).',

    'work.p5.tag':       'RAG · Educación',
    'work.p5.title':     'Tutor IA — Asistente de estudio sobre el material oficial del Mineduc',
    'work.p5.b1':        'Responde a partir del texto del estudiante y de la guía docente, y se abstiene si no encuentra respaldo, para no inventar.',
    'work.p5.b2':        'Calidad medida: encuentra el fragmento correcto el 88 % de las veces entre ~38.000 fragmentos de 35 asignaturas.',
    'work.p5.b3':        'Recuperación híbrida (densa + léxica + RRF) con reranker como filtro de abstención, y verificación por oración contra alucinaciones en el chat real.',

    'work.p6.tag':       'Benchmark',
    'work.p6.title':     'vector-db-bench — Qdrant vs. pgvector vs. Chroma a igual recall',
    'work.p6.b1':        'Compara bases vectoriales a recall igualado en vez de con los valores por defecto de cada una: 41.896 fragmentos con BGE-M3 e índices HNSW idénticos.',
    'work.p6.b2':        'Qdrant resulta 3,4× más rápido que pgvector a recall 0,99; a 0,90 la diferencia es de sólo 40 %. Chroma queda fuera de la tabla, con el motivo documentado.',

    'work.p7.tag':       'IA en el dispositivo',
    'work.p7.title':     'tinyllm-ios — Un LLM corriendo en un iPhone 16 con MLX Swift',
    'work.p7.b1':        'Qwen2.5-0.5B en 4 bits sobre un iPhone 16: 109 tok/s al inicio y 66 sostenidos en 150 corridas seguidas.',
    'work.p7.b2':        'Mide el rendimiento que el teléfono realmente sostiene cuando se calienta, no sólo la primera generación. 19 tests.',

    'work.p8.tag':       'IA conversacional local',
    'work.p8.title':     'IA Rioplatense — Chat por voz con Llama 3.1, 100 % local en Apple Silicon',
    'work.p8.b1':        'Llama 3.1 8B vía MLX con recuperación BM25 y Piper TTS, de punta a punta en Apple Silicon y sin APIs en la nube. La voz arranca en ~1 s.',
    'work.p8.b2':        'Post-procesador léxico de 150+ reglas que garantiza voseo y vocabulario rioplatense donde el modelo solo no llega.',

    'work.p9.tag':       'Datos · Pronóstico',
    'work.p9.title':     'Módulo Pronto — Pronóstico y reposición para tiendas',
    'work.p9.b1':        'Pronostica la demanda de una tienda y sugiere cuánto reponer, con un modelo por cuantiles en LightGBM y explicaciones SHAP.',
    'work.p9.b2':        'API en FastAPI desplegada en AWS Lambda y aplicación en Streamlit.',
    'work.p9.b3':        'En simulación con datos públicos: −66 % de merma y −21 % de costo, con algo más de venta perdida.',

    'contact.label':     'Construyamos algo',
    'contact.lead':      '¿Tienes un proyecto en mente o simplemente quieres conectar? Mi bandeja de entrada siempre está abierta para nuevas oportunidades.',
    'contact.cta.line1': 'Iniciar',
    'contact.cta.line2': 'proyecto',
    'contact.cta.aria':  'Iniciar proyecto por WhatsApp',

    'foot.copy':         '© 2026 — Ignacio Duque Sandoval',
    'foot.built':        'Built in Chile · Argentina · dusan.codes',
    'foot.top':          'Volver arriba ↑',

    'modal.title':       'Enviar mensaje',
    'modal.name':        'Tu nombre',
    'modal.email':       'Tu email',
    'modal.msg':         'Cuéntame sobre tu proyecto…',
    'modal.direct':      'Email Directo',
    'modal.send':        'Enviar',
    'modal.close.aria':  'Cerrar',

    'wa.aria':           'WhatsApp',
  },

  en: {
    'nav.capabilities':  'Capabilities',
    'nav.mobile':        'Mobile',
    'nav.work':          'Work',
    'nav.contact':       'Contact',
    'nav.cv':            'CV',
    'nav.menu':          'Open menu',
    'nav.lang':          'ES',
    'nav.lang.aria':     'Switch language to Spanish',

    'menu.home':         'Home',

    'hero.meta':         'Available · Remote role · Argentina | Chile',
    'hero.bio.lbl':      '[ 01 — Who I am ]',
    'hero.bio.text':     'Full stack developer: I build complete applications across web, mobile and backend, and add AI to them in practical ways. I study Computer Engineering at the University of Buenos Aires and completed TripleTen’s web development bootcamp. I care about shipping tested software — automated tests, measured metrics and clear documentation — and I am looking for a remote role where I can contribute to a team and keep growing.',
    'hero.bio.name':     '— Ignacio Duque Sandoval',
    'hero.cta.line1':    'Start a',
    'hero.cta.line2':    'conversation',
    'hero.scroll':       'scroll',
    'hero.badge.aria':   'Draggable 3D badge',

    'cap.label':         'Capabilities',
    'cap.title.a':       'Web, mobile and backend:',
    'cap.title.b':       'with applied AI.',
    'cap.lead':          'Complete applications, from the interface to the server, with AI added where it solves a real problem. And tested software: automated tests, measured metrics and clear documentation.',
    'cap.1.title.a':     'Web and',
    'cap.1.title.b':     'backend.',
    'cap.1.desc':        'React interfaces and Node.js and Python APIs on PostgreSQL, deployed to my own Linux servers or to AWS. From the database to the screen.',
    'cap.2.title.a':     'Mobile',
    'cap.2.title.b':     'apps.',
    'cap.2.desc':        'Native iOS and Android apps in SwiftUI and Jetpack Compose: they work offline, sync without duplicating, and can transcribe voice or run a model on the phone.',
    'cap.3.title.a':     'Applied',
    'cap.3.title.b':     'AI.',
    'cap.3.desc':        'AI added in practical ways to real products: RAG that abstains when it finds no support, MCP servers for coding agents, and local models when the data cannot leave the machine.',
    'cap.4.title.a':     'Tested',
    'cap.4.title.b':     'software.',
    'cap.4.desc':        'Automated tests, CI/CD and measured metrics: accuracy, latency, cost and false alarms. That includes reviewing the security of AI-written code.',

    'mobile.label':      'Mobile · Engineering',
    'mobile.title.a':    'Built for',
    'mobile.title.b':    'every screen.',
    'mobile.lead.html':  'Native apps for <strong>iOS &amp; Android</strong> in SwiftUI and Jetpack Compose, and Flutter when a single codebase makes sense.',
    'mobile.feat1.h':    'On-device voice',
    'mobile.feat1.p':    'Transcription on the device: the audio never leaves the phone.',
    'mobile.feat2.h':    'Sync without duplicates',
    'mobile.feat2.p':    'A send queue that catches up when the connection returns.',
    'mobile.feat3.h':    'Offline Mode',
    'mobile.feat3.p':    'Uninterrupted functionality without internet.',
    'mobile.feat4.h':    'On-device AI',
    'mobile.feat4.p':    'An LLM running on an iPhone 16: 66 tok/s sustained.',
    'mobile.drag':       'Drag the device',
    'phone.app.profile': 'Profile',
    'phone.app.projects':'Projects',
    'phone.app.contact': 'Contact',
    'phone.profile.title':'Dusan Profile',
    'phone.projects.title':'Projects',
    'phone.commits.title':'Commits',
    'phone.contact.title':'Contact',
    'phone.chat.greet':  'Hi! I\'m Ignacio. What would you like to know about my dev work?',
    'phone.chat.opt1':   'What\'s your preferred stack?',
    'phone.chat.opt2':   'What projects are you looking for?',
    'phone.chat.opt3':   'Are you available?',
    'phone.chat.ans.fav':   'In production I use React on the front end, Node.js with Fastify or Python with FastAPI on the backend, and PostgreSQL as the database. On mobile I work natively, with SwiftUI and Jetpack Compose.',
    'phone.chat.ans.projs': 'I am looking for a remote role where I can contribute to a team: complete web and mobile applications, and products that add AI in practical ways, such as RAG, MCP servers or local models.',
    'phone.chat.ans.avail': 'Yes, I am available! I am looking for a remote role and I am also open to freelance projects. Write to me at nachodusan@gmail.com or use the form here.',
    'phone.proj.1.h':    '🛡️ Secreview',
    'phone.proj.1.p':    'MCP security for AI-written code.',
    'phone.proj.2.h':    '🗄️ sql-agent',
    'phone.proj.2.p':    'MCP server that queries SQL databases.',
    'phone.proj.3.h':    '🎙️ Bitácora',
    'phone.proj.3.p':    'iOS/Android voice journal for therapy.',
    'phone.proj.4.h':    '📚 Tutor IA',
    'phone.proj.4.p':    'RAG with abstention over official material.',
    'phone.chart.lbl':   'Contributions',
    'phone.form.name':   'Name',
    'phone.form.email':  'Email',
    'phone.form.msg':    'Message',
    'phone.form.name.ph':'Your name',
    'phone.form.email.ph':'email@example.com',
    'phone.form.msg.ph': 'Message...',
    'phone.form.btn':    'Compose Email',

    'work.label':        'Selected Work · 2024–2026',
    'work.title.a':      'Selected',
    'work.title.b':      'work.',
    'work.lead':         'Nine projects of my own, from MCP servers to native apps, with their numbers in plain sight: tests, latency, accuracy and cost.',
    'work.morebtn':      'See more on GitHub',
    'work.cta':          'View on GitHub',
    'work.cta.site':     'Visit site',

    'work.p1.tag':       'Main project · Security · MCP server',
    'work.p1.title':     'Secreview — Security for AI-written code, before the commit',
    'work.p1.b1':        'An MCP server that reviews the code an agent writes (Claude Code, Cursor) before the commit and hands each vulnerability back with its CWE, line, patch and confidence, so the agent can fix it on its own.',
    'work.p1.b2':        'Runs 100% locally, never sending the code out and with no telemetry: it combines Semgrep rules with a local model via Ollama.',
    'work.p1.b3':        'Answers in 0.36 s with the rules (review_diff) and then confirms each finding with the local model (review_status).',
    'work.p1.b4':        'Plugs into Claude Code, Cursor and any MCP-compatible program; as a GitHub Action it reviews every pull request. Installs with one command.',
    'work.p1.b5':        'Released as an open trial (Dec 2026): source available on GitHub, free to use, with its own site at intheboxes.shop. Over 2,000 tests, 1,200 of them public.',
    'work.p1.b6':        'In development: an auditor for the MCP tools the agent reads (tool poisoning, rug pull), with 0.51% false alarms over 1,187 unseen real tools, measured with criteria fixed in advance and blind test sets.',
    'work.p1.cta.gh':    'GitHub · Nachodusan/secreview',
    'work.p1.cta.site':  'Site · intheboxes.shop',

    'work.p2.tag':       'MCP server + evaluation',
    'work.p2.title':     'sql-agent — Queries SQL databases in natural language and measures whether its answers are right',
    'work.p2.b1':        'An MCP server that answers natural-language questions over SQLite and PostgreSQL, read-only. Published on PyPI and in the official MCP registry; it plugs into Claude Code, Claude Desktop and Cursor.',
    'work.p2.b2':        'Its own evaluator runs the agent’s SQL and compares the rows against a hand-written reference: 17 of 30 correct for US$ 0.07 with DeepSeek-V3.',
    'work.p2.b3':        '11 of the 13 errors were valid SQL with wrong results: the answer reads fine and the number is off. That is why it compares rows rather than text.',
    'work.p2.b4':        'It separates the SQL that actually ran from the SQL the model claims to have run, with a latency and cost trace per step. 129 tests and CI/CD with GitHub Actions.',

    'work.p3.tag':       'Agent evaluation',
    'work.p3.title':     'agent-evals — Check what the agent did, not just what it answered',
    'work.p3.b1':        'A Python framework that checks an AI agent’s trajectory step by step: which tools it called, in what order, and which errors it recovered from. The final answer is only one of the checks.',
    'work.p3.b2':        'A case passes only if every attempt passed; anything in between is reported as flaky. Zero dependencies in the core, 30 tests.',

    'work.p4.tag':       'Mobile app + AI',
    'work.p4.title':     'Bitácora — AI voice journal to support therapy',
    'work.p4.b1':        'Native SwiftUI and Jetpack Compose apps that transcribe voice on the phone, work offline and sync without duplicating.',
    'work.p4.b2':        'Fastify + PostgreSQL backend deployed on my own Ubuntu server, with an isolated instance per client and AI spend control.',
    'work.p4.b3':        'Generates a monthly report for the psychologist, with every data point backed by literal quotes from the patient.',
    'work.p4.b4':        'Long-term memory with pgvector and 268 automated tests (151 backend, 96 iOS, 21 Android).',

    'work.p5.tag':       'RAG · Education',
    'work.p5.title':     'Tutor IA — Study assistant grounded in official Mineduc coursebooks',
    'work.p5.b1':        'Answers from the student’s textbook and the teacher’s guide, and abstains when it finds no support, so it does not make things up.',
    'work.p5.b2':        'Measured quality: it finds the right passage 88% of the time among ~38,000 passages across 35 subjects.',
    'work.p5.b3':        'Hybrid retrieval (dense + lexical + RRF) with a reranker as the abstention filter, and per-sentence verification against hallucination in the live chat.',

    'work.p6.tag':       'Benchmark',
    'work.p6.title':     'vector-db-bench — Qdrant vs. pgvector vs. Chroma at equal recall',
    'work.p6.b1':        'Compares vector databases at matched recall rather than at each one’s defaults: 41,896 passages with BGE-M3 and identical HNSW indexes.',
    'work.p6.b2':        'Qdrant comes out 3.4× faster than pgvector at recall 0.99; at 0.90 the gap is only 40%. Chroma is left out of the table, with the reason documented.',

    'work.p7.tag':       'On-device AI',
    'work.p7.title':     'tinyllm-ios — An LLM running on an iPhone 16 with MLX Swift',
    'work.p7.b1':        'Qwen2.5-0.5B at 4-bit on an iPhone 16: 109 tok/s at the start and 66 sustained over 150 back-to-back runs.',
    'work.p7.b2':        'It measures the throughput the phone actually sustains once it warms up, not just the first generation. 19 tests.',

    'work.p8.tag':       'Local conversational AI',
    'work.p8.title':     'IA Rioplatense — Voice chat with Llama 3.1, 100% local on Apple Silicon',
    'work.p8.b1':        'Llama 3.1 8B via MLX with BM25 retrieval and Piper TTS, end-to-end on Apple Silicon with no cloud APIs. The voice starts in ~1 s.',
    'work.p8.b2':        'A 150+ rule lexical post-processor guarantees voseo and Rioplatense vocabulary where the model alone falls short.',

    'work.p9.tag':       'Data · Forecasting',
    'work.p9.title':     'Módulo Pronto — Demand forecasting and replenishment for stores',
    'work.p9.b1':        'Forecasts a store’s demand and suggests how much to restock, with a quantile model in LightGBM and SHAP explanations.',
    'work.p9.b2':        'FastAPI API deployed on AWS Lambda, and a Streamlit app.',
    'work.p9.b3':        'In simulation with public data: −66% waste and −21% cost, with somewhat more lost sales.',

    'contact.label':     'Let\'s build',
    'contact.lead':      'Got a project in mind or just want to connect? My inbox is always open for new opportunities.',
    'contact.cta.line1': 'Start',
    'contact.cta.line2': 'project',
    'contact.cta.aria':  'Start project via WhatsApp',

    'foot.copy':         '© 2026 — Ignacio Duque Sandoval',
    'foot.built':        'Built in Chile · Argentina · dusan.codes',
    'foot.top':          'Back to top ↑',

    'modal.title':       'Send message',
    'modal.name':        'Your name',
    'modal.email':       'Your email',
    'modal.msg':         'Tell me about your project…',
    'modal.direct':      'Direct Email',
    'modal.send':        'Send',
    'modal.close.aria':  'Close',

    'wa.aria':           'WhatsApp',
  },
};

const LS_KEY = 'dusan.lang';

function detectInitialLang() {
  const stored = localStorage.getItem(LS_KEY);
  if (stored === 'es' || stored === 'en') return stored;
  const nav = (navigator.language || 'es').toLowerCase();
  return nav.startsWith('en') ? 'en' : 'es';
}

function applyLang(lang) {
  const t = dict[lang] || dict.es;

  // Text content (default behaviour)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // innerHTML (for keys ending in .html)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Attributes: data-i18n-attr="aria-label:key|placeholder:key"
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const spec = el.getAttribute('data-i18n-attr');
    spec.split('|').forEach(pair => {
      const [attr, key] = pair.split(':').map(s => s.trim());
      if (attr && key && t[key] !== undefined) el.setAttribute(attr, t[key]);
    });
  });

  // Update <html lang>
  document.documentElement.lang = lang;
  localStorage.setItem(LS_KEY, lang);

  // Update toggle button visible text/aria (always shows the OPPOSITE language as the action)
  const btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.textContent = t['nav.lang'];
    btn.setAttribute('aria-label', t['nav.lang.aria']);
    btn.dataset.lang = lang;
  }

  // Refresh Lucide icons if any text replacement nuked an <i>
  if (window.lucide) window.lucide.createIcons();
}

function toggleLang() {
  const current = (document.documentElement.lang === 'en') ? 'en' : 'es';
  const next = current === 'es' ? 'en' : 'es';
  applyLang(next);
}

// Boot
document.addEventListener('DOMContentLoaded', () => {
  applyLang(detectInitialLang());
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.addEventListener('click', toggleLang);
});

// Expose for manual debug
window.setLang = applyLang;
