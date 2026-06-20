"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { 
  Flame, 
  Droplet, 
  Zap, 
  Battery, 
  Sparkles, 
  Gamepad2, 
  Dumbbell, 
  Code, 
  Compass, 
  Check, 
  ShoppingBag, 
  AlertTriangle,
  ArrowRight,
  ShieldAlert
} from "lucide-react";

const FRAME_COUNT = 147;
const currentFrame = (index) => `/Images/ezgif-frame-${(index + 1).toString().padStart(3, "0")}.png`;

const FLAVORS = [
  {
    id: "original",
    name: "Dragon Original",
    desc: "The classic beast. Dark, intense, and unfiltered energy to fuel your longest battles.",
    caffeine: "160mg",
    taurine: "1000mg",
    sugar: "54g",
    themeColor: "#ff2a00",
    themeGlow: "rgba(255, 42, 0, 0.5)",
    themeGlowSoft: "rgba(255, 42, 0, 0.2)",
    img: "/Images/products/original.png"
  },
  {
    id: "sugar-free",
    name: "Dragon Sugar Free",
    desc: "Pure energy, zero limits. Light, crisp classic taste without the heavy sugar crash.",
    caffeine: "160mg",
    taurine: "1000mg",
    sugar: "0g",
    themeColor: "#00d9ff",
    themeGlow: "rgba(0, 217, 255, 0.5)",
    themeGlowSoft: "rgba(0, 217, 255, 0.2)",
    img: "/Images/products/sugar-free.png"
  },
  {
    id: "blood-orange",
    name: "Dragon Blood Orange",
    desc: "Fiery citrus punch. Rich blood orange flavor infused with natural caffeine and L-Carnitine.",
    caffeine: "150mg",
    taurine: "800mg",
    sugar: "48g",
    themeColor: "#ff7700",
    themeGlow: "rgba(255, 119, 0, 0.5)",
    themeGlowSoft: "rgba(255, 119, 0, 0.2)",
    img: "/Images/products/blood-orange.png"
  },
  {
    id: "tropical",
    name: "Dragon Tropical",
    desc: "A wild explosion of exotic fruits. Juicy, refreshing, and electrifyingly carbonated.",
    caffeine: "150mg",
    taurine: "800mg",
    sugar: "50g",
    themeColor: "#dfff00",
    themeGlow: "rgba(223, 255, 0, 0.5)",
    themeGlowSoft: "rgba(223, 255, 0, 0.2)",
    img: "/Images/products/tropical.png"
  }
];

const INGREDIENTS = [
  {
    id: "caffeine",
    title: "Natural Caffeine",
    icon: Zap,
    desc: "Extracted from green tea and coffee beans, providing a cleaner, sustained mental focus that helps block fatigue without causing the jitters."
  },
  {
    id: "taurine",
    title: "L-Taurine & Carnitine",
    icon: Flame,
    desc: "Crucial amino acids that support cardiovascular health, muscle endurance during high-intensity sessions, and speed up muscular lactic acid clearance."
  },
  {
    id: "vitamins",
    title: "B-Vitamin Complex",
    icon: Battery,
    desc: "Contains 100% daily value of B3, B6, and B12 to optimize your cellular energy production and maintain a healthy nervous system."
  },
  {
    id: "ginseng",
    title: "Panax Ginseng Root",
    icon: Sparkles,
    desc: "An ancient adaptogen that helps the body adapt to physical and mental stress, keeping you calm, focused, and performing at your peak."
  }
];

const CALCULATOR_ACTIVITIES = [
  {
    id: "gaming",
    label: "Gaming",
    icon: Gamepad2,
    recFlavor: "sugar-free",
    stats: { adrenaline: 75, focus: 95, hydration: 60, crash: 10 }
  },
  {
    id: "workout",
    label: "Gym Workout",
    icon: Dumbbell,
    recFlavor: "original",
    stats: { adrenaline: 98, focus: 85, hydration: 80, crash: 40 }
  },
  {
    id: "coding",
    label: "Coding",
    icon: Code,
    recFlavor: "sugar-free",
    stats: { adrenaline: 50, focus: 98, hydration: 70, crash: 5 }
  },
  {
    id: "driving",
    label: "Long Drive",
    icon: Compass,
    recFlavor: "blood-orange",
    stats: { adrenaline: 85, focus: 90, hydration: 75, crash: 25 }
  }
];

