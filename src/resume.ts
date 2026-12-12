export type Language = 'es' | 'en'

export const contact = {
  email: 'alvarobeckerruiz@gmail.com',
  phone: '+56 9 6357 6927',
  linkedin: 'https://www.linkedin.com/in/aibecker',
  github: 'https://github.com/AlvaroBecker',
}

export const copy = {
  es: {
    skip: 'Saltar al contenido', nav: 'Secciones del CV', print: 'Imprimir CV',
    light: 'Activar tema claro', dark: 'Activar tema oscuro', language: 'Cambiar a inglés',
    intro: 'Ingeniero en Informática con experiencia en desarrollo de software y gestión de datos, interesado en especializarse en inteligencia artificial y profundizar en arquitectura cloud.',
    experience: 'Experiencia', tech: 'Tecnologías', education: 'Formación', courses: 'Cursos y certificaciones',
    more: 'Más responsabilidades', less: 'Menos detalles', ratings: 'Autoevaluación de competencias',
    degree: 'Ingeniero en Informática', institute: 'Instituto Profesional Duoc UC',
    major: 'Desarrollo y Gestión de Proyectos Informáticos', academic: 'Proyectos académicos',
    course: 'Curso', back: 'Volver al inicio',
  },
  en: {
    skip: 'Skip to content', nav: 'CV sections', print: 'Print CV',
    light: 'Switch to light mode', dark: 'Switch to dark mode', language: 'Switch to Spanish',
    intro: 'Computer engineer with experience in software development and data management, interested in specializing in artificial intelligence and building expertise in cloud architecture.',
    experience: 'Experience', tech: 'Technologies', education: 'Education', courses: 'Courses and certificates',
    more: 'More responsibilities', less: 'Fewer details', ratings: 'Skills self-assessment',
    degree: 'Computer Engineering', institute: 'Duoc UC Professional Institute',
    major: 'Software Development and IT Project Management', academic: 'Academic projects',
    course: 'Course', back: 'Back to top',
  },
}

type Contribution = { client?: string; text: string }
type Job = {
  id: string
  position: string
  employer: string
  period: string
  highlights: Contribution[]
  details: string[]
}

const gisTools = 'Esri ArcGIS Pro, ArcGIS Enterprise, ArcGIS Online, ArcPy, Arcade, TomTom'

