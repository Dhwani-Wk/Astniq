import React, { useState } from 'react';
import { Menu, X, Code, Database, Globe, Layers, PhoneCall, Cpu, Smartphone, Layout, PenTool, TrendingUp, ChevronDown, Brain, Star, Lightbulb, User, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  let menuTimeout = null;

  const handleMenuEnter = (menu) => {
    if (menuTimeout) clearTimeout(menuTimeout);
    setActiveMenu(menu);
  };

  const handleMenuLeave = () => {
    menuTimeout = setTimeout(() => {
      setActiveMenu(null);
      setExpandedCategory(null);
    }, 150);
  };

  const menuData = {
    innovate: [
      {
        id: 'ai',
        title: 'Artificial Intelligence',
        icon: <Cpu size={20} />,
        color: 'bg-[#FF4D4D]',
        items: [
          'Artificial Intelligence',
          'NLP',
          'Generative AI',
          'Robotics Process Automation',
          'MLOPS',
          'Machine Learning',
          'Devops',
          'Computer Vision'
        ]
      },
      {
        id: 'data',
        title: 'Data',
        icon: <Database size={20} />,
        color: 'bg-[#5B8DFF]',
        items: [
          'Data Analytics',
          'Data Migration',
          'Data Science',
          'Data Engineering',
          'Big Data',
          'Database Management'
        ]
      },
      {
        id: 'design',
        title: 'Designing',
        icon: <PenTool size={20} />,
        color: 'bg-[#FFF3B2]',
        items: [
          'UI/UX',
          'Responsive Web Design',
          'Mobile App Design',
          'Wireframe Designing'
        ]
      },
      {
        id: 'inbound',
        title: 'Inbound Services',
        icon: <Activity size={20} />,
        color: 'bg-[#A8E2E5]',
        items: [
          'Digital Marketing Strategy',
          'SEO Services',
          'Content Marketing',
          'Social Media Management'
        ]
      },
      {
        id: 'outbound',
        title: 'Outbound Services',
        icon: <PhoneCall size={20} />,
        color: 'bg-[#FFFF00]', // Bright yellow from screenshot
        items: [
          'Direct Email Marketing',
          'Telemarketing Operations',
          'Targeted Advertising',
          'Lead Generation'
        ]
      },
      {
        id: 'nft',
        title: 'NFT',
        icon: <Database size={20} />,
        color: 'bg-[#EAFCC7]',
        items: [
          'OpenSea Clone Service',
          'Decentraland Clone Service',
          'NFT Marketplace For Memes',
          'CoinMarketCap Clone Service',
          'NFT Minting Platform Service',
          'NFT Marketing Strategy Company',
          'SuperRare Clone Service',
          'Whitelable NFT Marketplace',
          'Rarible Clone App'
        ]
      }
    ],
    scale: [
      {
        id: 'dev',
        title: 'Development',
        icon: <Code size={20} />,
        color: 'bg-[#FF8888]', // Lighter red
        items: [
          'Frontend Angular',
          'React Solutions',
          'Mobile iOS/Android'
        ]
      },
      {
        id: 'consulting',
        title: 'Consulting',
        icon: <Lightbulb size={20} />,
        color: 'bg-[#FF9933]', // Orange
        items: [
          'IT Strategy Planning',
          'Digital Transformation',
          'Technical Auditing'
        ]
      },
      {
        id: 'other',
        title: 'Other Services',
        icon: <Layout size={20} />,
        color: 'bg-[#FFD75E]',
        items: [
          'Technical Support',
          'System Integration'
        ]
      },
      {
        id: 'hr',
        title: 'HR Services',
        icon: <User size={20} />,
        color: 'bg-[#6BEB8F]',
        items: [
          'Talent Acquisition',
          'Tech Staff Augmentation'
        ]
      },
      {
        id: 'experience',
        title: 'Experience Management',
        icon: <Star size={20} />,
        color: 'bg-[#FFFF00]', // Bright Yellow
        items: [
          'Customer Experience',
          'Employee Journey Setup'
        ]
      },
      {
        id: 'trading',
        title: 'Trading',
        icon: <TrendingUp size={20} />,
        color: 'bg-[#63C2FF]', // Light blue
        items: [
          'Algorithm Development',
          'Automated Trading Bots'
        ]
      }
    ]
  };

  const RibbonItem = ({ data, isExpanded, onToggle, indexDelay }) => (
    <motion.div 
      initial={{ opacity: 0, x: -30, rotateX: -20 }}
      animate={{ opacity: 1, x: 0, rotateX: 0 }}
      transition={{ delay: indexDelay * 0.1, type: "spring", stiffness: 300, damping: 20 }}
      className="relative mb-3 group w-full pl-4 pr-2"
    >
      {/* 3D shadow layer using clip-path */}
      <div 
        className="absolute top-1.5 left-5 w-[calc(100%-1.1rem)] h-[52px] bg-black z-0 pointer-events-none transition-transform group-hover:translate-x-1 group-hover:translate-y-1"
        style={{ clipPath: 'polygon(15px 0, 100% 0, 100% 100%, 0 100%)' }}
      />
      
      {/* Front active layer using clip-path for that specific angled ribbon edge */}
      <div 
        onClick={() => onToggle(data.id)}
        className={`relative z-10 ${data.color} h-[52px] border-4 border-black pl-8 pr-4 cursor-pointer flex items-center justify-between hover:-translate-y-1 hover:translate-x-1 active:translate-y-1 active:translate-x-1 transition-transform`}
        style={{ clipPath: 'polygon(15px 0, 100% 0, 100% 100%, 0 100%)' }}
      >
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 15 }}
            className="bg-white p-1 rounded-sm border-2 border-black rotate-[-5deg]"
          >
            {data.icon}
          </motion.div>
          <span className="font-black text-black uppercase tracking-tight">{data.title}</span>
        </div>
        <div className="bg-white w-7 h-7 rounded-full border-[3px] border-black flex items-center gap-[2px] justify-center border-dashed">
             <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
               <ChevronDown className="w-4 h-4" strokeWidth={3} />
             </motion.div>
        </div>
      </div>
      
      {/* Dropdown Accordion Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "anticipate" }}
            className="overflow-hidden border-[3px] border-t-0 border-black bg-white mx-4 relative z-0 origin-top"
          >
            <ul className="py-2">
              {data.items.map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="px-6 py-2 pb-3 pt-3 hover:bg-gray-100 cursor-pointer font-bold text-sm text-black flex items-center gap-3 relative group/item"
                >
                  <motion.div 
                    initial={{ scale: 0.5 }}
                    whileInView={{ scale: 1 }}
                    className="w-1.5 h-1.5 rounded-full border-2 border-black flex-shrink-0 group-hover/item:bg-black transition-colors" 
                  />
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  const colors = {
    blue: 'bg-[#2D5BFF]',
    dark: 'bg-[#1A1A1A]',
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b-8 border-black shadow-[0_8px_0_0_rgba(0,0,0,1)]">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between relative">
        <Link to="/" className="flex items-center gap-3 group cursor-pointer">
          <div className={`w-12 h-12 ${colors.blue} border-4 border-black flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-[4px_4px_0_0_rgba(0,0,0,1)]`}>
            <span className="text-white font-black text-2xl italic underline decoration-yellow-400">A</span>
          </div>
          <span className="font-black text-3xl tracking-tighter uppercase italic text-black">Astniq</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-black uppercase text-sm">
          <Link to="/" className="relative group px-2 text-black">
            <span className="relative z-10">Home</span>
            <span className="absolute bottom-0 left-0 w-0 h-2 bg-yellow-400 -z-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
          {/* Services Dropdown Trigger */}
          <div 
            className="relative"
            onMouseEnter={() => handleMenuEnter('services')}
            onMouseLeave={handleMenuLeave}
          >
            <Link to="/service" className="relative group px-2 text-black flex items-center gap-1 cursor-pointer">
              <span className="relative z-10">Services</span>
              <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
              <span className="absolute bottom-0 left-0 w-0 h-2 bg-yellow-400 -z-0 group-hover:w-full transition-all duration-300"></span>
            </Link>
            
            {/* Mega Menu Overlay */}
            <AnimatePresence>
              {activeMenu === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-[80px] -left-[200px] md:-left-[350px] w-[90vw] md:w-[800px] lg:w-[900px] bg-white border-[12px] border-black shadow-[20px_20px_0_0_#111111] z-50 overflow-hidden hidden md:block mt-4" // increased border/shadow for brutalism
                >
                  
                  {/* Structural Columns Container */}
                  <div className="flex flex-col md:flex-row relative">
                    
                    {/* Innovate Left Column */}
                    <div className="w-full md:w-1/2 p-10 pr-12 border-r-[12px] border-black bg-white overflow-y-auto max-h-[80vh] scrollbar-hide">
                      <motion.div 
                        initial={{ opacity: 0, y: -20, rotate: -15 }}
                        animate={{ opacity: 1, y: 0, rotate: -2 }}
                        transition={{ delay: 0.1, type: "spring", bounce: 0.6, duration: 0.8 }}
                        className="inline-block bg-[#FFD335] border-[4px] border-black px-4 py-1.5 mb-8 shadow-[6px_6px_0_0_#111111]"
                      >
                        <h3 className="font-black text-2xl uppercase tracking-widest text-[#111111]">Innovate</h3>
                      </motion.div>
                      <div className="flex flex-col gap-4">
                        {menuData.innovate.map((cat, idx) => (
                          <RibbonItem 
                            key={cat.id} 
                            data={cat} 
                            isExpanded={expandedCategory === cat.id}
                            onToggle={(id) => setExpandedCategory(expandedCategory === id ? null : id)}
                            indexDelay={idx}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Scale Right Column */}
                    <div className="w-full md:w-1/2 p-10 pl-12 bg-white overflow-y-auto max-h-[80vh] scrollbar-hide">
                      <motion.div 
                        initial={{ opacity: 0, y: -20, rotate: 15 }}
                        animate={{ opacity: 1, y: 0, rotate: 2 }}
                        transition={{ delay: 0.2, type: "spring", bounce: 0.6, duration: 0.8 }}
                        className="inline-block bg-[#00D285] border-[4px] border-black px-4 py-1.5 mb-8 shadow-[6px_6px_0_0_#111111]"
                      >
                        <h3 className="font-black text-2xl uppercase tracking-widest text-[#111111]">Scale</h3>
                      </motion.div>
                      <div className="flex flex-col gap-4">
                        {menuData.scale.map((cat, idx) => (
                          <RibbonItem 
                            key={cat.id} 
                            data={cat} 
                            isExpanded={expandedCategory === cat.id}
                            onToggle={(id) => setExpandedCategory(expandedCategory === id ? null : id)}
                            indexDelay={idx + 3} // Add delay so right column trails the left column
                          />
                        ))}
                      </div>
                    </div>

                    {/* Fun decorative divider pill */}
                    <motion.div 
                      key="x-pill"
                      animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                      transition={{ 
                        rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                      }}
                      className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 bg-black text-white w-12 h-12 flex items-center justify-center font-black rounded-full text-lg box-content border-[6px] border-white shadow-[0_0_0_6px_rgba(0,0,0,1)] z-40 pointer-events-none"
                    >
                      X
                    </motion.div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link to="/technologies" className="relative group px-2 text-black">
            <span className="relative z-10">Technologies</span>
            <span className="absolute bottom-0 left-0 w-0 h-2 bg-yellow-400 -z-0 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <a href="#" className="relative group px-2 text-black">
            <span className="relative z-10">About</span>
            <span className="absolute bottom-0 left-0 w-0 h-2 bg-yellow-400 -z-0 group-hover:w-full transition-all duration-300"></span>
          </a>
          <button className={`${colors.dark} text-white px-8 py-3 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:translate-y-2`}>
            Let's Talk
          </button>
        </div>

        <button className="md:hidden p-3 border-4 border-black bg-yellow-400 text-black" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-white border-b-8 border-black p-6 flex flex-col gap-6 font-black uppercase shadow-[0_8px_0_0_rgba(0,0,0,1)] z-40">
           <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-2xl text-black hover:bg-yellow-400 p-2 border-2 border-transparent hover:border-black transition-all">Home</Link>
           <Link to="/service" onClick={() => setIsMenuOpen(false)} className="text-2xl text-black hover:bg-yellow-400 p-2 border-2 border-transparent hover:border-black transition-all">Services</Link>
           <Link to="/technologies" onClick={() => setIsMenuOpen(false)} className="text-2xl text-black hover:bg-yellow-400 p-2 border-2 border-transparent hover:border-black transition-all">Technologies</Link>
           <a href="#" className="text-2xl text-black hover:bg-yellow-400 p-2 border-2 border-transparent hover:border-black transition-all">About</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
