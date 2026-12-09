<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Diente de León (Taraxacum officinale) — Guía Botánica y Medicinal</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #FAFDF9;
      --surface: #FFFFFF;
      --surface-soft: #F1F7F3;
      --ink: #16221B;
      --ink-muted: #4A5D52;
      --accent: #1B4332;
      --accent-hover: #2D6A4F;
      --gold: #D97706;
      --gold-bg: #FEF3C7;
      --gold-ink: #92400E;
      --border: rgba(27, 67, 50, 0.14);
      --shadow: 0 8px 24px rgba(22, 34, 27, 0.06);
      --radius: 16px;
    }

    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      color: var(--ink);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    h1, h2, .serif {
      font-family: 'Fraunces', Georgia, serif;
      margin: 0;
      line-height: 1.2;
    }
    h3, p { margin: 0; }
    a { color: var(--accent); }
    a:hover { color: var(--accent-hover); }

    .container {
      max-width: 1120px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Header */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 30;
      background: rgba(250, 253, 249, 0.94);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
    }
    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      height: 64px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 700;
      font-size: 1.1rem;
      color: var(--accent);
    }
    .brand-dot {
      width: 12px;
      height: 12px;
      border-radius: 999px;
      background: var(--gold);
      display: inline-block;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
    }
    .nav-links a {
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--ink-muted);
    }
    .nav-links a:hover { color: var(--accent); }

    /* Main layout */
    main {
      padding: 36px 0 64px;
      display: flex;
      flex-direction: column;
      gap: 56px;
    }

    /* Hero */
    .hero {
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      gap: 36px;
      align-items: center;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 5px 12px;
      border-radius: 999px;
      background: var(--gold-bg);
      color: var(--gold-ink);
      font-size: 0.78rem;
      font-weight: 600;
      margin-bottom: 14px;
    }
    .hero h1 {
      font-size: clamp(2rem, 4vw, 3rem);
      color: var(--accent);
      margin-bottom: 16px;
    }
    .hero p {
      font-size: 1.05rem;
      color: var(--ink-muted);
      margin-bottom: 22px;
    }
    .btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .btn-primary, .btn-secondary {
      display: inline-block;
      padding: 11px 20px;
      border-radius: 12px;
      font-size: 0.92rem;
      font-weight: 600;
      text-decoration: none;
      transition: background-color 0.2s, color 0.2s;
    }
    .btn-primary {
      background: var(--accent);
      color: #FFFFFF;
    }
    .btn-primary:hover {
      background: var(--accent-hover);
      color: #FFFFFF;
    }
    .btn-secondary {
      background: var(--surface);
      color: var(--accent);
      border: 1px solid var(--border);
    }
    .btn-secondary:hover { background: var(--surface-soft); }

    /* Figures & Images */
    figure {
      margin: 0;
      border-radius: var(--radius);
      overflow: hidden;
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
    }
    figure img {
      display: block;
      width: 100%;
      max-width: 100%;
      height: 320px;
      object-fit: cover;
    }
    figure.secondary-fig img { height: 260px; }
    figcaption {
      padding: 12px 16px;
      font-size: 0.8rem;
      color: var(--ink-muted);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px;
      background: var(--surface);
    }

    /* Sections */
    .section-block {
      padding-top: 32px;
      border-top: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .section-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
    }
    .section-head-text { max-width: 700px; }
    .section-block h2 {
      font-size: clamp(1.55rem, 2.8vw, 2.1rem);
      color: var(--accent);
      margin-bottom: 8px;
    }
    .section-intro { color: var(--ink-muted); }

    /* Grids & Cards */
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }
    .split-7-5 {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 24px;
      align-items: start;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 20px;
      box-shadow: 0 2px 10px rgba(22, 34, 27, 0.03);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .card h3 {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--accent);
    }
    .card p {
      font-size: 0.92rem;
      color: var(--ink-muted);
    }

    /* Tabs & Filters */
    .tab-group {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .tab-btn {
      cursor: pointer;
      padding: 8px 16px;
      border-radius: 10px;
      border: 1px solid var(--border);
      font-family: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      background: var(--surface);
      color: var(--accent);
      transition: all 0.15s ease;
    }
    .tab-btn:hover { background: var(--surface-soft); }
    .tab-btn.active {
      background: var(--accent);
      color: #FFFFFF;
      border-color: var(--accent);
    }

    /* Table */
    .table-wrap {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      overflow-x: auto;
      box-shadow: 0 2px 10px rgba(22, 34, 27, 0.03);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
      text-align: left;
    }
    thead tr {
      background: var(--accent);
      color: #FFFFFF;
    }
    th, td { padding: 11px 16px; }
    tbody tr { border-top: 1px solid var(--border); }
    tbody tr:nth-child(even) { background: #FAFCFA; }
    .highlight-val { font-weight: 700; color: var(--accent); }

    /* Tags */
    .tag-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .pill {
      display: inline-block;
      align-self: flex-start;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      background: var(--surface-soft);
      color: var(--accent);
    }
    .pill-gold {
      background: var(--gold-bg);
      color: var(--gold-ink);
    }

    /* Warning box */
    .warning-box {
      background: #FFFBEB;
      border: 1px solid #FCD34D;
      border-radius: var(--radius);
      padding: 20px;
    }
    .warning-box h3 {
      font-size: 1rem;
      color: #78350F;
      margin-bottom: 6px;
    }
    .warning-box p {
      font-size: 0.92rem;
      color: #78350F;
    }

    /* Sources */
    .sources-list {
      margin: 0;
      padding-left: 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 0.92rem;
      color: var(--ink-muted);
    }

    .hidden { display: none !important; }

    /* SVG chart */
    .chart-svg {
      width: 100%;
      height: auto;
      display: block;
    }

    footer {
      border-top: 1px solid var(--border);
      padding: 24px 20px;
      text-align: center;
      font-size: 0.82rem;
      color: var(--ink-muted);
    }

    @media (max-width: 860px) {
      .hero, .split-7-5, .grid-2, .grid-3 {
        grid-template-columns: 1fr;
      }
      .nav-links { display: none; }
    }
  </style>
</head>
<body>

  <header class="site-header">
    <div class="container header-inner">
      <a href="#inicio" class="brand">
        <span class="brand-dot"></span>
        <span>Taraxacum officinale</span>
      </a>
      <nav aria-label="Navegación principal" class="nav-links">
        <a href="#caracteristicas">Características</a>
        <a href="#composicion">Composición</a>
        <a href="#usos">Para qué sirve</a>
        <a href="#enfermedades">Salud y enfermedades</a>
        <a href="#fuentes">Fuentes</a>
      </nav>
    </div>
  </header>

  <main id="inicio" class="container">

    <!-- Hero -->
    <section class="hero">
      <div>
        <div class="badge">Familia Asteraceae • Achicoria amarga</div>
        <h1>Diente de León: botánica, nutrientes y usos medicinales</h1>
        <p>
          <em>Taraxacum officinale</em> es una planta herbácea silvestre aprovechada desde la antigüedad en la gastronomía y la fitoterapia tradicional. Sus hojas, flores y raíz concentran vitaminas, minerales, fibra prebiótica y compuestos bioactivos de interés médico.
        </p>
        <div class="btn-row">
          <a href="#composicion" class="btn-primary">Explorar nutrientes</a>
          <a href="#enfermedades" class="btn-secondary">Evidencia en salud</a>
        </div>
      </div>

      <figure>
        <img
          src="https://images.immediate.co.uk/production/volatile/sites/10/2018/02/61078405-281c-4a49-8d1e-2e445fe64960-378bd75.jpg?resize=1366,910"
          data-fallback="https://files.nccih.nih.gov/dandelion-steven-foster-square.jpg"
          alt="Planta real de diente de león (Taraxacum officinale) con flores amarillas y hojas dentadas"
          referrerpolicy="no-referrer"
        />
        <figcaption>
          <span><em>Taraxacum officinale</em> en floración con hojas dentadas características.</span>
          <a href="https://www.gardenersworld.com/plants/taraxacum-officinale/" target="_blank" rel="noopener noreferrer">Foto: Gardeners' World</a>
        </figcaption>
      </figure>
    </section>

    <!-- Sección 1: Características -->
    <section id="caracteristicas" class="section-block">
      <div class="section-head-text">
        <h2>Características botánicas de la planta</h2>
        <p class="section-intro">
          Originaria de Europa y Asia, esta especie perenne se ha naturalizado en regiones templadas de todo el mundo, creciendo en praderas, jardines y bordes de caminos (<a href="https://www.nccih.nih.gov/health/dandelion" target="_blank" rel="noopener noreferrer">NCCIH/NIH</a>; <a href="https://www.salud.mapfre.es/cuerpo-y-mente/naturopatia/diente-de-leon-un-aliado-del-higado-y-el-rinon/" target="_blank" rel="noopener noreferrer">Mapfre Salud</a>).
        </p>
      </div>

      <div class="split-7-5">
        <div class="grid-2">
          <article class="card">
            <h3>Hojas dentadas en roseta</h3>
            <p>
              Sus hojas basales presentan bordes profundamente recortados en lóbulos triangulares, rasgo que da origen al nombre común «diente de león» (<a href="https://www.farmaciasanpablo.com.mx/natural/blog/para-que-sirve-el-diente-de-leon" target="_blank" rel="noopener noreferrer">Farmacia San Pablo</a>).
            </p>
          </article>

          <article class="card">
            <h3>Flores amarillo dorado</h3>
            <p>
              Las flores hermafroditas se agrupan en capítulos solitarios de color amarillo brillante con corolas en lígulas terminadas en cinco pequeños dientes (<a href="https://es.wikipedia.org/wiki/Taraxacum_officinale" target="_blank" rel="noopener noreferrer">Wikipedia</a>).
            </p>
          </article>

          <article class="card">
            <h3>Fruto con vilano</h3>
            <p>
              Al madurar, el capítulo floral forma una esfera blanca de frutos secos llamados aquenios (cipselas) provistos de un largo pico y vilano plumoso que facilita su dispersión por el viento (<a href="https://es.wikipedia.org/wiki/Taraxacum_officinale" target="_blank" rel="noopener noreferrer">Wikipedia</a>).
            </p>
          </article>

          <article class="card">
            <h3>Raíz pivotante y látex</h3>
            <p>
              Desarrolla una raíz profunda y carnosa rica en inulina. Sus tallos huecos contienen una savia lechosa amarga característica de la planta (<a href="https://es.wikipedia.org/wiki/Taraxacum_officinale" target="_blank" rel="noopener noreferrer">Wikipedia</a>).
            </p>
          </article>
        </div>

        <figure class="secondary-fig">
          <img
            src="https://viajeaeden.es/wp-content/uploads/2025/03/aquenios_boton-floral-diente-leon.webp"
            data-fallback="https://files.nccih.nih.gov/dandelion-steven-foster-square.jpg"
            alt="Detalle real del receptáculo y los aquenios con vilano blanco del diente de león"
            referrerpolicy="no-referrer"
          />
          <figcaption>
            <span>Aquenios con vilano listos para dispersarse con el viento.</span>
            <a href="https://viajeaeden.es/habilidades/reconocer-plantas-silvestres-comestibles/diente-de-leon-taraxacum-officinale/" target="_blank" rel="noopener noreferrer">Viaje a Edén</a>
          </figcaption>
        </figure>
      </div>
    </section>

    <!-- Sección 2: ¿Qué contiene la planta? -->
    <section id="composicion" class="section-block">
      <div class="section-head">
        <div class="section-head-text">
          <h2>¿Qué contiene la planta?</h2>
          <p class="section-intro">
            Combina una alta densidad de micronutrientes en sus hojas comestibles con fitoquímicos bioactivos distribuidos en raíz, hojas y flores.
          </p>
        </div>
        <div class="tab-group" role="tablist" aria-label="Vista de composición">
          <button id="btn-nutrientes" type="button" class="tab-btn active">Nutrientes (100 g)</button>
          <button id="btn-fitoquimicos" type="button" class="tab-btn">Compuestos bioactivos</button>
        </div>
      </div>

      <!-- Panel Nutrientes -->
      <div id="panel-nutrientes" class="grid-2">
        <div class="card">
          <h3>Porcentaje del Valor Diario (% VD) por 100 g de hojas crudas</h3>
          <svg class="chart-svg" viewBox="0 0 520 270" role="img" aria-label="Gráfico de barras de porcentaje de valor diario de vitaminas y minerales por 100 gramos de hojas de diente de león">
            <line x1="120" y1="20" x2="120" y2="230" stroke="#D1E0D7" stroke-width="1.5" />
            <line x1="120" y1="230" x2="495" y2="230" stroke="#D1E0D7" stroke-width="1.5" />
            <!-- Grid lines at 10%, 20%, 30%, 40% (scale: 1% = 8.5px) -->
            <line x1="205" y1="20" x2="205" y2="230" stroke="#EEF5F0" stroke-width="1" />
            <line x1="290" y1="20" x2="290" y2="230" stroke="#EEF5F0" stroke-width="1" />
            <line x1="375" y1="20" x2="375" y2="230" stroke="#EEF5F0" stroke-width="1" />
            <line x1="460" y1="20" x2="460" y2="230" stroke="#EEF5F0" stroke-width="1" />

            <!-- Bars -->
            <text x="110" y="42" text-anchor="end" font-size="13" fill="#16221B" font-family="Inter, sans-serif">Vitamina C</text>
            <rect x="120" y="27" width="331.5" height="22" rx="5" fill="#D97706" />
            <text x="459" y="43" font-size="13" font-weight="700" fill="#16221B" font-family="Inter, sans-serif">39%</text>

            <text x="110" y="77" text-anchor="end" font-size="13" fill="#16221B" font-family="Inter, sans-serif">Vitamina E</text>
            <rect x="120" y="62" width="195.5" height="22" rx="5" fill="#F59E0B" />
            <text x="323" y="78" font-size="13" font-weight="700" fill="#16221B" font-family="Inter, sans-serif">23%</text>

            <text x="110" y="112" text-anchor="end" font-size="13" fill="#16221B" font-family="Inter, sans-serif">Hierro</text>
            <rect x="120" y="97" width="144.5" height="22" rx="5" fill="#1B4332" />
            <text x="272" y="113" font-size="13" font-weight="700" fill="#16221B" font-family="Inter, sans-serif">17%</text>

            <text x="110" y="147" text-anchor="end" font-size="13" fill="#16221B" font-family="Inter, sans-serif">Calcio</text>
            <rect x="120" y="132" width="119" height="22" rx="5" fill="#2D6A4F" />
            <text x="247" y="148" font-size="13" font-weight="700" fill="#16221B" font-family="Inter, sans-serif">14%</text>

            <text x="110" y="182" text-anchor="end" font-size="13" fill="#16221B" font-family="Inter, sans-serif">Potasio</text>
            <rect x="120" y="167" width="85" height="22" rx="5" fill="#40916C" />
            <text x="213" y="183" font-size="13" font-weight="700" fill="#16221B" font-family="Inter, sans-serif">10%</text>

            <text x="110" y="217" text-anchor="end" font-size="13" fill="#16221B" font-family="Inter, sans-serif">Magnesio</text>
            <rect x="120" y="202" width="76.5" height="22" rx="5" fill="#52B788" />
            <text x="204" y="218" font-size="13" font-weight="700" fill="#16221B" font-family="Inter, sans-serif">9%</text>

            <text x="120" y="250" text-anchor="middle" font-size="12" fill="#4A5D52" font-family="Inter, sans-serif">0%</text>
            <text x="205" y="250" text-anchor="middle" font-size="12" fill="#4A5D52" font-family="Inter, sans-serif">10%</text>
            <text x="290" y="250" text-anchor="middle" font-size="12" fill="#4A5D52" font-family="Inter, sans-serif">20%</text>
            <text x="375" y="250" text-anchor="middle" font-size="12" fill="#4A5D52" font-family="Inter, sans-serif">30%</text>
            <text x="460" y="250" text-anchor="middle" font-size="12" fill="#4A5D52" font-family="Inter, sans-serif">40%</text>
          </svg>
          <p style="font-size: 0.8rem;">
            Además aporta <strong>649% VD de Vitamina K</strong> y <strong>339% VD de Vitamina A</strong>. Fuente: <a href="https://nutrientoptimiser.com/nutritional-value-dandelion-greens-raw/" target="_blank" rel="noopener noreferrer">Nutrient Optimiser (USDA)</a>.
          </p>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nutriente (100 g hojas)</th>
                <th>Cantidad</th>
                <th>% Valor Diario</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Energía</td><td>45 kcal</td><td>—</td></tr>
              <tr><td>Fibra dietética</td><td>3.5 g</td><td>12%</td></tr>
              <tr><td>Vitamina K</td><td>778.4 µg</td><td class="highlight-val">649%</td></tr>
              <tr><td>Vitamina A</td><td>10,161 UI</td><td class="highlight-val">339%</td></tr>
              <tr><td>Vitamina C</td><td>35.0 mg</td><td>39%</td></tr>
              <tr><td>Vitamina E</td><td>3.4 mg</td><td>23%</td></tr>
              <tr><td>Hierro</td><td>3.1 mg</td><td>17%</td></tr>
              <tr><td>Calcio</td><td>187 mg</td><td>14%</td></tr>
              <tr><td>Potasio</td><td>397 mg</td><td>10%</td></tr>
              <tr><td>Magnesio</td><td>36 mg</td><td>9%</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Panel Fitoquímicos -->
      <div id="panel-fitoquimicos" class="grid-3 hidden">
        <article class="card">
          <span class="pill pill-gold">Principios amargos</span>
          <h3>Sesquiterpenlactonas</h3>
          <p>
            Incluyen taraxacósidos, taraxacólidos y dihidrolactucina. Responsables del sabor amargo que estimula la secreción digestiva y biliar, con actividad antiinflamatoria (<a href="https://es.wikipedia.org/wiki/Taraxacum_officinale" target="_blank" rel="noopener noreferrer">Wikipedia</a>; <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12939864/" target="_blank" rel="noopener noreferrer">PMC12939864</a>).
          </p>
        </article>

        <article class="card">
          <span class="pill">Polifenoles</span>
          <h3>Ácidos fenólicos y flavonoides</h3>
          <p>
            Ácido cicórico, ácido clorogénico, ácido cafeico, quercetina y luteolina. Actúan como antioxidantes frente a radicales libres (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9498421/" target="_blank" rel="noopener noreferrer">PMC9498421</a>; <a href="https://www.bupasalud.com.mx/salud/diente-de-leon-beneficios" target="_blank" rel="noopener noreferrer">Bupa México</a>).
          </p>
        </article>

        <article class="card">
          <span class="pill pill-gold">Raíz (fibra soluble)</span>
          <h3>Inulina (polisacáridos)</h3>
          <p>
            Abundante en la raíz. Funciona como fibra prebiótica que nutre la microbiota intestinal y favorece el tránsito digestivo (<a href="https://www.bupasalud.com.mx/salud/diente-de-leon-beneficios" target="_blank" rel="noopener noreferrer">Bupa México</a>).
          </p>
        </article>

        <article class="card">
          <span class="pill">Lípidos vegetales</span>
          <h3>Triterpenos y esteroles</h3>
          <p>
            Taraxasterol, taraxerol, beta-sitosterol y estigmasterol, investigados por su papel en el metabolismo lipídico y cardiovascular (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9498421/" target="_blank" rel="noopener noreferrer">PMC9498421</a>; <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12939864/" target="_blank" rel="noopener noreferrer">PMC12939864</a>).
          </p>
        </article>

        <article class="card">
          <span class="pill pill-gold">Pigmentos</span>
          <h3>Carotenoides y cumarinas</h3>
          <p>
            Contiene betacaroteno, luteína y zeaxantina (importantes para la salud visual), además de cumarinas con actividad antiinflamatoria (<a href="https://www.urmc.rochester.edu/encyclopedia/content?contenttypeid=76&contentid=11207-1" target="_blank" rel="noopener noreferrer">URMC</a>; <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12939864/" target="_blank" rel="noopener noreferrer">PMC12939864</a>).
          </p>
        </article>
      </div>
    </section>

    <!-- Sección 3: ¿Para qué nos sirve? -->
    <section id="usos" class="section-block">
      <div class="section-head-text">
        <h2>¿Para qué nos sirve? Usos por parte de la planta</h2>
        <p class="section-intro">
          Se aprovecha prácticamente toda la planta tanto en la gastronomía como en preparaciones herbales. Selecciona una parte para ver sus aplicaciones:
        </p>
      </div>

      <div class="card" style="gap: 20px;">
        <div class="tab-group" role="tablist" aria-label="Partes del diente de león">
          <button type="button" data-part="hojas" class="tab-btn part-tab active">Hojas</button>
          <button type="button" data-part="raiz" class="tab-btn part-tab">Raíz</button>
          <button type="button" data-part="flores" class="tab-btn part-tab">Flores</button>
        </div>
        <div id="part-content" class="grid-2"></div>
      </div>
    </section>

    <!-- Sección 4: ¿Cómo nos ayuda a combatir enfermedades? -->
    <section id="enfermedades" class="section-block">
      <div class="section-head">
        <div class="section-head-text">
          <h2>¿Cómo ayuda a combatir enfermedades?</h2>
          <p class="section-intro">
            Mecanismos estudiados en fitoterapia y laboratorio. El <a href="https://www.nccih.nih.gov/health/dandelion" target="_blank" rel="noopener noreferrer">NCCIH (NIH)</a> recuerda que la evidencia clínica concluyente en humanos aún es limitada y su uso no sustituye tratamientos médicos.
          </p>
        </div>
        <div class="tab-group">
          <button type="button" data-filter="all" class="tab-btn health-filter active">Todas</button>
          <button type="button" data-filter="hepatico" class="tab-btn health-filter">Hepático y Digestivo</button>
          <button type="button" data-filter="metabolico" class="tab-btn health-filter">Renal y Metabólico</button>
          <button type="button" data-filter="antioxidante" class="tab-btn health-filter">Antioxidante</button>
        </div>
      </div>

      <div id="health-grid" class="grid-2">
        <article data-category="hepatico" class="card health-card">
          <div class="tag-row">
            <h3>Hígado graso y función biliar</h3>
            <span class="pill">Hepático</span>
          </div>
          <p>
            Sus principios amargos estimulan la producción y flujo de bilis (efecto colerético), facilitando la digestión de las grasas y ayudando a reducir la carga lipídica hepática como complemento en el manejo del hígado graso (<a href="https://www.salud.mapfre.es/cuerpo-y-mente/naturopatia/diente-de-leon-un-aliado-del-higado-y-el-rinon/" target="_blank" rel="noopener noreferrer">Mapfre Salud</a>; <a href="https://www.bupasalud.com.mx/salud/diente-de-leon-beneficios" target="_blank" rel="noopener noreferrer">Bupa México</a>).
          </p>
        </article>

        <article data-category="metabolico" class="card health-card">
          <div class="tag-row">
            <h3>Retención de líquidos y salud renal</h3>
            <span class="pill pill-gold">Renal</span>
          </div>
          <p>
            Las hojas ejercen una acción diurética suave que incrementa la eliminación de agua y sodio a través de la orina, ayudando a aliviar la hinchazón y apoyar la prevención de cálculos renales, mientras su aporte de potasio ayuda a compensar pérdidas (<a href="https://www.salud.mapfre.es/cuerpo-y-mente/naturopatia/diente-de-leon-un-aliado-del-higado-y-el-rinon/" target="_blank" rel="noopener noreferrer">Mapfre Salud</a>; <a href="https://es.wikipedia.org/wiki/Taraxacum_officinale" target="_blank" rel="noopener noreferrer">Wikipedia</a>).
          </p>
        </article>

        <article data-category="hepatico" class="card health-card">
          <div class="tag-row">
            <h3>Estreñimiento e indigestión</h3>
            <span class="pill">Digestivo</span>
          </div>
          <p>
            La inulina de la raíz actúa como prebiótico para la flora intestinal y su fibra mejora la regularidad, mientras los compuestos amargos estimulan el apetito y la digestión gástrica (<a href="https://www.bupasalud.com.mx/salud/diente-de-leon-beneficios" target="_blank" rel="noopener noreferrer">Bupa México</a>; <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9498421/" target="_blank" rel="noopener noreferrer">PMC9498421</a>).
          </p>
        </article>

        <article data-category="metabolico" class="card health-card">
          <div class="tag-row">
            <h3>Control glucémico y síndrome metabólico</h3>
            <span class="pill pill-gold">Metabólico</span>
          </div>
          <p>
            Estudios experimentales indican que el ácido cicórico, las lactonas sesquiterpénicas y los esteroles muestran potencial hipoglucemiante y regulador de lípidos en modelos de síndrome metabólico (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9498421/" target="_blank" rel="noopener noreferrer">PMC9498421</a>; <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12939864/" target="_blank" rel="noopener noreferrer">PMC12939864</a>).
          </p>
        </article>

        <article data-category="antioxidante" class="card health-card" style="grid-column: 1 / -1;">
          <div class="tag-row">
            <h3>Estrés oxidativo e inflamación celular</h3>
            <span class="pill">Antioxidante</span>
          </div>
          <p>
            Estudios preliminares de laboratorio evalúan extractos de diente de león por sus propiedades antioxidantes, antiinflamatorias y antivirales gracias a flavonoides como la quercetina y la luteolina y a las vitaminas C y E, que neutralizan radicales libres y modulan mediadores inflamatorios (<a href="https://www.nccih.nih.gov/health/dandelion" target="_blank" rel="noopener noreferrer">NCCIH/NIH</a>; <a href="https://www.bupasalud.com.mx/salud/diente-de-leon-beneficios" target="_blank" rel="noopener noreferrer">Bupa México</a>).
          </p>
        </article>
      </div>

      <aside class="warning-box">
        <h3>Precauciones y contraindicaciones médicas</h3>
        <p>
          Evitar su consumo terapéutico en casos de <strong>obstrucción de las vías biliares</strong>, <strong>úlceras gástricas</strong> o <strong>alergia a plantas de la familia Asteraceae</strong> (margaritas, ambrosía, caléndula). Puede interactuar con medicamentos <strong>diuréticos, anticoagulantes, antiplaquetarios e hipoglucemiantes</strong>; tampoco hay suficiente evidencia sobre dosis altas durante el embarazo o la lactancia (<a href="https://www.nccih.nih.gov/health/dandelion" target="_blank" rel="noopener noreferrer">NCCIH/NIH</a>; <a href="https://www.salud.mapfre.es/cuerpo-y-mente/naturopatia/diente-de-leon-un-aliado-del-higado-y-el-rinon/" target="_blank" rel="noopener noreferrer">Mapfre Salud</a>).
        </p>
      </aside>
    </section>

    <!-- Sección 5: Fuentes de información -->
    <section id="fuentes" class="section-block">
      <h2>Fuentes de información</h2>
      <ol class="sources-list">
        <li>
          National Center for Complementary and Integrative Health (NCCIH / NIH).
          <a href="https://www.nccih.nih.gov/health/dandelion" target="_blank" rel="noopener noreferrer">Dandelion: Usefulness and Safety</a>.
        </li>
        <li>
          PubMed Central (PMC / NIH).
          <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12939864/" target="_blank" rel="noopener noreferrer">Bioactive Compounds from Dandelion (Taraxacum officinale): Advances in Extraction Techniques and Applications</a>.
        </li>
        <li>
          PubMed Central (PMC / NIH).
          <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9498421/" target="_blank" rel="noopener noreferrer">Dandelion (Taraxacum officinale L.) as a Source of Biologically Active Compounds Supporting the Therapy of Co-Existing Diseases in Metabolic Syndrome</a>.
        </li>
        <li>
          Mapfre Salud.
          <a href="https://www.salud.mapfre.es/cuerpo-y-mente/naturopatia/diente-de-leon-un-aliado-del-higado-y-el-rinon/" target="_blank" rel="noopener noreferrer">Diente de león: para qué sirve y cómo tomarlo</a>.
        </li>
        <li>
          Bupa México.
          <a href="https://www.bupasalud.com.mx/salud/diente-de-leon-beneficios" target="_blank" rel="noopener noreferrer">10 Beneficios del Diente de León para la Salud</a>.
        </li>
        <li>
          Wikipedia, la enciclopedia libre.
          <a href="https://es.wikipedia.org/wiki/Taraxacum_officinale" target="_blank" rel="noopener noreferrer">Taraxacum officinale — Descripción, fitoquímica y usos</a>.
        </li>
        <li>
          Nutrient Optimiser (datos de USDA FoodData Central).
          <a href="https://nutrientoptimiser.com/nutritional-value-dandelion-greens-raw/" target="_blank" rel="noopener noreferrer">Dandelion Greens Nutritional Value And Analysis</a>.
        </li>
      </ol>
    </section>

  </main>

  <footer>
    Contenido informativo basado en literatura botánica y médica verificada. Consulta a un profesional de la salud antes de iniciar suplementos herbales.
  </footer>

  <script>
    // Respaldo automático de imágenes reales si un servidor bloquea la carga
    document.querySelectorAll('img[data-fallback]').forEach((img) => {
      img.addEventListener('error', () => {
        if (img.dataset.fallbackUsed) return;
        img.dataset.fallbackUsed = 'true';
        img.src = img.dataset.fallback;
      });
    });

    // Selector Nutrientes vs Compuestos Bioactivos
    const btnNutrientes = document.getElementById('btn-nutrientes');
    const btnFito = document.getElementById('btn-fitoquimicos');
    const panelNutrientes = document.getElementById('panel-nutrientes');
    const panelFito = document.getElementById('panel-fitoquimicos');

    function setCompView(showNutrientes) {
      if (showNutrientes) {
        panelNutrientes.classList.remove('hidden');
        panelFito.classList.add('hidden');
        btnNutrientes.classList.add('active');
        btnFito.classList.remove('active');
      } else {
        panelNutrientes.classList.add('hidden');
        panelFito.classList.remove('hidden');
        btnFito.classList.add('active');
        btnNutrientes.classList.remove('active');
      }
    }

    btnNutrientes.addEventListener('click', () => setCompView(true));
    btnFito.addEventListener('click', () => setCompView(false));

    // Pestañas de Usos por Parte de la Planta
    const partsData = {
      hojas: {
        title: 'Hojas (tiernas y maduras)',
        usage: 'En la cocina, las hojas tiernas se consumen crudas en ensaladas o salteadas; las maduras tienen un sabor más amargo. En herbolaria se emplean principalmente por su efecto diurético y digestivo.',
        prep: 'Tisana tradicional: 4 a 10 g de hojas secas o frescas en infusión, o mezcladas con raíz (1–2 cucharaditas en 150 ml de agua hirviendo, reposar 15 minutos) según la recomendación estándar alemana citada por Mapfre Salud.'
      },
      raiz: {
        title: 'Raíz (rica en inulina)',
        usage: 'En fitoterapia se utiliza para estimular la función hepática, la producción de bilis y el tránsito intestinal gracias a su contenido de inulina. Tostada y molida sirve tradicionalmente como sustituto del café sin cafeína.',
        prep: 'Decocción o polvo: dosis habitual equivalente a 3–5 g de raíz seca hasta tres veces al día, o hervida en agua caliente durante unos minutos para extraer sus principios activos.'
      },
      flores: {
        title: 'Flores amarillo dorado',
        usage: 'Los pétalos aportan color y un toque suave a ensaladas mixtas. Tradicionalmente se preparan con ellas mermeladas, postres, infusiones suaves y bebidas fermentadas como el llamado vino de verano.',
        prep: 'Uso culinario directo tras lavar las cabezuelas florales, separando los pétalos amarillos de las brácteas verdes más amargas.'
      }
    };

    const partContent = document.getElementById('part-content');
    const partTabs = document.querySelectorAll('.part-tab');

    function renderPart(key) {
      const data = partsData[key];
      partContent.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px;">
          <h3 style="font-size:1.15rem;color:#1B4332;">${data.title}</h3>
          <p style="font-size:0.94rem;color:#4A5D52;">${data.usage}</p>
        </div>
        <div style="padding:16px;border-radius:12px;background:#F1F7F3;border:1px solid rgba(27,67,50,0.14);">
          <p style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#1B4332;margin-bottom:6px;">Forma de preparación habitual</p>
          <p style="font-size:0.9rem;color:#16221B;">${data.prep}</p>
        </div>
      `;
    }

    partTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        partTabs.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderPart(btn.dataset.part);
      });
    });

    renderPart('hojas');

    // Filtro de enfermedades
    const filterButtons = document.querySelectorAll('.health-filter');
    const healthCards = document.querySelectorAll('.health-card');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        healthCards.forEach((card) => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  </script>
</body>
</html>
