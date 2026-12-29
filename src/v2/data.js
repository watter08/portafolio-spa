import { ProjectsWorked } from '../logic/const/projects.const'
import { AboutMeInfo } from '../logic/const/aboutme.const'
import { data as certs } from '../logic/const/certificates.const'
export { ProjectsWorked, AboutMeInfo, certs }
export const CV = '/certificates/Watter_de_Aza_CV.pdf'
// Completa "role" (tu contribución) y "repo"; solo se muestran si tienen texto.
export const extra = [
  { tags: ['Vue 3', 'Vuex', 'Firebase', 'Vuetify'], role: '', repo: '' },
  { tags: ['React', 'Vite'], role: '', repo: '' },
  { tags: ['Flutter', 'Dart'], role: '', repo: 'https://github.com/watter08/note_app' },
]
export const stack = {
  Frontend: ['React', 'Angular', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Sass', 'Flutter'],
  Backend: ['C#', '.NET', 'PHP', 'Laravel', 'ASP.NET Core', 'Entity Framework', 'Node.js', 'NestJS', 'REST', 'SOAP'],
  Data: ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'Oracle'],
  Also: ['Python', 'C++', 'Tableau', 'Ubuntu', 'Apache'],
  'Tools & cloud': ['Git', 'GitHub', 'Docker', 'Azure Functions', 'SharePoint Online', 'Scrum'],
}
export const layers = [
  ['Client', 'React · Angular · Vue', ['Reusable components and state management', 'Responsive, accessible interfaces'], ['Componentes reutilizables y gestión de estado', 'Interfaces responsive y accesibles']],
  ['API', '.NET · Node.js', ['REST and SOAP services', 'CQRS and Singleton patterns, Azure Functions'], ['Servicios REST y SOAP', 'Patrones CQRS y Singleton, Azure Functions']],
  ['Data', 'SQL Server · PostgreSQL · Oracle', ['Relational modeling and SQL', 'Access through Entity Framework and ADO.NET'], ['Modelado relacional y SQL', 'Acceso con Entity Framework y ADO.NET']],
  ['Delivery', 'Git · Scrum', ['Code reviews and mentoring', 'Architecture decisions with the team'], ['Revisión de código y mentoría', 'Decisiones de arquitectura en equipo']],
]
