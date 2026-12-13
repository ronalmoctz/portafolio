

export const project = [
  {
    title: "Houses Sale Landing",
    titleEn: "Houses Sale Landing",
    image: "/optimized/house_project.webp",
    description:
      "Landing page construida con Astro y Tailwind para exhibir inmuebles, enfocada en animaciones fluidas con GSAP y buenas prácticas de performance. Aprendí a componer timelines complejos y coordinar animaciones por secciones, optimizar imágenes (build estático), y aplicar un enfoque mobile-first real. También reforcé accesibilidad básica, estructura semántica y microinteracciones sin bloquear el hilo principal.",
    tags: ["Astro", "Tailwind", "GSAP", "Sharp"],
    category: ["Frontend"],
    link: "https://house-landing-page-cyan.vercel.app/",
  },
  {
    title: "Java Practice Repo",
    titleEn: "Java Practice Repo",
    image: "/optimized/java_pract.webp",
    description:
      "Repositorio de prácticas en Java para afianzar fundamentos y patrones del lenguaje. Reforcé POO (clases, herencia, polimorfismo, encapsulamiento), manejo de excepciones, colecciones (List, Set, Map), enumeraciones y programación funcional con lambdas y Streams. El enfoque fue escribir ejemplos claros y reutilizables para consolidar conceptos base y flujos idiomáticos de Java.",
    tags: ["Java", "POO", "Excepciones", "Streams", "Lambdas", "Collections"],
    category: ["Backend"],
    link: "https://github.com/ronalmoctz/java-pract",
  },
  {
    title: "UPFIM SICD",
    titleEn: "UPFIM SICD",
    image: "/optimized/upfim-web.webp",
    description:
      "Sistema integral para la gestión de talleres, docentes y alumnos, desarrollado como parte de un proyecto universitario. Este reto marcó nuestra primera experiencia seria con tecnologías backend como Node.js, Express y MySQL. Implementamos autenticación segura con JWT y cookies de sesión, control de acceso por roles, y un sistema de tokens con refresh.Se diseñó con principios de clean code, bajo metodología SCRUM. En la base de datos trabajamos con procedimientos almacenados, triggers para auditoría y lógica de negocio, y soft deletes mediante campos ENUM, evitando eliminaciones físicas.Del lado frontend, usamos React con componentes reutilizables, TailwindCSS, Material UI y Axios para consumo de APIs RESTful. Incluimos documentación con Swagger y pruebas automatizadas básicas con Playwright. El control de versiones y colaboración se gestionaron en GitHub, utilizando issues y pull requests",
    tags: [
      "React",
      "Tailwind",
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
      "Swagger",
      "Playwright"
    ],
    category: ["Backend", "Frontend"],
    link: "https://github.com/ronalmoctz/UPFIM-DEV.2"
  },
  {
    title: "Modelo DB (MySQL)",
    titleEn: "MySQL Database Model",
    image: "/optimized/db-chart.webp",
    description:
      "Este proyecto representa el diseño lógico y estructural de la base de datos utilizada en el sistema SICD. Se elaboró un diagrama E-R detallado aplicando principios de normalización (1FN, 2FN y 3FN) para garantizar la integridad referencial, escalabilidad y eficiencia en las consultas SQL. El modelado fue realizado con herramientas como ChartDB y Write.io, lo que facilitó la documentación técnica y visual para el equipo. Además, se definieron claramente las claves primarias, foráneas, relaciones 1:N y N:M, así como restricciones y convenciones de nombres, sentando una base sólida para la implementación en MySQL. Este esquema fue clave para implementar procedimientos almacenados, triggers, y una lógica de soft deletes eficiente en el backend.",
    tags: ["MySQL", "Modelado DB", "Diagramas E-R", "Normalizacion", "Documentacion"],
    category: ["Backend"],
    link: "https://app.chartdb.io/diagrams/wguggaas2vuv",
  },
  {
    title: "Maqueta para Hackaton",
    titleEn: "Public Transport Hackathon",
    image: "/optimized/Hacktaon-img.webp",
    description:
      "Diseño de una interfaz centrada en el usuario para una aplicación que automatiza y optimiza el transporte público en el Estado de Hidalgo. Durante el hackathon, se priorizó la creación de wireframes funcionales, accesibles y con una experiencia de usuario limpia e intuitiva. El enfoque fue mobile-first, con componentes reutilizables y una estructura visual basada en principios de diseño minimalista, contrastes adecuados, y jerarquía clara para mejorar la navegabilidad. Se emplearon herramientas como Figma, aplicando patrones de UI modernos y accesibilidad WCAG para asegurar un diseño inclusivo. Este diseño sirvió como base para un prototipo navegable utilizado en las fases de presentación del proyecto ante jurados técnicos y UX reviewers.",
    tags: ["Figma", "UI/UX", "Wireframes", "Prototipos"],
    category: ["Figma"],
    link: "https://www.figma.com/design/DsM3yqFBGh6PpBLLwgBCGx/Hackaton-UI%2FUX?node-id=0-1",
  },
  {
    title: "Coleccion Cisco",
    titleEn: "Cisco Networking Collection",
    image: "/optimized/cisco-simulation.webp",
    description:
      "Repositorio que reúne una serie de prácticas y simulaciones de redes desarrolladas en Cisco Packet Tracer, orientadas a la implementación de topologías funcionales, automatización de tareas y simulación de dispositivos IoT. Se trabajaron configuraciones de routing dinámico y estático (RIP, OSPF), segmentación mediante VLANs, NAT, DHCP, así como scripts básicos de automatización para escenarios comunes. Este conjunto de simulaciones sirvió para consolidar habilidades en infraestructura de redes, diseño lógico, troubleshooting y uso de CLI en dispositivos virtuales. El repositorio está organizado por niveles de complejidad e incluye diagramas y anotaciones para facilitar el aprendizaje y la reutilización de las prácticas.",
    tags: ["Cisco", "Redes", "Packet Tracer", "Automatizacion", "IoT"],
    category: ["Redes"],
    link: "https://github.com/ronalmoctz/IoT-Practica",
  },
  {
    title: "Granajas Rodriz Figma",
    titleEn: "Granjas Rodriz — Figma",
    image: "/optimized/granjas-figma.webp",
    description:
      "Diseño completo de la interfaz para Granjas Rodriz, una plataforma orientada al sector agroalimentario. Este prototipo fue elaborado en Figma, enfocándose en una experiencia de usuario limpia y accesible, con wireframes estructurados, jerarquía visual clara y prototipos interactivos para simular el flujo de navegación. El diseño contempla componentes reutilizables, integra principios de usabilidad y accesibilidad para públicos no técnicos. Se priorizó la escalabilidad visual y la legibilidad para dispositivos de bajo rendimiento. Este proyecto refleja la aplicación de una buena UI/UX, diseño responsivo y estructuración de interfaces orientadas a producto real.",
    tags: ["Figma", "UI/UX", "Wireframes", "Prototipos"],
    category: ["Figma"],
    link: "https://www.figma.com/design/WiI4cp2OCDrvVOtqEpp74W/granjas_rodri?node-id=0-1&m=dev&t=7BAkrUNIaOnFVv1f-1",
  },
  {
    title: "Granjas Rodriz Web",
    titleEn: "Granjas Rodriz Website",
    image: "/optimized/granjas-web.webp",
    description:
      "Landing page desarrollada con Astro y TailwindCSS, optimizada para alto rendimiento y tiempos de carga mínimos. El diseño es completamente responsivo, pensado tanto para escritorio como móviles, manteniendo una estética limpia y profesional. Este sitio fue construido con especial atención en la optimización SEO, uso mínimo de JavaScript en cliente y principios de accesibilidad. El objetivo fue brindar presencia digital a una PIME dedicada a la producción porcina, integrando contenido claro y visualmente atractivo que refleje la identidad de marca. Se aplicaron buenas prácticas de frontend moderno, con estructura escalable y lista para despliegue continuo.",
    tags: ["Astro", "Tailwind", "SEO", "Web Design"],
    category: ["Frontend"],
    link: "https://granjas-rodriz.vercel.app/",
  },
  {
    title: "API-Books",
    titleEn: "API-Books",
    image: "/api-integration.webp",
    description:
      "Desarrollo completo de una API RESTful robusta y segura para la gestión de libros, construida con Bun, Express y TypeScript, siguiendo principios de arquitectura limpia y escalable. La API permite operaciones CRUD, subida de portadas a Cloudinary mediante Multer, validaciones estrictas y uso de PostgreSQL como motor relacional alojado en Neon Vercel. Se implementaron middlewares personalizados para manejo de errores, protección CORS, logging, validación de inputs, y arquitectura por capas con services, repositories, y DTOs.",
    tags: ["Bun", "Express", "TypeScript", "Neon", "Multer", "Cloudinary", "Vercel", "PostgreSQL"],
    category: ["Backend"],
    link: "https://book-api-lac.vercel.app/api/books",
  },
  {
    title: "WEB-Books",
    titleEn: "WEB-Books",
    image: "/optimized/web-books.webp",
    description:
      "Desarrollo del frontend completo para una aplicación de gestión de libros, consumiendo una API REST construida con Bun . Este cliente fue creado con React, utilizando Shadcn/UI, cmdk, y TailwindCSS para construir una UI moderna, accesible. La interfaz permite registrar libros, subir imágenes a través de Cloudinary, realizar búsquedas, validaciones visuales y mostrar feedback interactivo. Se diseñó pensando en rendimiento, buenas prácticas y experiencia de usuario fluida. El proyecto hace uso de hooks personalizados, manejo de estado limpio, integración con formularios dinámicos y separación de componentes reutilizables.",
    tags: ["React", "Tailwind", "ShadcnUI", "cmdk"],
    category: ["Frontend"],
    link: "https://book-ronal.vercel.app/",
  },
  {
    title: "Nueva UI/UX para Hotel Quinta Rivera",
    titleEn: "Hotel Quinta Rivera UI/UX",
    image: "/optimized/quita_rivera.webp",
    description:
      "Rediseño integral de la interfaz y experiencia de usuario para el Hotel Quinta Rivera, centrado en mejorar la usabilidad, accesibilidad y navegación. El proyecto incluyó la creación de wireframes detallados y prototipos interactivos en Figma, optimizando la estructura de las secciones para facilitar la consulta de información relevante y mejorar la interacción del usuario con la plataforma. El enfoque estuvo en diseñar una experiencia intuitiva y atractiva, alineada con las necesidades del cliente y sus usuarios finales, garantizando coherencia visual y una navegación fluida.",
    tags: ["Figma", "UI/UX", "Wireframes"],
    category: ["Figma"],
    link: "https://www.figma.com/design/p8k1VAjGtDZF8x62NoUBgM/Hotel-Quinta-Rivera?node-id=0-1&t=1TXb7i1XrbtgIdKc-1",
  },
  {
    title: "API para una Pastelería Artesanal",
    titleEn: "Artisan Bakery API",
    image: "/rest-api.webp",
    description:
      "Desarrollé una API RESTful profesional y escalable para la gestión integral de una pastelería, aplicando las mejores prácticas en seguridad, rendimiento y arquitectura limpia. La solución está construida con TypeScript, Node.js y Express, utilizando SQLite (Turso) como motor de base de datos. Implementa autenticación y autorización robusta con JWT, protección avanzada mediante express-rate-limit, timeouts y API Keys, así como validaciones estrictas con Zod. La arquitectura modular separa controllers, services, repositories, middlewares, schemas y routes, facilitando el mantenimiento y la escalabilidad. Incluye documentación interactiva con Swagger y Scalar API Reference, y caching local con node-cache para optimizar el rendimiento en endpoints clave. Permite la gestión completa de productos, categorías e ingredientes, con operaciones CRUD seguras y validadas. El proyecto está listo para despliegue en Vercel y es ideal como base para negocios locales que buscan digitalizar o escalar su operación, priorizando la seguridad y la eficiencia.",
    tags: ["JWT", "TypeScript", "Sqlite(Turso)", "Express", "Node.js", "Swagger", "Scalar", "Open API", "Pino", "Eslint", "GraphQL", "Zod"],
    category: ["Backend"],
    link: "https://api-pasteleria.vercel.app/",
  },
];
