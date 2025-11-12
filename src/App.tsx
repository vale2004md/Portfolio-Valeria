import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Globe, Code2, Briefcase, User, Menu, X, Download, ExternalLink } from 'lucide-react';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "E-commerce Platform",
      description: "Plataforma completa de comercio electrónico con carrito de compras, sistema de pagos con Stripe, panel de administración y gestión de inventario en tiempo real.",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=300&fit=crop",
      github: "#",
      demo: "#"
    },
    {
      title: "Task Management App",
      description: "Aplicación de gestión de tareas colaborativa con autenticación, asignación de tareas, notificaciones push y sincronización en tiempo real.",
      tech: ["TypeScript", "Firebase", "React", "Tailwind"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
      github: "#",
      demo: "#"
    },
    {
      title: "Social Media Dashboard",
      description: "Dashboard analítico para redes sociales con gráficos interactivos, métricas en tiempo real y reportes automatizados.",
      tech: ["Next.js", "Chart.js", "PostgreSQL", "API REST"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      github: "#",
      demo: "#"
    },
    {
      title: "Weather App",
      description: "Aplicación meteorológica con pronóstico extendido, alertas climáticas y mapas interactivos de temperatura y precipitaciones.",
      tech: ["React", "OpenWeather API", "Leaflet", "Tailwind"],
      image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=500&h=300&fit=crop",
      github: "#",
      demo: "#"
    },
    {
      title: "Portfolio CMS",
      description: "Sistema de gestión de contenidos para portfolios con editor WYSIWYG, galería de imágenes y generación automática de sitios.",
      tech: ["React", "Strapi", "GraphQL", "AWS S3"],
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop",
      github: "#",
      demo: "#"
    },
    {
      title: "Fitness Tracker",
      description: "Aplicación de seguimiento de ejercicios con planes personalizados, contador de calorías y estadísticas de progreso.",
      tech: ["React Native", "Firebase", "Redux", "Chart.js"],
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&h=300&fit=crop",
      github: "#",
      demo: "#"
    }
  ];

  const skills = {
    "Frontend": ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vue.js", "HTML5/CSS3"],
    "Backend": ["Node.js", "Express", "MongoDB", "PostgreSQL", "Firebase", "REST APIs"],
    "Tools & Others": ["Git", "Docker", "VS Code", "Figma", "Vercel", "AWS"]
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {'<Portfolio />'}
          </h1>
          
          <div className="hidden md:flex gap-8">
            <button onClick={() => scrollToSection('home')} className="hover:text-purple-400 transition-colors">Inicio</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-purple-400 transition-colors">Sobre Mí</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-purple-400 transition-colors">Skills</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-purple-400 transition-colors">Proyectos</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-purple-400 transition-colors">Contacto</button>
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-purple-500/20">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-3 hover:bg-purple-900/20">Inicio</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-3 hover:bg-purple-900/20">Sobre Mí</button>
            <button onClick={() => scrollToSection('skills')} className="block w-full text-left px-4 py-3 hover:bg-purple-900/20">Skills</button>
            <button onClick={() => scrollToSection('projects')} className="block w-full text-left px-4 py-3 hover:bg-purple-900/20">Proyectos</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-3 hover:bg-purple-900/20">Contacto</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-4xl text-center">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 p-1">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
              <User size={48} className="text-purple-400" />
            </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Hola, soy <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Tu Nombre</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4">Full Stack Developer</p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Creando experiencias web increíbles con código limpio y diseños modernos
          </p>
          
          <div className="flex gap-4 justify-center mb-8">
            <a href="#" className="p-4 bg-purple-600 hover:bg-purple-700 rounded-full transition-all hover:scale-110">
              <Github size={24} />
            </a>
            <a href="#" className="p-4 bg-purple-600 hover:bg-purple-700 rounded-full transition-all hover:scale-110">
              <Linkedin size={24} />
            </a>
            <a href="#" className="p-4 bg-purple-600 hover:bg-purple-700 rounded-full transition-all hover:scale-110">
              <Mail size={24} />
            </a>
            <a href="#" className="p-4 bg-purple-600 hover:bg-purple-700 rounded-full transition-all hover:scale-110">
              <Globe size={24} />
            </a>
          </div>

          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => scrollToSection('projects')} className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all">
              Ver Proyectos
            </button>
            <button className="px-8 py-3 bg-white/10 backdrop-blur-md rounded-lg font-semibold hover:bg-white/20 transition-all flex items-center gap-2">
              <Download size={20} />
              Descargar CV
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center flex items-center justify-center gap-3">
            <User className="text-purple-400" />
            Sobre Mí
          </h3>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Soy un desarrollador full stack con pasión por crear soluciones web innovadoras y funcionales. 
                Me especializo en tecnologías modernas y siempre estoy aprendiendo algo nuevo.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Con experiencia en desarrollo frontend y backend, me encanta enfrentar desafíos técnicos 
                y convertir ideas en productos reales que impacten positivamente a los usuarios.
              </p>
              <div className="bg-slate-800/50 rounded-lg p-6 border border-purple-500/30">
                <div className="flex items-center gap-2 mb-4">
                  <Code2 className="text-purple-400" />
                  <span className="text-sm text-gray-400">developer.tsx</span>
                </div>
                <pre className="text-sm text-green-400 font-mono overflow-x-auto">
{`const developer = {
  name: "Tu Nombre",
  location: "Buenos Aires, AR",
  role: "Full Stack Developer",
  experience: "3+ años",
  focus: "React & Node.js",
  passion: "Clean Code",
  available: true
};`}
                </pre>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                <h4 className="text-xl font-bold mb-2 text-purple-400">🎓 Educación</h4>
                <p className="text-gray-300">Ingeniería en Sistemas</p>
                <p className="text-sm text-gray-400">Universidad Nacional</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                <h4 className="text-xl font-bold mb-2 text-purple-400">💼 Experiencia</h4>
                <p className="text-gray-300">3+ años desarrollando</p>
                <p className="text-sm text-gray-400">Proyectos web y móviles</p>
              </div>
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
                <h4 className="text-xl font-bold mb-2 text-purple-400">🚀 Proyectos</h4>
                <p className="text-gray-300">20+ proyectos completados</p>
                <p className="text-sm text-gray-400">Clientes satisfechos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center flex items-center justify-center gap-3">
            <Code2 className="text-purple-400" />
            Habilidades Técnicas
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10 hover:border-purple-500/50 transition-all">
                <h4 className="text-xl font-bold mb-4 text-purple-400">{category}</h4>
                <div className="space-y-3">
                  {items.map((skill) => (
                    <div key={skill} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-gray-300">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center flex items-center justify-center gap-3">
            <Briefcase className="text-purple-400" />
            Proyectos Destacados
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all hover:transform hover:scale-105 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-2 text-purple-400">{project.title}</h4>
                  <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-purple-500/20 rounded-full text-xs border border-purple-500/30">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <a href={project.github} className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300">
                      <Github size={16} />
                      Código
                    </a>
                    <a href={project.demo} className="flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300">
                      <ExternalLink size={16} />
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">¿Trabajamos juntos?</h3>
          <p className="text-xl text-gray-300 mb-8">
            Estoy disponible para nuevos proyectos y colaboraciones. ¡Hablemos!
          </p>
           <a
            href="mailto:tu@email.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all text-lg"
         >
            <Mail size={24} />
            Contactarme
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-purple-500/20 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 Tu Nombre. Hecho con ❤️ y React + Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}