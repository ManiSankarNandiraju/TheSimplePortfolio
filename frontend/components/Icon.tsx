import type { IconType } from 'react-icons';
import { SiCoreldraw, SiDavinciresolve, SiPicsart } from 'react-icons/si';
import { TbBrandAdobeIllustrator, TbBrandAdobePhotoshop, TbBrandAdobePremiere, TbBrandOpenai } from 'react-icons/tb';
import { LuCircleHelp, LuZap, LuSigma, LuLayoutTemplate } from 'react-icons/lu';
import { FaAws, FaBehance, FaGithub, FaWhatsapp, FaInstagram, FaLinkedinIn, FaYoutube, FaJava } from 'react-icons/fa6';
import { LuAppWindow, LuArrowUpRight, LuBot, LuBuilding2, LuCalendarDays, LuClapperboard, LuCloud, LuCode, LuCpu, LuCreditCard, LuDatabase, LuDownload, LuFlaskConical, LuGlobe, LuLaptop, LuLayers, LuMail, LuMapPin, LuMic, LuPalette, LuPenTool, LuPhone, LuRocket, LuServer, LuShieldCheck, LuSmartphone, LuSparkles, LuUsers, LuWallet, LuBoxes, LuKeyRound, LuSearch, LuNetwork, LuScanFace, LuGraduationCap, LuBookOpen, LuSchool } from 'react-icons/lu';
import { SiDocker, SiFastapi, SiFlutter, SiGoogleplay, SiJunit5, SiMongodb, SiPython, SiReact, SiSpringboot, SiTailwindcss, SiTypescript, SiVuedotjs, SiJavascript, SiDart, SiC, SiHtml5, SiCss, SiSpringsecurity, SiNodedotjs, SiJsonwebtokens, SiMysql, SiPostgresql, SiQdrant, SiGithubactions, SiConcourse, SiLinux, SiPrometheus, SiGrafana, SiOpentelemetry, SiPytest, SiPostman, SiFigma, SiArduino, SiClaude, SiCursor, SiGooglegemini, SiMultisim, SiLabview, SiAutocad, SiBlender, SiAndroidstudio, SiSuno, SiElevenlabs, SiVercel, SiRender, SiGodaddy, SiRailway, SiNetlify, SiOpenrouter } from 'react-icons/si';

// Every icon the site uses, by the name it has in content or markup.
const ICONS: Record<string, IconType> = {
  // Creative tools
  'Adobe Photoshop': TbBrandAdobePhotoshop, 'Premiere Pro': TbBrandAdobePremiere, 'Illustrator': TbBrandAdobeIllustrator,
  'DaVinci Resolve': SiDavinciresolve, 'Picsart': SiPicsart, 'CorelDRAW': SiCoreldraw,
  // The AI tools I actually build with, and the witty reveal that introduces them
  '?': LuCircleHelp, 'Claude': SiClaude, 'Cursor': SiCursor, 'Gemini': SiGooglegemini, 'ChatGPT': TbBrandOpenai,
  'OpenRouter': SiOpenrouter, 'Suno': SiSuno, 'ElevenLabs': SiElevenlabs,
  // Electronics and design tools
  'Embedded C': LuCpu, 'Circuit Wizard': LuZap, 'Multisim': SiMultisim, 'LabVIEW': SiLabview, 'MATLAB': LuSigma, 'AutoCAD': SiAutocad,
  'Blender': SiBlender, 'Canva': LuLayoutTemplate, 'Flow': LuClapperboard,
  // Dev tools and hosting
  'Android Studio': SiAndroidstudio, 'Vercel': SiVercel, 'Render': SiRender, 'GoDaddy': SiGodaddy,
  'Railway': SiRailway, 'Netlify': SiNetlify,
  // Technologies
  'Java': FaJava, 'Spring Boot': SiSpringboot, 'Vue': SiVuedotjs, 'React': SiReact, 'Flutter': SiFlutter,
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
  'degree': LuGraduationCap, 'college': LuBookOpen, 'school': LuSchool, 'internship': LuCpu,
  // Jobs
  'rocket': LuRocket, 'laptop': LuLaptop, 'building': LuBuilding2, 'wallet': LuWallet, 'globe': LuGlobe,
};

// Official brand colours, for the social links and the tool/tech carousels. Everywhere
// else (skill tiles, stats, education...) stays in the theme's text colour.
const BRAND: Record<string, string> = {
  // Social
  'LinkedIn': '#0A66C2', 'WhatsApp': '#25D366', 'Instagram': '#E4405F', 'YouTube': '#FF0000', 'Behance': '#1769FF',
  // Creative tools
  'Adobe Photoshop': '#31A8FF', 'Premiere Pro': '#9999FF', 'DaVinci Resolve': '#233A51', 'Picsart': '#C319FF',
  'Illustrator': '#FF9A00', 'CorelDRAW': '#00A651',
  // AI tools
  'Claude': '#D97757', 'Gemini': '#4796E3', 'ChatGPT': '#10A37F',
  // Languages and frameworks
  'Java': '#ED8B00', 'JavaScript': '#F7DF1E', 'TypeScript': '#3178C6', 'Python': '#3776AB', 'Dart': '#0175C2',
  'C': '#A8B9CC', 'React': '#61DAFB', 'Vue': '#4FC08D', 'Flutter': '#02569B', 'HTML5': '#E34F26', 'CSS3': '#1572B6',
  'Tailwind CSS': '#38BDF8', 'Spring Boot': '#6DB33F', 'Spring Security': '#6DB33F', 'FastAPI': '#009688',
  'Node.js': '#339933', 'JWT': '#FB015B', 'MySQL': '#4479A1', 'PostgreSQL': '#4169E1', 'MongoDB': '#47A248',
  'Qdrant': '#DC244C', 'AWS': '#FF9900', 'Docker': '#2496ED', 'GitHub Actions': '#2088FF', 'Concourse CI': '#3EB489',
  'Linux': '#FCC624', 'Prometheus': '#E6522C', 'Grafana': '#F46800', 'OpenTelemetry': '#425CC7', 'JUnit': '#25A162',
  'pytest': '#0A9EDC', 'Postman': '#FF6C37', 'Figma': '#F24E1E', 'Arduino': '#00979D',
  // Design, electronics and hosting
  'Embedded C': '#A8B9CC', 'Blender': '#E87D0D', 'AutoCAD': '#E51050', 'Android Studio': '#3DDC84', 'Render': '#46E3B7',
  'GoDaddy': '#1BDBDB', 'Netlify': '#00C7B7',
};

// These four have no logo in any icon library, so the real artwork is used instead.
const IMAGES: Record<string, string> = {
  'CapCut': '/img/tool-capcut.svg', 'KineMaster': '/img/tool-kinemaster.png',
  'Spline': '/img/tool-spline.svg', 'Sweet Home 3D': '/img/tool-sweethome3d.jpg',
};

export default function Icon({ name, className, brand }: { name: string; className?: string; brand?: boolean }) {
  const classes = className ? `icon ${className}` : 'icon';
  const image = IMAGES[name];
  if (image) return <img src={image} alt="" className={`${classes} icon-img`} aria-hidden="true" />;
  const Svg = ICONS[name] ?? LuSparkles;
  // Toned down, not the full neon brand colour: blended with grey so it still reads as monochrome-ish.
  const hex = brand ? BRAND[name] : undefined;
  const color = hex ? `color-mix(in srgb, ${hex} 80%, #888)` : undefined;
  return <Svg className={classes} style={color ? { color } : undefined} aria-hidden="true" />;
}
