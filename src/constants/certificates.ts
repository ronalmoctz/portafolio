import CiscoLogo from "../assets/Cisco_logo.webp";
import NdgLogo from "../assets/ndg_logo_p.webp";

export const certificateData = [
  {
    title: "IoT Fundamentals",
    titleEn: "IoT Fundamentals",
    image: "/optimized/cisco-iot.webp",
    date: new Date(2023, 8, 9).toLocaleDateString(),
    description:
      "Utilizar sensores de IdC, creación de diagramas Business Canvas, describir el rol de red y computación en la niebla.",
    descriptionEn: "Use IoT sensors, create Business Model Canvas diagrams, and explain the role of networking and fog computing.",
    icons: [CiscoLogo],
  },
  {
    title: "Linux Essentials",
    titleEn: "Linux Essentials",
    image: "/optimized/linux-cisco.webp",
    date: new Date(2023, 12, 31).toLocaleDateString(),
    description:
      "Fundamentos de Linux, comandos básicos, administración de usuarios y permisos, y gestión de archivos.",
    descriptionEn: "Linux fundamentals, essential commands, user and permission management, and file operations.",
    icons: [CiscoLogo, NdgLogo],
  },
  {
    title: "Redes Empresariales",
    titleEn: "Enterprise Networking",
    image: "/optimized/ccna-empresarial.webp",
    date: new Date(2023, 7, 29).toLocaleDateString(),
    description:
      "Conceptos avanzados de redes empresariales, configuración de routers y switches, y resolución de problemas de red.",
    descriptionEn: "Advanced enterprise networking concepts, router and switch configuration, and network troubleshooting.",
    icons: [CiscoLogo],
  },
  {
    title: "Python Essentials",
    titleEn: "Python Essentials",
    image: "/optimized/python-cisco.webp",
    date: new Date(2023, 12, 15).toLocaleDateString(),
    description:
      "Fundamentos de Python, sintaxis básica, estructuras de datos y principios de programación.",
    descriptionEn: "Python fundamentals, syntax, data structures, and core programming concepts.",
    icons: [CiscoLogo],
  },
  {
    title: "Cyber Security Introduction",
    titleEn: "Introduction to Cybersecurity",
    image: "/optimized/secusity-cisco.webp",
    date: new Date(2024, 9, 19).toLocaleDateString(),
    description:
      "Principios básicos de ciberseguridad, identificación de amenazas, y medidas de protección.",
    descriptionEn: "Cybersecurity principles, threat identification, and basic protective measures.",
    icons: [CiscoLogo],
  },
  {
    title: "Introduction to Networking",
    titleEn: "Introduction to Networking",
    image: "/optimized/intro-ccna.webp",
    date: new Date(2022, 9, 31).toLocaleDateString(),
    description:
      "Conceptos fundamentales de redes, topologías de red,  protocolos de comunicación mode OSI y VLANs.",
    descriptionEn: "Networking fundamentals, network topologies, OSI communication protocols, and VLANs.",
    icons: [CiscoLogo],
  },
];
