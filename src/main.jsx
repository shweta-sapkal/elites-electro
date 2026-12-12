import { ViteReactSSG } from 'vite-react-ssg'
import '@fontsource-variable/inter'
import '@fontsource-variable/sora'
import '@fontsource-variable/space-grotesk'
import './styles/global.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Industries from './pages/Industries'
import Process from './pages/Process'
import Technology from './pages/Technology'
import Standards from './pages/Standards'
import Projects from './pages/Projects'
import Certifications from './pages/Certifications'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

// Every route is pre-rendered to its own HTML file at build time (vite-react-ssg),
// so each page has its own title/description and works on any static host.
export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home />, entry: 'src/pages/Home.jsx' },
      { path: 'about', element: <About />, entry: 'src/pages/About.jsx' },
      { path: 'services', element: <Services />, entry: 'src/pages/Services.jsx' },
      { path: 'industries', element: <Industries />, entry: 'src/pages/Industries.jsx' },
      { path: 'engineering-process', element: <Process />, entry: 'src/pages/Process.jsx' },
      { path: 'design-technology', element: <Technology />, entry: 'src/pages/Technology.jsx' },
      { path: 'codes-standards', element: <Standards />, entry: 'src/pages/Standards.jsx' },
      { path: 'clients-projects', element: <Projects />, entry: 'src/pages/Projects.jsx' },
      { path: 'certifications', element: <Certifications />, entry: 'src/pages/Certifications.jsx' },
      { path: 'contact', element: <Contact />, entry: 'src/pages/Contact.jsx' },
      { path: 'privacy-policy', element: <Privacy />, entry: 'src/pages/Privacy.jsx' },
    ],
  },
]

export const createRoot = ViteReactSSG({
  routes,
  basename: import.meta.env.BASE_URL,
})