export const jobs: Record<Language, Job[]> = {
  es: [
    {
      id: 'delivery', position: 'System Engineer, Delivery Network',
      employer: 'Indra Minsait', period: 'Oct 2024 – Presente',
      highlights: [
        { client: 'Cellnex Francia', text: 'Desarrollé y probé mejoras en Vue.js y TypeScript para actualizar el estado de las fibras ópticas y localizar equipos en un mapa de ArcGIS.' },
        { client: 'ENGIE Perú', text: 'Creé una geodatabase versionada en ArcGIS Pro para migrar datos desde una base relacional. El equipo usa las herramientas de entrenamiento de ArcGIS Enterprise para desarrollar un modelo de IA que cuente plantas en imágenes satelitales.' },
        { client: 'Metrogas', text: 'Participé en la migración de servicios locales a Microsoft Azure. Ayudé a configurar máquinas virtuales y a desplegar aplicaciones web en IIS.' },
        { client: 'IGEA', text: 'Desarrollé un chatbot con FastAPI, Uvicorn, Qdrant y React que utiliza modelos de OpenAI y de la familia Llama.' },
      ],
      details: [
        'Desarrollé y mantuve aplicaciones GIS para Metrogas e IGEA. En Metrogas integré TomTom para seguir en tiempo real los vehículos asignados a órdenes de servicio.',
        'Creé paneles en ArcGIS y preparé capas y vistas con Python, Arcade y SQL. Automaticé la limpieza de registros con SQL Server y Python en Metrogas, y con Bash en servidores Linux locales de IGEA.',
        'También trabajé con JavaScript, .NET Framework y HTML en Metrogas, y con Java, PostgreSQL y JDBC 8 en IGEA.',
        `Conocimientos de GIS · ${gisTools}`,
      ],
    },
    {
      id: 'cen', position: 'System Engineer, CEN', employer: 'Indra Minsait', period: 'Oct 2023 – Ago 2024',
      highlights: [
        { text: 'Mantuve las aplicaciones del CEN y atendí incidencias de niveles 2 a 4. Escribí scripts en Python para extraer datos de PostgreSQL y participé en despliegues y mantenimiento en Google Cloud.' },
      ],
      details: [
        'Implementé mejoras en Operación Real, Medidas WEB, IFC 2/3, Infotécnica Web y Contable. Participé en proyectos de IA para mejorar la experiencia de usuario.',
        'Migré infraestructura local de servidores Linux, documenté los procedimientos de entrega e implementé soluciones temporales en Python.',
        'Usé JavaScript, TypeScript, CoffeeScript, PHP, Angular, Node.js, Django, MongoDB, MySQL y PostgreSQL.',
      ],
    },
    {
      id: 'cmpc', position: 'Data Engineer Internship', employer: 'CMPC', period: 'Ago 2022 – Sep 2023',
      highlights: [
        { text: 'Implementé disparadores de Pub/Sub para ejecutar flujos ETL con Cloud Functions. Administré conjuntos de datos y consultas en BigQuery y mantuve los lagos de datos.' },
      ],
      details: [
        'Optimicé bases PostgreSQL y lideré iniciativas para organizar los datos. Automaticé la gestión de contraseñas y la réplica de entornos con Python.',
        'Preparé documentación técnica y planifiqué nuevas prácticas de seguridad.',
      ],
    },
  ],
  en: [
    {
      id: 'delivery', position: 'System Engineer, Delivery Network',
      employer: 'Indra Minsait', period: 'Oct 2024 – Present',
      highlights: [
        { client: 'Cellnex France', text: 'Built and tested features in Vue.js and TypeScript to update fiber status and locate equipment on an ArcGIS map.' },
        { client: 'ENGIE Peru', text: 'Created a versioned geodatabase in ArcGIS Pro to migrate data from a relational database. The team is using the training tools in ArcGIS Enterprise to develop an AI model that counts plants in satellite imagery.' },
        { client: 'Metrogas', text: 'Helped migrate on-premises services to Microsoft Azure, configure virtual machines and deploy web applications on IIS.' },
        { client: 'IGEA', text: 'Built a chatbot with FastAPI, Uvicorn, Qdrant and React using language models from OpenAI and the Llama family.' },
      ],
      details: [
        'Built and maintained GIS applications for Metrogas and IGEA. Integrated TomTom at Metrogas to track vehicles assigned to service orders in real time.',
        'Built ArcGIS dashboards and prepared layers and views with Python, Arcade and SQL. Automated log cleanup with SQL Server and Python at Metrogas and with Bash on local Linux servers at IGEA.',
        'Also worked with JavaScript, .NET Framework and HTML at Metrogas, and Java, PostgreSQL and JDBC 8 at IGEA.',
        `GIS skills · ${gisTools}`,
      ],
    },
    {
      id: 'cen', position: 'System Engineer, CEN', employer: 'Indra Minsait', period: 'Oct 2023 – Aug 2024',
      highlights: [
        { text: 'Maintained CEN applications and handled support requests at levels 2 through 4. Wrote Python scripts to extract data from PostgreSQL and helped deploy and maintain applications on Google Cloud.' },
      ],
      details: [
        'Enhanced Operación Real, Medidas WEB, IFC 2/3, Infotécnica Web and Contable. Contributed to AI projects to improve the user experience.',
        'Migrated on-premises Linux infrastructure, wrote handover guides and developed temporary fixes in Python.',
        'Worked with JavaScript, TypeScript, CoffeeScript, PHP, Angular, Node.js, Django, MongoDB, MySQL and PostgreSQL.',
      ],
    },
    {
      id: 'cmpc', position: 'Data Engineer Internship', employer: 'CMPC', period: 'Aug 2022 – Sep 2023',
      highlights: [
        { text: 'Implemented Pub/Sub triggers for ETL pipelines running on Cloud Functions. Managed BigQuery datasets and queries and maintained data lakes.' },
      ],
      details: [
        'Optimized PostgreSQL databases and led initiatives to structure data. Automated password management and environment replication with Python.',
        'Wrote technical documentation and planned new security practices.',
      ],
    },
  ],
}

