import React from 'react';
import { 
  Monitor, 
  Smartphone, 
  Code, 
  Palette, 
  TrendingUp, 
  ChevronRight, 
  Zap,
  Layers,
  Globe,
  CheckCircle2,
  PhoneCall
} from 'lucide-react';
import { motion } from 'framer-motion';
import { CustomGhostCursor, Scene3D } from '../components/ThemeAnimations';
import LiquidEther from '../components/LiquidEther';
import Floating3D from '../components/Floating3D';

const Home = () => {
  const [activeTab, setActiveTab] = React.useState('Strategy');
  const [faqOpen, setFaqOpen] = React.useState(0);

  const colors = {
    blue: 'bg-[#2D5BFF]',
    yellow: 'bg-[#FFD335]',
    green: 'bg-[#00D285]',
    orange: 'bg-[#FF8A3D]',
    red: 'bg-[#FF4D4D]',
    dark: 'bg-[#1A1A1A]',
    light: 'bg-[#F4F7FE]'
  };

  const services = [
    { title: 'Flat Web 2.0', icon: <Monitor />, color: colors.blue, accent: 'border-blue-700' },
    { title: 'Interactive UX', icon: <Smartphone />, color: colors.yellow, accent: 'border-yellow-600' },
    { title: 'Hyper SEO', icon: <TrendingUp />, color: colors.green, accent: 'border-green-700' },
    { title: 'Bold Branding', icon: <Palette />, color: colors.orange, accent: 'border-orange-700' },
    { title: 'Next-Gen Code', icon: <Code />, color: colors.red, accent: 'border-red-700' },
    { title: 'Global Reach', icon: <Globe />, color: colors.blue, accent: 'border-blue-900' },
  ];

  return (
    <>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .bg-grid { background-image: radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px); background-size: 30px 30px; }

        /* Color Bends Animations */
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 10s infinite alternate;
        }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
        .animation-delay-6000 { animation-delay: 6s; }
      `}</style>
      
      {/* Hero Section with 3D Canvas */}
      <section className="relative py-20 px-6 overflow-hidden cursor-none min-h-[90vh] flex items-center">
        {/* Liquid Ether Background */}
        <div className="absolute inset-0 z-0">
          <LiquidEther
            colors={[ '#FFD335', '#FF4D4D', '#00D285' ]}
            mouseForce={20}
            cursorSize={100}
            isViscous
            viscous={30}
            iterationsViscous={32}
            iterationsPoisson={32}
            resolution={0.5}
            isBounce={false}
            autoDemo
            autoSpeed={0.5}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={3000}
            autoRampDuration={0.6}
          />
        </div>

        <CustomGhostCursor />
        {/* Animated 2D Background Shapes */}
        <div className={`absolute top-20 left-10 w-24 h-24 ${colors.orange} border-4 border-black rounded-full animate-float opacity-80 mix-blend-multiply z-0 pointer-events-none`}></div>
        <div className={`absolute bottom-20 right-20 w-32 h-32 ${colors.red} border-4 border-black animate-float opacity-80 mix-blend-multiply z-0 pointer-events-none`} style={{animationDelay: '1s'}}></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10 w-full pt-10">
          <div className="space-y-10 relative z-10">
            <div className={`inline-flex items-center gap-2 px-6 py-2 border-4 border-black ${colors.green} font-black uppercase text-sm shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]`}>
              <Zap size={20} /> Innovation Studio
            </div>
            <h1 className="text-7xl md:text-9xl font-black leading-[0.85] tracking-tighter uppercase drop-shadow-[4px_4px_0_rgba(255,255,255,1)]">
              Beyond <br /> 
              <span className="text-transparent" style={{ WebkitTextStroke: '3px black' }}>The Flat</span> <br />
              <span className={`px-4 ${colors.blue} text-white inline-block mt-2 transform -rotate-2 drop-shadow-none`}>Plane.</span>
            </h1>
            <p className="text-2xl font-black max-w-lg leading-relaxed bg-white/90 backdrop-blur-sm p-6 border-l-[12px] border-black shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              Bridging the gap between 2D minimalist perfection and immersive 3D technology. We build the future.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className={`${colors.yellow} text-black px-10 py-5 border-4 border-black font-black uppercase text-xl shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all flex items-center gap-3`}>
                View Work <ChevronRight strokeWidth={4} />
              </button>
            </div>
          </div>

          {/* Integrated 3D Scene */}
          <div className="relative h-[500px] lg:h-[700px]">
            <div className="absolute inset-0 bg-white border-8 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
              <Scene3D />
              {/* Overlay UI elements for "3D depth in 2D space" */}
              <div className="absolute top-8 left-8 p-4 bg-black text-white font-mono text-xs uppercase tracking-widest border-2 border-white pointer-events-none">
                Core_Engine: Active
              </div>
              <div className="absolute bottom-8 right-8 flex flex-col gap-2 pointer-events-none">
                 <div className={`w-12 h-2 ${colors.red} border-2 border-black`}></div>
                 <div className={`w-24 h-2 ${colors.yellow} border-2 border-black`}></div>
                 <div className={`w-16 h-2 ${colors.green} border-2 border-black`}></div>
              </div>
            </div>
            {/* Draggable indicator */}
            <div className={`absolute -top-6 -right-6 w-24 h-24 ${colors.orange} border-4 border-black rounded-full flex items-center justify-center font-black text-center text-xs uppercase -rotate-12 animate-pulse pointer-events-none`}>
              Interact<br/>Me
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Services Section */}
      <section className="py-32 px-6 bg-white border-y-8 border-black relative overflow-hidden">
        {/* Floating Brutalist Asterisks */}
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 text-yellow-400 opacity-20 pointer-events-none"
        >
          <svg width="400" height="400" viewBox="0 0 100 100">
            <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor" />
          </svg>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-7xl mx-auto relative z-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
            <div className="space-y-4">
              <span className="font-black text-blue-600 uppercase tracking-widest text-lg italic">// Capabilities</span>
              <h2 className="text-6xl md:text-8xl font-black uppercase leading-none tracking-tighter">
                Our Digital <br/> <span className="underline decoration-red-500">Arsenal</span>
              </h2>
            </div>
            <div className={`p-8 border-4 border-black ${colors.yellow} max-w-sm rotate-2 shadow-[8px_8px_0_0_rgba(0,0,0,1)]`}>
              <p className="font-black text-lg leading-tight uppercase">
                We don't just design; we engineer experiences that pop off the screen.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-4 border-black">
            {services.map((item, idx) => (
              <div key={idx} className={`group p-12 border-4 border-black ${item.color} hover:bg-black transition-all duration-500 cursor-pointer relative overflow-hidden group`}>
                <div className="relative z-10 text-black group-hover:text-white transition-colors pointer-events-none">
                  <div className="w-16 h-16 flex items-center justify-center mb-8 border-4 border-black bg-white group-hover:rotate-[360deg] transition-transform duration-700">
                    {item.icon}
                  </div>
                  <h3 className="text-3xl font-black uppercase mb-4 tracking-tighter">{item.title}</h3>
                  <div className="w-12 h-2 bg-black group-hover:bg-white mb-6"></div>
                  <p className="font-bold uppercase text-sm leading-snug">
                    Premium creative solutions built with {item.title.toLowerCase()} specifications.
                  </p>
                </div>
                {/* 2D Background pattern for hover */}
                <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-30 transition-opacity pointer-events-none">
                   <Layers size={200} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3D Graphic Integration & Statistics */}
      <section className="py-32 px-6 bg-[#1A1A1A] text-white relative overflow-hidden">
         <Floating3D shapeType="torus" color="#FF4D4D" className="absolute top-10 right-20 w-64 h-64 opacity-50" rotateSpeed={[0.5, 0.2]} />
         
         <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="max-w-7xl mx-auto relative z-10"
         >
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <h2 className="text-5xl md:text-7xl font-black uppercase leading-tight">
                Data Driven <br/>
                <span className="text-yellow-400 italic">Dimensions</span>
              </h2>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { label: 'Uptime', val: '99.9%', color: 'bg-blue-500' },
                  { label: 'Growth', val: '240%', color: 'bg-green-500' },
                  { label: 'Users', val: '1.2M+', color: 'bg-red-500' },
                  { label: 'Awards', val: '18+', color: 'bg-orange-500' }
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-end gap-2">
                      <span className="text-5xl font-black tracking-tighter">{stat.val}</span>
                      <div className={`w-4 h-4 ${stat.color} mb-2`}></div>
                    </div>
                    <p className="font-black uppercase text-xs tracking-widest text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
              <button className="px-10 py-4 border-4 border-white font-black uppercase hover:bg-white hover:text-black transition-all">
                The full report
              </button>
            </div>
            
            {/* Complex 2D / 3D Composition Placeholder */}
            <div className="relative">
               <div className="aspect-square border-8 border-white bg-grid relative flex items-center justify-center group overflow-hidden">
                  <div className={`w-2/3 h-2/3 ${colors.blue} border-4 border-black rotate-12 group-hover:rotate-45 transition-transform duration-1000 flex items-center justify-center`}>
                    <div className={`w-1/2 h-1/2 ${colors.yellow} border-4 border-black -rotate-12 group-hover:-rotate-[90deg] transition-transform duration-700`}></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-8xl font-black text-white mix-blend-difference uppercase italic tracking-tighter">ASTNIQ</div>
                  </div>
               </div>
               <div className={`absolute -bottom-10 -left-10 p-6 ${colors.red} border-4 border-black font-black text-2xl uppercase shadow-[8px_8px_0_0_rgba(255,255,255,0.2)]`}>
                 Impact First.
               </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Provide Section (Sub-Hero) */}
      <section className="py-24 px-6 bg-[#FFD335] border-y-8 border-black relative overflow-hidden">
        <Floating3D shapeType="box" color="#2D5BFF" className="absolute -bottom-10 -left-10 w-96 h-96 opacity-40 mix-blend-multiply" rotateSpeed={[0.1, 0.4]} />
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10"
        >
          {/* Illustration Graphic - Mock Laptop & Characters */}
          <div className="w-full md:w-1/2 relative flex justify-center">
            {/* Base Laptop */}
            <div className={`w-full max-w-md aspect-[4/3] bg-[#E8E8E8] border-[6px] border-black rounded-xl p-4 shadow-[12px_12px_0_0_rgba(0,0,0,1)] relative`}>
              <div className="w-full h-full bg-white border-4 border-black relative overflow-hidden flex flex-col pt-6">
                 {/* Fake Screen UI */}
                 <div className="flex-1 px-8 space-y-4 text-center">
                   <div className="w-16 h-16 mx-auto bg-pink-100 rounded-full border-4 border-black flex items-center justify-center">
                     <span className="text-pink-500 font-bold block translate-y-2">♥</span>
                   </div>
                   <div className="w-full h-8 bg-[#F4F7FE] border-2 border-black rounded-full"></div>
                   <div className="w-2/3 mx-auto h-4 bg-gray-200 border-2 border-black rounded-full"></div>
                 </div>
                 {/* Mock User Cards floating over */}
                 <div className={`absolute -left-6 bottom-10 w-24 h-32 ${colors.green} border-4 border-black rotate-[-15deg] shadow-[4px_4px_0_0_rgba(0,0,0,1)]`}></div>
                 <div className={`absolute -right-8 bottom-20 w-32 h-24 ${colors.yellow} border-4 border-black rotate-[10deg] shadow-[4px_4px_0_0_rgba(0,0,0,1)]`}></div>
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[120%] h-6 bg-slate-300 border-4 border-black rounded-b-xl px-12 z-0 hidden md:block"></div>
            </div>
          </div>

          <div className="w-full md:w-1/2 space-y-10 bg-white p-8 border-4 border-black shadow-[12px_12px_0_0_rgba(0,0,0,1)]">
            <div>
               <p className="font-black text-red-500 uppercase tracking-widest text-lg mb-2">Provide</p>
               <h2 className="text-4xl md:text-5xl font-black uppercase leading-tight text-blue-900 border-l-[8px] border-blue-900 pl-6">
                 Choose what to make <span className="underline decoration-yellow-400">future</span> with us
               </h2>
               <p className="mt-6 font-bold text-gray-700 text-lg leading-relaxed border-4 border-black p-4 bg-[#F4F7FE] shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                 we create intelligent applications customized according to your precise needs enabling you to experience an elegant.  
               </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: 'video animation', icon: <Monitor size={20} /> },
                 { label: 'UI / UX Solutions', icon: <Palette size={20} /> },
                 { label: 'E-commerce', icon: <TrendingUp size={20} /> },
                 { label: 'Graphic design', icon: <Layers size={20} /> }
               ].map((item, idx) => (
                 <div key={idx} className="flex items-center gap-3 p-4 bg-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform group cursor-default">
                    <div className="text-blue-600 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <span className="font-bold text-sm uppercase">{item.label}</span>
                 </div>
               ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Our Services (8 Grid) */}
      <section className="py-24 px-6 bg-[#F4F7FE] relative overflow-hidden">
        {/* Floating Background 2D Grid */}
        <div className="absolute inset-0 bg-grid opacity-50 z-0"></div>
        <Floating3D shapeType="icosahedron" color="#00D285" className="absolute top-1/2 right-10 w-80 h-80 opacity-30 -translate-y-1/2" rotateSpeed={[0.2, 0.2]} />
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto space-y-16 relative z-10"
        >
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-black uppercase text-blue-900 border-b-8 border-yellow-400 inline-block pb-2 bg-white px-4 border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] -rotate-2 mt-4">Our Services</h2>
            <p className="font-bold text-gray-700 max-w-2xl mx-auto">
              Offering diverse and innovative solutions tailored right to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Web Development', icon: <Monitor size={32} />, color: colors.green },
              { title: 'App Development', icon: <Smartphone size={32} />, color: colors.yellow },
              { title: 'UI / UX Designing', icon: <Palette size={32} />, color: colors.blue, iconColor: 'text-white' },
              { title: 'Software Development', icon: <Code size={32} />, color: colors.red, iconColor: 'text-white' },
              { title: 'E-commerce Solutions', icon: <TrendingUp size={32} />, color: colors.blue, iconColor: 'text-white' },
              { title: 'Digital Marketing', icon: <Globe size={32} />, color: colors.dark, iconColor: 'text-white' },
              { title: 'Cyber Security', icon: <Layers size={32} />, color: colors.green },
              { title: 'Devops', icon: <Zap size={32} />, color: colors.yellow }
            ].map((srv, idx) => (
              <div key={idx} className="bg-white border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:-translate-y-2 hover:shadow-[12px_12px_0_0_rgba(0,0,0,1)] transition-all group flex flex-col gap-6">
                 <div className={`w-16 h-16 ${srv.color} ${srv.iconColor || 'text-black'} border-4 border-black flex items-center justify-center group-hover:rotate-12 transition-transform`}>
                   {srv.icon}
                 </div>
                 <h3 className="font-black text-xl uppercase leading-tight">{srv.title}</h3>
                 <p className="text-sm font-bold text-gray-500 line-clamp-3">
                   Create captivating and user-friendly digital experiences that drive engagement and business growth.
                 </p>
                </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Technologies & Platforms We Work With */}
      <section className="py-24 px-6 bg-blue-600 border-y-8 border-black text-white relative overflow-hidden">
        <Floating3D shapeType="torus" color="#FF8A3D" className="absolute -left-20 bottom-0 w-[500px] h-[500px] opacity-20 mix-blend-color-burn" rotateSpeed={[0.1, 0.3]} />
        
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto space-y-16 relative z-10"
        >
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-black border-b-4 border-yellow-400 inline-block pb-2 px-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] bg-white">Technologies & Platforms We Work With</h2>
            <p className="font-bold text-blue-100 max-w-3xl mx-auto pt-4 leading-relaxed bg-black/20 p-4 border-l-4 border-yellow-400">
              We continually discover and apply new methodologies and paradigms, ensuring we stay up to speed with the latest cutting-edge technologies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {/* Left Column (Web & Database) */}
            <div className="space-y-12">
               {/* Web Development */}
               <div>
                  <h3 className="font-black text-2xl mb-6 flex items-center gap-3">
                    <Monitor className="text-red-500" /> Web Development
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                     {[
                       { name: 'Vue.js', color: 'bg-[#FF4D4D]', text: 'text-white' },
                       { name: 'Django', color: 'bg-[#FF4D4D]', text: 'text-white' },
                       { name: 'Angular', color: 'bg-[#FF8A3D]', text: 'text-white' },
                       { name: 'Express', color: 'bg-[#00D285]' },
                       { name: 'jQuery', color: 'bg-[#FF4D4D]', text: 'text-white' },
                       { name: 'React', color: 'bg-[#FF8A3D]', text: 'text-white' },
                       { name: 'PHP', color: 'bg-[#FF4D4D]', text: 'text-white' },
                       { name: 'Laravel', color: 'bg-[#FF4D4D]', text: 'text-white' },
                     ].map((tech, i) => (
                       <div key={i} className={`aspect-square ${tech.color} ${tech.text || 'text-black'} border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col items-center justify-center p-2 text-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all cursor-default`}>
                          <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-black bg-white rounded-full flex mx-auto mb-2"></div>
                          <span className="font-bold text-xs md:text-sm uppercase">{tech.name}</span>
                       </div>
                     ))}
                  </div>
               </div>

               {/* Database */}
               <div>
                  <h3 className="font-black text-2xl mb-6 flex items-center gap-3">
                    <Layers className="text-blue-500" /> Database
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                     {[
                       { name: 'MySQL', color: 'bg-[#FF4D4D]', text: 'text-white' },
                       { name: 'Postgres', color: 'bg-[#FF4D4D]', text: 'text-white' },
                       { name: 'Oracle', color: 'bg-[#FF4D4D]', text: 'text-white' },
                       { name: 'MongoDB', color: 'bg-[#FF4D4D]', text: 'text-white' },
                       { name: 'Redis', color: 'bg-[#FF8A3D]', text: 'text-white' }
                     ].map((tech, i) => (
                       <div key={i} className={`aspect-square ${tech.color} ${tech.text || 'text-black'} border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col items-center justify-center p-2 text-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all cursor-default`}>
                          <div className="w-8 h-8 md:w-10 md:h-10 border-2 border-black bg-white rounded-full flex mx-auto mb-2"></div>
                          <span className="font-bold text-xs md:text-sm uppercase">{tech.name}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* Right Column (Mobile, DevOps, CMS) */}
            <div className="space-y-12">
               {/* Mobile Technology */}
               <div>
                  <h3 className="font-black text-2xl mb-6 flex items-center gap-3">
                    <Smartphone className="text-yellow-500" /> Mobile Technology
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                     {[
                       { name: 'iOS', color: 'bg-[#00D285]' },
                       { name: 'Android', color: 'bg-[#2D5BFF]', text: 'text-white' },
                       { name: 'Flutter', color: 'bg-[#2D5BFF]', text: 'text-white' }
                     ].map((tech, i) => (
                       <div key={i} className={`aspect-[4/3] ${tech.color} ${tech.text || 'text-black'} border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col items-center justify-center p-2 text-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all cursor-default`}>
                          <div className="w-8 h-8 border-2 border-black bg-white rounded-full flex mx-auto mb-2"></div>
                          <span className="font-bold text-xs uppercase">{tech.name}</span>
                       </div>
                     ))}
                  </div>
               </div>
               
               {/* CMS */}
               <div>
                  <h3 className="font-black text-2xl mb-6 flex items-center gap-3">
                    <Zap className="text-green-500" /> CMS
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                     {[
                       { name: 'WordPress', color: 'bg-[#2D5BFF]', text: 'text-white' },
                       { name: 'Magento', color: 'bg-[#2D5BFF]', text: 'text-white' },
                       { name: 'Shopify', color: 'bg-[#FF8A3D]', text: 'text-white' }
                     ].map((tech, i) => (
                       <div key={i} className={`aspect-[4/3] ${tech.color} ${tech.text || 'text-black'} border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col items-center justify-center p-2 text-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all cursor-default`}>
                          <div className="w-8 h-8 border-2 border-black bg-white rounded-full flex mx-auto mb-2"></div>
                          <span className="font-bold text-xs uppercase">{tech.name}</span>
                       </div>
                     ))}
                  </div>
               </div>

               {/* DevOps Cloud & Payment */}
               <div>
                  <h3 className="font-black text-2xl mb-6 flex items-center gap-3">
                    <Globe className="text-orange-500" /> Gateway, Cloud & DevOps
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                     {[
                       { name: 'Stripe', color: 'bg-[#2D5BFF]', text: 'text-white' },
                       { name: 'PayPal', color: 'bg-[#2D5BFF]', text: 'text-white' },
                       { name: 'Authorize', color: 'bg-[#FF8A3D]', text: 'text-white' }
                     ].map((tech, i) => (
                       <div key={i} className={`aspect-[4/3] ${tech.color} ${tech.text || 'text-black'} border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col items-center justify-center p-2 text-center hover:-translate-y-1 hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all cursor-default`}>
                          <div className="w-8 h-8 border-2 border-black bg-white rounded-full flex mx-auto mb-2"></div>
                          <span className="font-bold text-xs uppercase">{tech.name}</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Reasons to Choose Us */}
      <section className="py-24 px-6 bg-[#F4F7FE] border-y-8 border-black overflow-hidden relative">
        <Floating3D shapeType="box" color="#FFD335" className="absolute top-20 left-20 w-48 h-48 opacity-30" rotateSpeed={[0.4, 0.6]} />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto space-y-20 relative z-10"
        >
          <div className="text-center space-y-4">
            <p className="font-black text-red-500 uppercase tracking-widest text-lg mb-2">Features</p>
            <h2 className="text-4xl md:text-5xl font-black text-blue-900 border-b-4 border-yellow-400 inline-block pb-2 px-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] bg-white">
              Reasons to Choose Us
            </h2>
            <p className="font-bold text-gray-600 max-w-3xl mx-auto pt-4 leading-relaxed">
              We provide excellent services and maintain highest quality standards to ensure our clients success.
            </p>
          </div>

          <div className="relative">
             {/* Dashed connecting line background (Custom CSS) */}
             <div className="hidden lg:block absolute top-1/2 left-0 w-full border-t-4 border-dashed border-gray-400 -translate-y-1/2 z-0"></div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4 relative z-10">
                {[
                  { title: 'Learn with us', icon: <Monitor size={24} />, color: colors.blue },
                  { title: 'Best In Quality', icon: <CheckCircle2 size={24} />, color: colors.yellow },
                  { title: '24 x 7 Support', icon: <PhoneCall size={24} />, color: colors.orange },
                  { title: 'Happy Customers', icon: <Palette size={24} />, color: colors.green },
                  { title: 'Fast Delivery', icon: <Zap size={24} />, color: colors.red },
                  { title: 'Secure Projects', icon: <Layers size={24} />, color: colors.dark, textColor: 'text-white' }
                ].map((reason, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center gap-6 group">
                     {/* Circular Icon */}
                     <div className={`w-20 h-20 rounded-full border-4 border-black ${reason.color} ${reason.textColor || 'text-black'} flex items-center justify-center shadow-[6px_6px_0_0_rgba(0,0,0,1)] group-hover:-translate-y-2 group-hover:shadow-[10px_10px_0_0_rgba(0,0,0,1)] transition-all bg-white relative`}>
                        {reason.icon}
                        
                        {/* Number Indicator */}
                        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full border-2 border-black bg-white flex items-center justify-center font-black text-xs">
                          {idx + 1}
                        </div>
                     </div>
                     
                     <div className="bg-white border-2 border-black p-4 w-full shadow-[4px_4px_0_0_rgba(0,0,0,1)] min-h-[120px] flex flex-col justify-center">
                       <h3 className="font-black uppercase text-sm">{reason.title}</h3>
                       <p className="text-xs font-bold text-gray-500 mt-2">
                         Lorem ipsum dolor amet consectetur adipisicing.
                       </p>
                     </div>
                  </div>
                ))}
             </div>
          </div>
        </motion.div>
      </section>

      {/* Our Process - Development Lifecycle */}
      <section className="py-24 px-6 bg-white border-b-8 border-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 pointer-events-none -translate-x-1/2 translate-y-1/2"></div>
        
        {/* Animated 2D Star */}
        <motion.div 
          animate={{ rotate: -360 }} 
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 right-10 text-red-500 opacity-20 pointer-events-none -translate-y-1/2"
        >
          <svg width="200" height="200" viewBox="0 0 100 100">
            <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="currentColor" />
          </svg>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto space-y-16 relative z-10"
        >
          <div className="text-center space-y-4">
            <p className="font-black text-blue-600 uppercase tracking-widest text-lg mb-2">Development</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase text-black inline-block pb-2 px-4 bg-yellow-400 border-4 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] -rotate-1">
              Our Process
            </h2>
            <p className="font-bold text-gray-600 max-w-3xl mx-auto pt-4 leading-relaxed">
               Comprehensive development methodology from start to end ensuring an impeccable launch.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
             {[
               { no: '1', title: 'Start', bg: colors.blue },
               { no: '2', title: 'Analysis', bg: colors.orange },
               { no: '3', title: 'Designing', bg: colors.yellow },
               { no: '4', title: 'Development', bg: colors.green },
               { no: '5', title: 'Testing', bg: colors.red },
               { no: '6', title: 'Launch', bg: colors.blue }
             ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center relative group">
                   {/* Connective Line */}
                   {idx < 5 && (
                      <div className="hidden lg:block absolute top-[28px] left-[55%] w-full h-[4px] bg-black border-y-2 border-black z-0"></div>
                   )}
                   
                   <div className={`w-14 h-14 rounded-full border-4 border-black ${step.bg} ${step.bg === colors.dark || step.bg === colors.blue || step.bg === colors.red ? 'text-white' : 'text-black'} font-black text-xl flex items-center justify-center relative z-10 shadow-[4px_4px_0_0_rgba(0,0,0,1)] group-hover:scale-110 transition-transform`}>
                     {step.no}
                   </div>
                   
                   <div className="mt-6 bg-white border-2 border-black p-4 w-full h-full shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex items-center justify-center">
                     <span className="font-black text-sm uppercase">{step.title}</span>
                   </div>
                </div>
               ))}
          </div>
        </motion.div>
      </section>

      {/* Why Choose Us (5 Text Boxes Layout) */}
      <section className="py-24 px-6 bg-[#FF8A3D] text-black border-b-8 border-black relative overflow-hidden">
        <Floating3D shapeType="icosahedron" color="#ffffff" className="absolute -top-32 -right-32 w-[600px] h-[600px] opacity-20 mix-blend-overlay" rotateSpeed={[0.1, 0.15]} />
        
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ staggerChildren: 0.2 }}
           className="max-w-7xl mx-auto space-y-12 relative z-10"
        >
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-7xl font-black uppercase bg-white border-4 border-black inline-block px-8 py-4 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              Why Choose Us
            </h2>
            <p className="font-bold text-black max-w-2xl mx-auto bg-white border-2 border-black p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] mt-8">
              Because we don't just build software, we engineer digital transformations that scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
             {/* Box 1 */}
             <motion.div 
               whileHover={{ y: -8 }}
               className="bg-white border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-transform"
             >
               <h3 className="font-black text-2xl uppercase mb-4 text-blue-900">Unparalleled Expertise</h3>
               <p className="font-bold text-gray-700 leading-relaxed">
                 Our team comprises industry veterans who have dedicated years to mastering the nuances of modern development ecosystems. We don't just write code; we architect solutions that are built to last and designed to scale seamlessly with your growing business needs.
               </p>
             </motion.div>
             {/* Box 2 */}
             <motion.div 
               whileHover={{ y: -8 }}
               className="bg-white border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-transform"
             >
               <h3 className="font-black text-2xl uppercase mb-4 text-[#FF4D4D]">Commitment to Excellence</h3>
               <p className="font-bold text-gray-700 leading-relaxed">
                 Quality isn't just a buzzword for us—it's the core of everything we do. From rigorous code reviews to comprehensive automated testing protocols, we ensure that every product we deliver meets the highest standards of performance, security, and reliability.
               </p>
             </motion.div>
             {/* Box 3 */}
             <motion.div 
               whileHover={{ y: -8 }}
               className="bg-white border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-transform"
             >
               <h3 className="font-black text-2xl uppercase mb-4 text-[#00D285]">Collaborative Partnership</h3>
               <p className="font-bold text-gray-700 leading-relaxed">
                 We believe that the best results come from true partnerships. We work closely with you at every step, valuing your insights and adapting iteratively. This transparent, agile approach guarantees that the final product perfectly aligns with your strategic vision.
               </p>
             </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
             {/* Box 4 */}
             <motion.div 
               whileHover={{ y: -8 }}
               className="bg-white border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-transform"
             >
               <h3 className="font-black text-2xl uppercase mb-4 text-[#2D5BFF]">Unmatched Reliability & Support</h3>
               <p className="font-bold text-gray-700 leading-relaxed">
                 Launch day is just the beginning. Our dedicated support team provides continuous monitoring, immediate issue resolution, and proactive maintenance to ensure your platforms remain operational, secure, and fully optimized around the clock. Your peace of mind is our priority.
               </p>
             </motion.div>
             {/* Box 5 */}
             <motion.div 
               whileHover={{ y: -8 }}
               className="bg-white border-4 border-black p-8 shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-transform"
             >
               <h3 className="font-black text-2xl uppercase mb-4 text-[#FFD335]">Cost-Effective and Agile</h3>
               <p className="font-bold text-gray-700 leading-relaxed">
                 We leverage cutting-edge tools and highly optimized workflows to deliver premium solutions without the premium price tag. Our agile methodology ensures we eliminate waste and focus entirely on building high-impact features that deliver the maximum ROI for your organization.
               </p>
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Our Major Services (Tabbed Interface) */}
      <section className="py-24 px-6 bg-[#00D285] border-b-8 border-black relative overflow-hidden">
        <Floating3D shapeType="torus" color="#1A1A1A" className="absolute -right-20 -bottom-20 w-80 h-80 opacity-20" rotateSpeed={[0.3, 0.5]} />
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto space-y-16 relative z-10"
        >
          <div className="text-center space-y-4">
            <h2 className="text-5xl md:text-6xl font-black uppercase text-blue-900 border-b-8 border-yellow-400 inline-block pb-2">Our Major Services</h2>
            <p className="font-bold text-gray-700 max-w-2xl mx-auto">
              We offer comprehensive digital services to help your business grow and thrive in the modern landscape.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 border-4 border-black p-4 md:p-8 bg-[#F4F7FE] shadow-[12px_12px_0_0_rgba(0,0,0,1)]">
            {/* Tabs Sidebar */}
            <div className="flex flex-row lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 lg:w-1/3 min-w-max">
               {['Strategy', 'Design', 'Development', 'Marketing', 'Support'].map((tab) => (
                 <button 
                   key={tab}
                   onClick={() => setActiveTab(tab)}
                   className={`flex-1 lg:flex-none text-left px-6 py-4 border-4 border-black font-black uppercase transition-all shadow-[4px_4px_0_0_rgba(0,0,0,1)] ${activeTab === tab ? 'bg-black text-white translate-x-2' : 'bg-white hover:bg-gray-100'}`}
                 >
                   {tab}
                 </button>
               ))}
            </div>

            {/* Tab Content Area */}
            <div className="lg:w-2/3 bg-white border-4 border-black p-8 relative overflow-hidden min-h-[400px]">
               {/* Decorative Element */}
               <div className="absolute -right-16 -top-16 w-48 h-48 bg-yellow-400 rounded-full border-8 border-black z-0 pointer-events-none"></div>
               
               <div className="relative z-10 h-full flex flex-col justify-center space-y-6">
                 <h3 className="text-4xl font-black uppercase text-blue-900 border-l-[8px] border-black pl-4">
                   Digital {activeTab} 
                   <span className="block text-red-500 mt-2">Solutions & Architecture</span>
                 </h3>
                 <p className="font-bold text-gray-700 leading-relaxed text-lg max-w-xl">
                   {activeTab === 'Strategy' && "We build comprehensive roadmaps that align your business objectives with technological capabilities. Our strategic planning ensures that every digital initiative delivers measurable ROI and sustainable long-term growth."}
                   {activeTab === 'Design' && "Our design philosophy merges striking brutalist aesthetics with intuitive User Experience (UX) principles. We create memorable, high-converting interfaces that demand attention and drive user engagement."}
                   {activeTab === 'Development' && "From robust backend architectures to dynamic frontend interfaces, our engineering team utilizes the most advanced modern frameworks to build secure, scalable, and lightning-fast applications."}
                   {activeTab === 'Marketing' && "Data-driven marketing campaigns designed to cut through the noise. We leverage SEO, content strategy, and performance marketing to maximize your visibility and acquire high-value customers."}
                   {activeTab === 'Support' && "Post-launch, our dedicated maintenance team provides 24/7 monitoring, regular security patching, and continuous performance optimization to keep your digital assets running flawlessly."}
                 </p>
                 <div>
                   <button className="bg-black text-white px-8 py-4 border-4 border-transparent hover:bg-white hover:text-black hover:border-black font-black uppercase transition-all shadow-[6px_6px_0_0_rgba(255,0,0,1)] mt-4">
                     Explore {activeTab}
                   </button>
                 </div>
               </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 px-6 bg-[#FFD335] text-center border-b-8 border-black">
        <div className="max-w-4xl mx-auto space-y-8">
           <h2 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tighter">
             Have A Project In Mind? <br/>
             <span className="text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">Let's Get To Work.</span>
           </h2>
           <button className="bg-white text-black px-12 py-5 border-4 border-black font-black uppercase text-2xl shadow-[8px_8px_0_0_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all">
             Start Now
           </button>
        </div>
      </section>

      {/* FAQ & Contact Form Section */}
      <section className="py-24 px-6 bg-[#F4F7FE] border-b-8 border-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          
          {/* Left: FAQ Accordion */}
          <div className="space-y-8">
            <h2 className="text-5xl font-black uppercase text-blue-900 mb-12 border-b-8 border-yellow-400 inline-block pb-2">
              FAQs
            </h2>
            <div className="space-y-4">
              {[
                { q: "What's your typical project timeline?", a: "Most scalable web applications take between 8 to 12 weeks from initial strategy to final launch." },
                { q: "Do you offer post-launch maintenance?", a: "Yes, we provide tiered support plans including 24/7 server monitoring and regular security updates." },
                { q: "How do you handle project revisions?", a: "We work in agile sprints, allowing for continuous feedback and iterative design improvements." },
                { q: "What is your primary tech stack?", a: "We specialize in React, Node.js, Python, and scalable cloud architectures on AWS/GCP." }
              ].map((faq, idx) => (
                <div key={idx} className="bg-white border-4 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
                  <button 
                    onClick={() => setFaqOpen(faqOpen === idx ? null : idx)}
                    className="w-full text-left p-6 font-black text-lg uppercase flex justify-between items-center hover:bg-gray-50"
                  >
                    {faq.q}
                    <span className={`text-2xl transition-transform ${faqOpen === idx ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {faqOpen === idx && (
                    <div className="p-6 pt-0 font-bold text-gray-700 border-t-2 border-dashed border-gray-300">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white border-8 border-black p-8 md:p-12 shadow-[16px_16px_0_0_rgba(45,91,255,1)] relative">
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-red-500 rounded-full border-4 border-black flex items-center justify-center animate-bounce z-10">
              <span className="font-black text-white text-xl">!</span>
            </div>
            
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Get In Touch</h2>
            <p className="font-bold text-gray-500 mb-8">Fill out the form below and we'll be in touch.</p>
            
            <form className="space-y-6">
               <div>
                 <label className="font-black text-sm uppercase block mb-2">Name / Company</label>
                 <input type="text" className="w-full p-4 border-4 border-black focus:outline-none focus:bg-yellow-50 transition-colors font-bold" placeholder="Your Name" />
               </div>
               <div>
                 <label className="font-black text-sm uppercase block mb-2">Email Address</label>
                 <input type="email" className="w-full p-4 border-4 border-black focus:outline-none focus:bg-yellow-50 transition-colors font-bold" placeholder="hello@company.com" />
               </div>
               <div>
                 <label className="font-black text-sm uppercase block mb-2">Project Details</label>
                 <textarea rows={4} className="w-full p-4 border-4 border-black focus:outline-none focus:bg-yellow-50 transition-colors font-bold" placeholder="Tell us about your goals..."></textarea>
               </div>
               <button type="button" className="w-full bg-black text-white p-5 font-black uppercase text-xl border-4 border-black hover:bg-white hover:text-black transition-all shadow-[6px_6px_0_0_rgba(0,210,133,1)]">
                 Send Message
               </button>
            </form>
          </div>

        </div>
      </section>

    </>
  );
};

export default Home;