const TESTIMONIALS = [
  {
    name: "Marcus V.",
    role: "Competitive Powerlifter",
    quote: "Dragon Original is my go-to pre-workout. The energy is intense, smooth, and lets me push through heavy squats without hitting a wall.",
    rating: 5,
    avatar: "MV"
  },
  {
    name: "Sarah 'Viper' K.",
    role: "Esport Athlete",
    quote: "Zero sugar is a game changer for long tournaments. Dragon Sugar Free keeps my reaction times instant and my focus razor-sharp.",
    rating: 5,
    avatar: "SK"
  },
  {
    name: "Alex Mercer",
    role: "Software Architect",
    quote: "Writing thousands of lines of code under tight deadlines requires absolute clarity. Dragon keeps the brain fires burning past 2 AM.",
    rating: 5,
    avatar: "AM"
  }
];

const INGREDIENT_GLOWS = {
  caffeine: "rgba(255, 42, 0, 0.6)",
  taurine: "rgba(255, 119, 0, 0.6)",
  vitamins: "rgba(0, 217, 255, 0.6)",
  ginseng: "rgba(223, 255, 0, 0.6)"
};

export default function Home() {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loadedImages, setLoadedImages] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Custom Interactive Section States
  const [activeIngredient, setActiveIngredient] = useState("caffeine");
  const [calcActivity, setCalcActivity] = useState("gaming");
  const [calcDuration, setCalcDuration] = useState(4);
  const [orderFlavor, setOrderFlavor] = useState("original");
  const [orderPack, setOrderPack] = useState("12");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", address: "" });
  const [menuOpen, setMenuOpen] = useState(false);

  // Manage body scroll lock and Lenis state when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
      window.lenisInstance?.stop();
    } else {
      document.body.classList.remove("menu-open");
      window.lenisInstance?.start();
    }
    return () => {
      document.body.classList.remove("menu-open");
      window.lenisInstance?.start();
    };
  }, [menuOpen]);

  // Preload images
  useEffect(() => {
    const loaded = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new window.Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        setLoadedImages(loadedCount);
        if (loadedCount === FRAME_COUNT) {
          setIsReady(true);
        }
      };
      loaded.push(img);
    }
    setImages(loaded);
  }, []);

  // Setup GSAP ScrollTrigger and Lenis
  useEffect(() => {
    if (!isReady || images.length === 0) return;

    // Initialize Lenis for smooth scrolling with proper configuration
    let lenis;
    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
        wheelMultiplier: 1,
        normalizeWheel: true,
        autoResize: true,
        lerp: 0.1,
      });
      window.lenisInstance = lenis;
    } catch (error) {
      console.warn('Lenis initialization failed, falling back to native scrolling:', error);
      lenis = null;
    }

    // Register ScrollTrigger plugin and configure for Lenis
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      // Tell ScrollTrigger to use Lenis for scrolling
      ScrollTrigger.scrollerProxy(window, {
        scrollTop(value) {
          if (arguments.length) {
            lenis.scrollTo(value, { immediate: true });
          }
          return lenis.scroll || 0;
        },
        getBoundingClientRect() {
          return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
        }
      });

      // Sync ScrollTrigger with Lenis
      lenis.on('scroll', ScrollTrigger.update);

      // Start Lenis RAF loop with GSAP ticker integration
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);
    }

    // Setup canvas
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    // Render function
    const render = (index) => {
      if (!images[index] || !images[index].complete) return;

      const img = images[index];

      // Calculate aspect ratios to maintain image coverage (object-fit: cover equivalent)
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasRatio > imgRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        drawHeight = canvas.height;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      }

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Initial render
    render(0);

    // Wait for next tick to ensure DOM is ready, then setup ScrollTrigger
    requestAnimationFrame(() => {
      // Create GSAP timeline for animation with proper ScrollTrigger setup
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=300%", // 3x viewport height for smooth animation
          scrub: 1, // Smooth scrubbing
          pin: true, // Pin the hero section
          anticipatePin: 1, // Anticipate pinning for smoother experience
          invalidateOnRefresh: true, // Recalculate on resize
          markers: false, // Set to true for debugging
          scroller: window, // Use the Lenis scroller proxy
          onUpdate: (self) => {
            const progress = self.progress;
            const frameIndex = Math.min(
              FRAME_COUNT - 1,
              Math.max(0, Math.floor(progress * FRAME_COUNT))
            );
            requestAnimationFrame(() => render(frameIndex));
          },
        }
      });

      // Animate all overlay components dynamically synchronized inside the main timeline
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      const isSmallMobile = typeof window !== "undefined" && window.innerWidth < 480;
      const heroBlurVal = isSmallMobile ? "blur(2px)" : isMobile ? "blur(3px)" : "blur(10px)";
      const featureBlurVal = isSmallMobile ? "blur(1px)" : isMobile ? "blur(2px)" : "blur(8px)";

      // Select feature box DOM elements
      const featureBoxes = heroRef.current.querySelectorAll('.feature-box');

      // Initialize styling presets for smooth scrub starting frames with GPU acceleration
      gsap.set(".hero-section", { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", force3D: true });
      gsap.set(".scroll-indicator", { opacity: 1, y: 0, filter: "blur(0px)", force3D: true });
      gsap.set(featureBoxes, { opacity: 0, force3D: true });
      gsap.set(featureBoxes[0], { x: isMobile ? 0 : -60, y: isMobile ? 30 : 0, force3D: true });
      gsap.set(featureBoxes[1], { x: isMobile ? 0 : 60, y: isMobile ? 30 : 0, force3D: true });
      gsap.set(featureBoxes[2], { x: isMobile ? 0 : -60, y: isMobile ? 30 : 0, force3D: true });
      gsap.set(".end-section", { opacity: 0, y: 50, scale: 0.95, force3D: true });

      // Step 1: Smooth fade out of title, subtitles, and indicators (0% -> 35% scroll)
      // Hero text fades progressively throughout the animation
      tl.to(".hero-section", {
        opacity: 0,
        y: -80,
        scale: 0.95,
        filter: heroBlurVal,
        duration: 0.35,
        ease: "power2.inOut",
        overwrite: "auto",
        force3D: true
      }, 0)
      .to(".scroll-indicator", {
        opacity: 0,
        y: -40,
        filter: isMobile ? "none" : "blur(5px)",
        duration: 0.3,
        ease: "power2.inOut",
        overwrite: "auto",
        force3D: true
      }, 0)

      // Step 2: Staggered feature box 1 (35% -> 50% scroll)
      .to(featureBoxes[0], {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.15,
        ease: "power2.out",
        force3D: true,
        overwrite: "auto"
      }, 0.35)
      .to(featureBoxes[0], {
        opacity: 0,
        y: isMobile ? -30 : -60,
        filter: featureBlurVal,
        duration: 0.1,
        ease: "power2.in",
        force3D: true,
        overwrite: "auto"
      }, 0.5)

      // Step 3: Staggered feature box 2 (52% -> 67% scroll)
      .to(featureBoxes[1], {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.15,
        ease: "power2.out",
        force3D: true,
        overwrite: "auto"
      }, 0.52)
      .to(featureBoxes[1], {
        opacity: 0,
        y: isMobile ? -30 : -60,
        filter: featureBlurVal,
        duration: 0.1,
        ease: "power2.in",
        force3D: true,
        overwrite: "auto"
      }, 0.67)

      // Step 4: Staggered feature box 3 (69% -> 84% scroll)
      .to(featureBoxes[2], {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.15,
        ease: "power2.out",
        force3D: true,
        overwrite: "auto"
      }, 0.69)
      .to(featureBoxes[2], {
        opacity: 0,
        y: isMobile ? -30 : -60,
        filter: featureBlurVal,
        duration: 0.1,
        ease: "power2.in",
        force3D: true,
        overwrite: "auto"
      }, 0.84)

      // Step 5: Unleash Beast End CTA Card (85% -> 100% scroll)
      .to(".end-section", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.15,
        ease: "power2.out",
        force3D: true,
        overwrite: "auto"
      }, 0.85);

      // Handle resize
      const handleResize = () => {
        resizeCanvas();
        ScrollTrigger.refresh();
      };

      window.addEventListener("resize", handleResize);
    });

    // Cleanup function
    return () => {
      if (lenis) {
        lenis.destroy();
      }
      gsap.ticker.remove(gsap.ticker);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      ScrollTrigger.clearScrollMemory();
    };
  }, [images, isReady]);

  // Handle scroll trigger via navigation header
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element && window.lenisInstance) {
      window.lenisInstance.scrollTo(element, { offset: -60 });
    } else if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Fuel Calculator recommending values logic
  const selectedActivity = CALCULATOR_ACTIVITIES.find(a => a.id === calcActivity) || CALCULATOR_ACTIVITIES[0];
  const recommendedFlavorObj = FLAVORS.find(f => f.id === selectedActivity.recFlavor) || FLAVORS[0];

  // Stats calculation formulas based on selected activity and session duration slider
  const adrenalineVal = Math.min(100, Math.round(selectedActivity.stats.adrenaline * (calcDuration >= 4 ? 1 : 0.8)));
  const focusVal = Math.min(100, Math.round(selectedActivity.stats.focus * (calcDuration <= 5 ? 1 : 1.25 - (calcDuration * 0.05))));
  const hydrationVal = Math.max(10, Math.round(selectedActivity.stats.hydration - (calcDuration * 3.5)));
  const crashRiskVal = Math.min(100, Math.max(0, Math.round(selectedActivity.stats.crash * (calcDuration / 4))));

  // Handle Order Submit Form Success
  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.address) {
      alert("Please fill in all the details to unleash the dragon!");
      return;
    }
    setOrderSuccess(true);
  };

  const progress = Math.round((loadedImages / FRAME_COUNT) * 100);

  return (
    <div className="main-wrapper">
      {/* Loading overlay */}
      {progress < 100 && (
        <div className="loading-overlay">
          <div className="loader"></div>
          <div className="loading-text">UNLEASH THE DRAGON {progress}%</div>
        </div>
      )}

      {/* Floating Navigation Header */}
      <header className="nav-header">
        <div className="nav-container">
          <a href="#" className="nav-logo" onClick={(e) => { setMenuOpen(false); handleNavClick(e, "hero"); }}>
            <Flame size={26} strokeWidth={2.5} style={{ color: "#ff2a00" }} />
            DRAGON ENERGY
          </a>
          <ul className="nav-links">
            <li className="nav-link"><a href="#flavors" onClick={(e) => handleNavClick(e, "flavors")}>Flavors</a></li>
            <li className="nav-link"><a href="#ingredients" onClick={(e) => handleNavClick(e, "ingredients")}>Ingredients</a></li>
            <li className="nav-link"><a href="#calculator" onClick={(e) => handleNavClick(e, "calculator")}>Fuel Calc</a></li>
            <li className="nav-link"><a href="#testimonials" onClick={(e) => handleNavClick(e, "testimonials")}>Horde</a></li>
          </ul>
          <a href="#order" className="nav-cta" onClick={(e) => handleNavClick(e, "order")}>ORDER NOW</a>
          
          {/* Mobile Hamburger Button */}
          <button 
            className={`mobile-menu-btn ${menuOpen ? "open" : ""}`} 
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Mobile Glassmorphic Overlay Menu */}
      <div className={`mobile-menu-overlay ${menuOpen ? "open" : ""}`}>
        <ul className="mobile-nav-links">
          <li className="mobile-nav-link">
            <a 
              href="#flavors" 
              onClick={(e) => { 
                setMenuOpen(false); 
                handleNavClick(e, "flavors"); 
              }}
            >
              Flavors
            </a>
          </li>
          <li className="mobile-nav-link">
            <a 
              href="#ingredients" 
              onClick={(e) => { 
                setMenuOpen(false); 
                handleNavClick(e, "ingredients"); 
              }}
            >
              Ingredients
            </a>
          </li>
          <li className="mobile-nav-link">
            <a 
              href="#calculator" 
              onClick={(e) => { 
                setMenuOpen(false); 
                handleNavClick(e, "calculator"); 
              }}
            >
              Fuel Calc
            </a>
          </li>
          <li className="mobile-nav-link">
            <a 
              href="#testimonials" 
              onClick={(e) => { 
                setMenuOpen(false); 
                handleNavClick(e, "testimonials"); 
              }}
            >
              Horde
            </a>
          </li>
          <li className="mobile-nav-link" style={{ marginTop: "2rem" }}>
            <a 
              href="#order" 
              className="mobile-nav-cta" 
              onClick={(e) => { 
                setMenuOpen(false); 
                handleNavClick(e, "order"); 
              }}
            >
              ORDER NOW
            </a>
          </li>
        </ul>
      </div>

      {/* Hero Section with ScrollTrigger */}
      <section ref={heroRef} id="hero" className="hero-section-pinned">
        <canvas ref={canvasRef} className="sequence-canvas" />

        <div className="content-overlay">
          <div className="hero-section">
            <h1 className="hero-title">DRAGON ENERGY</h1>
            <p className="hero-subtitle">Feel the fire. Taste the power.</p>
          </div>

          <div className="scroll-indicator">
            <span>SCROLL TO IGNITE</span>
            <div className="scroll-arrow"></div>
          </div>

          <div className="features-container">
            <div className="feature-box left">
              <div className="feature">
                <h2>100% PURE ADRENALINE</h2>
                <p>Formulated for extreme performance and unyielding stamina.</p>
              </div>
            </div>

            <div className="feature-box right">
              <div className="feature">
                <h2>EXPLOSIVE FLAVOR</h2>
                <p>A bold, electrifying taste that wakes up your senses instantly.</p>
              </div>
            </div>

            <div className="feature-box left" style={{top: '55vh'}}>
              <div className="feature">
                <h2>ZERO SUGAR CRASH</h2>
                <p>Sustained energy that keeps you focused without the heavy crash.</p>
              </div>
            </div>
          </div>

          <div className="end-section">
            <h2 className="end-title">AWAKEN YOUR INNER BEAST</h2>
            <button className="cta-button" onClick={(e) => handleNavClick(e, "order")}>ORDER NOW</button>
          </div>
        </div>
      </section>

      {/* Section: Flavors (Select Your Beast) */}
      <section id="flavors" className="section-padding flavors-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Product Lineup</span>
            <h2 className="section-title title-glow">Select Your Beast</h2>
            <p className="section-desc">Four distinct, high-impact flavors loaded with premium ingredients and designed to conquer any challenge.</p>
          </div>

          <div className="flavors-grid">
            {FLAVORS.map(flavor => (
              <div 
                key={flavor.id} 
                className="flavor-card"
                style={{
                  "--theme-color": flavor.themeColor,
                  "--theme-glow": flavor.themeGlow,
                  "--theme-glow-soft": flavor.themeGlowSoft
                }}
              >
                <div className="flavor-img-wrap">
                  <img src={flavor.img} alt={flavor.name} className="flavor-img" />
                </div>
                <h3 className="flavor-title">{flavor.name}</h3>
                <p className="flavor-desc">{flavor.desc}</p>
                <div className="flavor-specs">
                  <div className="spec-item">
                    <span className="spec-val">{flavor.caffeine}</span>
                    <span className="spec-lbl">Caffeine</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-val">{flavor.taurine}</span>
                    <span className="spec-lbl">Taurine</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-val">{flavor.sugar}</span>
                    <span className="spec-lbl">Sugar</span>
                  </div>
                </div>
                <button 
                  className="flavor-buy-btn"
                  onClick={(e) => {
                    setOrderFlavor(flavor.id);
                    handleNavClick(e, "order");
                  }}
                >
                  Buy Flavor
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Ingredients (The Fire Inside) */}
      <section id="ingredients" className="section-padding ingredients-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Inside The Dragon</span>
            <h2 className="section-title title-glow">The Fire Inside</h2>
            <p className="section-desc">No secret formulas. Just high-grade clean energy elements engineered to sustain absolute performance.</p>
          </div>

          <div className="ingredients-container">
            {/* Molecular visualizer */}
            <div className="ingredients-visualizer">
              <div 
                className="visualizer-nucleus" 
                style={{ 
                  boxShadow: `0 0 50px ${INGREDIENT_GLOWS[activeIngredient]}`,
                  background: `radial-gradient(circle, #fff 0%, ${INGREDIENTS.find(i => i.id === activeIngredient).icon === Zap ? "#ff2a00" : "#ffaa00"} 80%)`
                }}
              >
                ACTIVE
              </div>
              <div className="visualizer-orbit orbit-1">
                <div className="orbit-node"></div>
              </div>
              <div className="visualizer-orbit orbit-2">
                <div className="orbit-node"></div>
                <div className="orbit-node"></div>
                <div className="orbit-node"></div>
              </div>
            </div>

            {/* Accordion list */}
            <div className="ingredients-list">
              {INGREDIENTS.map(ing => {
                const IconComponent = ing.icon;
                const isActive = activeIngredient === ing.id;
                return (
                  <div 
                    key={ing.id} 
                    className={`ingredient-item ${isActive ? "active" : ""}`}
                    onClick={() => setActiveIngredient(ing.id)}
                  >
                    <div className="ingredient-header">
                      <div className="ingredient-icon-wrap">
                        <IconComponent size={22} />
                      </div>
                      <h3 className="ingredient-title-text">{ing.title}</h3>
                    </div>
                    <p className="ingredient-desc">{ing.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section: Beast Fuel Calculator */}
      <section id="calculator" className="section-padding calc-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Stamina Diagnostic</span>
            <h2 className="section-title title-glow">Fuel Calculator</h2>
            <p className="section-desc">Select your target activity and customize your duration. Let the beast calculate your energy outputs.</p>
          </div>

          <div className="calc-container">
            {/* Input card */}
            <div className="calc-card">
              <div className="calc-grid">
                <div>
                  <span className="calc-label">Choose Activity</span>
                  <div className="calc-options-grid">
                    {CALCULATOR_ACTIVITIES.map(act => {
                      const Icon = act.icon;
                      return (
                        <button
                          key={act.id}
                          className={`calc-option-btn ${calcActivity === act.id ? "active" : ""}`}
                          onClick={() => setCalcActivity(act.id)}
                        >
                          <Icon />
                          {act.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="slider-container">
                  <span className="calc-label">Session Duration</span>
                  <span className="slider-val-display">{calcDuration} Hours</span>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={calcDuration}
                    onChange={(e) => setCalcDuration(parseInt(e.target.value))}
                    className="calc-slider"
                  />
                </div>
              </div>
            </div>

            {/* Recommendation result widget */}
            <div 
              className="calc-recommendation"
              style={{
                "--rec-theme-color": recommendedFlavorObj.themeColor,
                "--rec-theme-glow": recommendedFlavorObj.themeGlow,
                "--rec-theme-glow-soft": recommendedFlavorObj.themeGlowSoft
              }}
            >
              <div className="rec-title-wrap">
                <span className="section-badge" style={{ color: recommendedFlavorObj.themeColor }}>Your Fuel Recommendation</span>
                <img 
                  src={recommendedFlavorObj.img} 
                  alt={recommendedFlavorObj.name} 
                  className="rec-product-image" 
                />
                <h3 className="rec-product-name">{recommendedFlavorObj.name}</h3>
                <span className="rec-product-size">{calcDuration >= 5 ? "500ml Beast Can" : "250ml Slayer Can"}</span>
              </div>

              <div className="rec-stats-grid">
                <div className="rec-stat-row">
                  <div className="rec-stat-header">
                    <span className="rec-stat-name">Adrenaline Spike</span>
                    <span className="rec-stat-val">{adrenalineVal}%</span>
                  </div>
                  <div className="rec-stat-track">
                    <div className="rec-stat-bar" style={{ width: `${adrenalineVal}%` }} />
                  </div>
                </div>

                <div className="rec-stat-row">
                  <div className="rec-stat-header">
                    <span className="rec-stat-name">Focus Sustain</span>
                    <span className="rec-stat-val">{focusVal}%</span>
                  </div>
                  <div className="rec-stat-track">
                    <div className="rec-stat-bar" style={{ width: `${focusVal}%` }} />
                  </div>
                </div>

                <div className="rec-stat-row">
                  <div className="rec-stat-header">
                    <span className="rec-stat-name">Hydration Rate</span>
                    <span className="rec-stat-val">{hydrationVal}%</span>
                  </div>
                  <div className="rec-stat-track">
                    <div className="rec-stat-bar" style={{ width: `${hydrationVal}%` }} />
                  </div>
                </div>

                <div className="rec-stat-row">
                  <div className="rec-stat-header">
                    <span className="rec-stat-name">Crash Risk</span>
                    <span className="rec-stat-val">{crashRiskVal}%</span>
                  </div>
                  <div className="rec-stat-track">
                    <div className="rec-stat-bar" style={{ width: `${crashRiskVal}%` }} />
                  </div>
                </div>
              </div>

              <button 
                className="flavor-buy-btn"
                style={{ background: recommendedFlavorObj.themeColor, border: 'none' }}
                onClick={(e) => {
                  setOrderFlavor(recommendedFlavorObj.id);
                  handleNavClick(e, "order");
                }}
              >
                Lock In Recommended
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Testimonials (Wall of Beasts) */}
      <section id="testimonials" className="section-padding testi-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">The Horde</span>
            <h2 className="section-title title-glow">Wall Of Beasts</h2>
            <p className="section-desc">Read reviews from athletes, developers, and creators who push past limits every day with Dragon Energy.</p>
          </div>

          <div className="testi-grid">
            {TESTIMONIALS.map((testi, i) => (
              <div key={i} className="testi-card">
                <div>
                  <div className="testi-rating">
                    {[...Array(testi.rating)].map((_, idx) => (
                      <Flame key={idx} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="testi-quote">"{testi.quote}"</p>
                </div>
                <div className="testi-user">
                  <div className="testi-avatar">{testi.avatar}</div>
                  <div className="testi-info">
                    <span className="testi-name">{testi.name}</span>
                    <span className="testi-role">{testi.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Join the Horde (Order checkout Form) */}
      <section id="order" className="section-padding order-section">
        <div className="container">
          <div className="order-container">
            <div className="section-header">
              <span className="section-badge">Instant Dispatch</span>
              <h2 className="section-title title-glow">Join The Horde</h2>
              <p className="section-desc">Secure your package. Your delivery will ship with priority courier dispatch to refuel your stash.</p>
            </div>

            <div className="order-card">
              <form className="order-form" onSubmit={handleOrderSubmit}>
                {/* Flavor row select */}
                <div className="form-group">
                  <label>Select Flavor</label>
                  <div className="flavor-select-row">
                    {FLAVORS.map(f => (
                      <div 
                        key={f.id}
                        className={`flavor-radio-card ${orderFlavor === f.id ? "selected" : ""}`}
                        style={{ "--accent-theme": f.themeColor, "--accent-theme-glow": f.themeGlowSoft }}
                        onClick={() => setOrderFlavor(f.id)}
                      >
                        <img src={f.img} alt={f.name} className="radio-img" />
                        <span className="radio-name">{f.name.split(" ")[1]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Package select */}
                <div className="form-group">
                  <label>Select Quantity</label>
                  <div className="qty-select-row">
                    <div 
                      className={`qty-card ${orderPack === "12" ? "selected" : ""}`}
                      onClick={() => setOrderPack("12")}
                    >
                      <span className="qty-title">Pack of 12</span>
                      <span className="qty-price">$24.99 USD</span>
                    </div>

                    <div 
                      className={`qty-card ${orderPack === "24" ? "selected" : ""}`}
                      onClick={() => setOrderPack("24")}
                    >
                      <span className="qty-title">Pack of 24</span>
                      <span className="qty-price">$44.99 USD</span>
                    </div>
                  </div>
                </div>

                {/* Form fields */}
                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="name-input">Full Name</label>
                    <input 
                      type="text" 
                      id="name-input"
                      className="form-input" 
                      placeholder="e.g. John Doe"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email-input">Email Address</label>
                    <input 
                      type="email" 
                      id="email-input"
                      className="form-input" 
                      placeholder="e.g. john@example.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="address-input">Shipping Address</label>
                  <input 
                    type="text" 
                    id="address-input"
                    className="form-input" 
                    placeholder="Enter complete street name and postal code"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>

                <button type="submit" className="order-submit-btn">
                  Unleash Order Delivery
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Warning & Info Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-warning-box">
            <div className="footer-warning-title">
              <ShieldAlert size={18} />
              Caffeine Warning & Dosage Advice
            </div>
            <p className="footer-warning-text">
              WARNING: High caffeine content (32mg/100ml). Consume responsibly. Limit daily intake to a maximum of 2 cans. Not recommended for children, pregnant or breastfeeding women, or people sensitive to caffeine. Do not mix with alcohol. Store in a cool, dry place.
            </p>
          </div>

          <div className="footer-grid">
            <div className="footer-col">
              <h3 className="nav-logo" style={{ padding: 0 }}>
                <Flame size={20} strokeWidth={2.5} style={{ color: "#ff2a00" }} />
                DRAGON
              </h3>
              <p className="footer-desc">AWAKEN YOUR INNER BEAST. Pure, unfiltered energy designed to shatter limits.</p>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Navigation</h4>
              <ul className="footer-links">
                <li><a href="#hero" onClick={(e) => handleNavClick(e, "hero")}>Back To Top</a></li>
                <li><a href="#flavors" onClick={(e) => handleNavClick(e, "flavors")}>Flavor Profiles</a></li>
                <li><a href="#ingredients" onClick={(e) => handleNavClick(e, "ingredients")}>Bio Ingredients</a></li>
                <li><a href="#calculator" onClick={(e) => handleNavClick(e, "calculator")}>Fuel Diagnostic</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Support</h4>
              <ul className="footer-links">
                <li><a href="/contact-us">Contact Us</a></li>
                <li><a href="/shipping-policy">Shipping Policy</a></li>
                <li><a href="/refund-policy">Refund Policy</a></li>
                <li><a href="/privacy-agreement">Privacy Agreement</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4 className="footer-col-title">Join The Horde</h4>
              <div className="social-links">
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                </a>
              </div>
              <p className="footer-desc" style={{ fontSize: '0.85rem' }}>Subscribe to get priority allocations and updates.</p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} Dragon Energy Drink. All Rights Reserved.</span>
            <span>Unleashed with Power.</span>
          </div>
        </div>
      </footer>

      {/* Order Success Overlay Modal */}
      <div className={`order-success-modal ${orderSuccess ? "active" : ""}`}>
        <div className="success-card">
          <div className="success-icon-wrap">
            <Check size={40} />
          </div>
          <h2 className="success-title">Order Unleashed!</h2>
          <p className="success-msg">
            Congratulations, <strong>{formData.name}</strong>! Your order of {orderPack} cans of {FLAVORS.find(f => f.id === orderFlavor)?.name} has been received. A confirmation receipt has been dispatched to <strong>{formData.email}</strong>.
          </p>
          <button 
            className="success-close-btn"
            onClick={() => {
              setOrderSuccess(false);
              setFormData({ name: "", email: "", address: "" });
            }}
          >
            Acknowledge Beast
          </button>
        </div>
      </div>
    </div>
  );
}