export const projects = [
  {
    title: 'ATLAS Higgs Boson ML Challenge', institution: 'Coding Dojo',
    es: { period: 'Abr 2023 – Jun 2023', text: 'Entrené un clasificador en Python para identificar eventos de desintegración del bosón de Higgs con datos abiertos del CERN. Traté las diferencias de escala y el desequilibrio de clases.' },
    en: { period: 'Apr 2023 – Jun 2023', text: 'Trained a Python classifier to identify Higgs boson decay events using CERN open data. Addressed differences in scale and class imbalance.' },
  },
  {
    title: 'Desktop Process S.A.', institution: 'Duoc UC',
    es: { period: 'Jul 2022 – Nov 2022', text: 'Desarrollé en Java y Maven un sistema para administrar usuarios, analizar contrataciones y generar informes por filial como proyecto de titulación.' },
    en: { period: 'Jul 2022 – Nov 2022', text: 'Built a Java and Maven application for my degree project to manage users, analyze hiring and generate reports by subsidiary.' },
  },
]

export const technologies = [
  { es: 'Desarrollo', en: 'Development', tools: 'Python, Java, JavaScript, TypeScript, CoffeeScript, PHP, HTML, .NET Framework, Vue.js, React, Angular, Node.js, Django, FastAPI, Uvicorn' },
  { es: 'Datos', en: 'Data', tools: 'PostgreSQL, MySQL, Microsoft SQL Server, MongoDB, BigQuery, Pub/Sub, Cloud Functions, Pandas, Matplotlib' },
  { es: 'IA y redes neuronales', en: 'AI and neural networks', tools: 'Machine learning, deep learning, NLP, data mining, TensorFlow, scikit-learn, Qdrant, OpenAI, Llama, prompt engineering' },
  { es: 'Cloud y servidores', en: 'Cloud and servers', tools: 'Microsoft Azure, Google Cloud (GCP), AWS, Oracle Cloud (OCI), IIS, Linux' },
  { es: 'Herramientas y scripts', en: 'Tools and scripting', tools: 'Git, GitHub, Jira, VS Code, Jupyter Notebook, Bash, Shell Script (.sh), Batch Script (.bat)' },
]

export const ratings = [
  { es: 'Análisis de datos', en: 'Data analysis', score: 75 },
  { es: 'Aprendizaje automático', en: 'Machine learning', score: 75 },
  { es: 'Ciencia de datos', en: 'Data science', score: 75 },
  { es: 'Desarrollo de software', en: 'Software development', score: 85 },
  { es: 'Computación en la nube', en: 'Cloud computing', score: 45 },
  { es: 'Ingeniería de prompts', en: 'Prompt engineering', score: 80 },
  { es: 'Trabajo en equipo', en: 'Teamwork', score: 70 },
  { es: 'Resolución de problemas', en: 'Problem solving', score: 75 },
  ...['GitHub Copilot', 'ChatGPT', 'Midjourney', 'GitHub Spark', 'Gemini'].map(name => ({ es: name, en: name, score: 65 })),
]

export const credentials = [
  { year: 2025, issuer: 'Udemy', es: 'Complete Prompt Engineering, ChatGPT & AI Bootcamp', en: 'Complete Prompt Engineering, ChatGPT & AI Bootcamp' },
  { year: 2025, issuer: 'Udemy', es: 'Master IA Generativa. Crea tu propio ChatGPT en Azure OpenAI', en: 'Generative AI Master. Create your own ChatGPT in Azure OpenAI' },
  { year: 2025, issuer: 'Oracle', es: 'Oracle Cloud Infrastructure AI Foundations', en: 'Oracle Cloud Infrastructure AI Foundations' },
  { year: 2025, issuer: 'Udemy', es: 'Deep Learning con Python y Keras – Redes Neuronales', en: 'Deep Learning with Python and Keras – Neural Networks' },
  { year: 2025, issuer: 'Udemy', es: 'Máster en Procesamiento de Lenguaje Natural (NLP) con Python', en: 'Master in Natural Language Processing (NLP) with Python' },
  { year: 2023, issuer: 'Coding Dojo', es: 'Certificado en Ciencia de Datos', en: 'Data Science Certificate' },
  { year: 2023, es: 'Certificado de Inglés C1', en: 'C1 English Certificate' },
  { year: 2022, issuer: 'Udemy', es: 'Google Cloud Professional Architect', en: 'Google Cloud Professional Architect' },
  { year: 2022, issuer: 'Udemy', es: 'Certificado de Python', en: 'Python Certificate' },
]
