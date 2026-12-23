import type { IconType } from 'react-icons';
import { SiCoreldraw, SiDavinciresolve, SiPicsart } from 'react-icons/si';
import { TbBrandAdobeIllustrator, TbBrandAdobePhotoshop, TbBrandAdobePremiere } from 'react-icons/tb';
import { LuBox, LuHouse, LuScissors, LuVideo } from 'react-icons/lu';
import { FaAws, FaBehance, FaGithub, FaWhatsapp, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa6';
import { LuAppWindow, LuArrowUpRight, LuBot, LuBuilding2, LuCalendarDays, LuClapperboard, LuCloud, LuCode, LuCpu, LuCreditCard, LuDatabase, LuDownload, LuFlaskConical, LuGlobe, LuLaptop, LuLayers, LuMail, LuMapPin, LuMic, LuPalette, LuPenTool, LuPhone, LuRocket, LuServer, LuShieldCheck, LuSmartphone, LuSparkles, LuUsers, LuWallet, LuBoxes, LuKeyRound, LuSearch, LuNetwork, LuScanFace, LuGraduationCap, LuBookOpen, LuSchool } from 'react-icons/lu';
import { SiDocker, SiFastapi, SiFlutter, SiGoogleplay, SiJunit5, SiMongodb, SiOpenjdk, SiPython, SiReact, SiSpringboot, SiTailwindcss, SiTypescript, SiVuedotjs, SiJavascript, SiDart, SiC, SiHtml5, SiCss, SiSpringsecurity, SiNodedotjs, SiJsonwebtokens, SiMysql, SiPostgresql, SiQdrant, SiGithubactions, SiConcourse, SiLinux, SiPrometheus, SiGrafana, SiOpentelemetry, SiPytest, SiPostman, SiFigma, SiArduino } from 'react-icons/si';

// Every icon the site uses, by the name it has in content or markup.
const ICONS: Record<string, IconType> = {
  // Creative tools. CapCut, KineMaster, Spline and Sweet Home 3D have no logo in the library, so they get a symbol.
  'Adobe Photoshop': TbBrandAdobePhotoshop, 'Premiere Pro': TbBrandAdobePremiere, 'Illustrator': TbBrandAdobeIllustrator,
  'DaVinci Resolve': SiDavinciresolve, 'Picsart': SiPicsart, 'CorelDRAW': SiCoreldraw,
  'CapCut': LuScissors, 'KineMaster': LuVideo, 'Spline': LuBox, 'Sweet Home 3D': LuHouse,
  // Technologies
  'Java': SiOpenjdk, 'Spring Boot': SiSpringboot, 'Vue': SiVuedotjs, 'React': SiReact, 'Flutter': SiFlutter,
  'FastAPI': SiFastapi, 'Python': SiPython, 'AWS': FaAws, 'Docker': SiDocker, 'TypeScript': SiTypescript,
  'Tailwind CSS': SiTailwindcss, 'JUnit': SiJunit5, 'MongoDB': SiMongodb, 'OpenAI': LuSparkles,
  'CI/CD': LuLayers, 'LLM': LuBot, 'Speech': LuMic,
  'JavaScript': SiJavascript, 'Dart': SiDart, 'C': SiC, 'HTML5': SiHtml5, 'CSS3': SiCss, 'Spring Security': SiSpringsecurity, 'Node.js': SiNodedotjs, 'REST APIs': LuServer, 'Microservices': LuBoxes, 'JWT': SiJsonwebtokens, 'OAuth2': LuKeyRound, 'MySQL': SiMysql, 'PostgreSQL': SiPostgresql, 'Qdrant': SiQdrant, 'OpenAI API': LuSparkles, 'RAG': LuSearch, 'Embeddings': LuNetwork, 'AWS Rekognition': LuScanFace, 'GitHub Actions': SiGithubactions, 'Concourse CI': SiConcourse, 'Linux': SiLinux, 'Prometheus': SiPrometheus, 'Grafana': SiGrafana, 'OpenTelemetry': SiOpentelemetry, 'pytest': SiPytest, 'Postman': SiPostman, 'Figma': SiFigma, 'Arduino': SiArduino,
  // Skill graphs
  'Java and Spring Boot': SiSpringboot, 'REST APIs and Microservices': LuServer, 'AWS and Cloud': FaAws,
  'React and Vue': SiReact, 'Databases (SQL and NoSQL)': LuDatabase, 'Python and FastAPI': SiPython,
  'AI and RAG': LuSparkles, 'Docker and CI/CD': SiDocker, 'UI/UX and Graphic Design': LuPenTool,
  // Skill groups
  'Languages': LuCode, 'Frontend and mobile': LuAppWindow, 'Backend': LuServer, 'Databases': LuDatabase,
  'AI': LuSparkles, 'Cloud and DevOps': LuCloud, 'Testing and design': LuFlaskConical,
  // Services
  'Full Stack': LuLayers, 'UI/UX Design': LuPenTool, 'Graphic Design': LuPalette, 'Video Editing': LuClapperboard,
  'AI Applications': LuBot, 'Mobile Apps': LuSmartphone, 'Payments and Integrations': LuCreditCard,
  // Work categories
  'fullstack': LuCode, 'graphicdesign': LuPalette, 'uiux': LuPenTool, 'art': LuPalette, 'iotprojects': LuCpu,
  'youtube': FaYoutube, 'writings': LuPenTool, 'upcoming': LuRocket,
  // Stats
  'Years of experience': LuCalendarDays, 'Concurrent users load-tested': LuUsers, 'Automated backend tests': LuFlaskConical,
  'Vulnerabilities resolved': LuShieldCheck, 'Applications deployed': LuRocket, 'Countries with my app on Google Play': SiGoogleplay,
  // Social and contact
  'GitHub': FaGithub, 'LinkedIn': FaLinkedinIn, 'Instagram': FaInstagram, 'YouTube': FaYoutube, 'Behance': FaBehance, 'WhatsApp': FaWhatsapp,
  'phone': LuPhone, 'mail': LuMail, 'pin': LuMapPin, 'open': LuArrowUpRight, 'download': LuDownload,
  // Education
  'degree': LuGraduationCap, 'college': LuBookOpen, 'school': LuSchool,
  // Jobs
  'rocket': LuRocket, 'laptop': LuLaptop, 'building': LuBuilding2, 'wallet': LuWallet, 'globe': LuGlobe,
};

export default function Icon({ name, className }: { name: string; className?: string }) {
  const Svg = ICONS[name] ?? LuSparkles;
  return <Svg className={className ? `icon ${className}` : 'icon'} aria-hidden="true" />;
}
