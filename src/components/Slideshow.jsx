import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger, CustomEase);

const Slideshow = () => {
  const loadingOverlayRef = useRef(null);
  const loadingCounterRef = useRef(null);
  const debugInfoRef = useRef(null);
  const fixedContainerRef = useRef(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    let lenis;

    // ---- Init Lenis Smooth Scrolling ----
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // ---- GSAP Custom Ease ----
    CustomEase.create("customEase", "M0,0 C0.86,0 0.07,1 1,1");

    // ---- Loading Counter ----
    const loadingOverlay = loadingOverlayRef.current;
    const loadingCounter = loadingCounterRef.current;
    let counter = 0;

    const interval = setInterval(() => {
      counter += Math.random() * 3 + 1;
      if (counter >= 100) {
        counter = 100;
        clearInterval(interval);

        gsap.to(loadingOverlay.querySelector(".loading-counter"), {
          opacity: 0,
          y: -20,
          duration: 0.6,
          ease: "power2.inOut",
        });

        gsap.to(loadingOverlay, {
          y: "-100%",
          duration: 1.2,
          delay: 0.3,
          ease: "power3.inOut",
          onComplete: () => {
            loadingOverlay.style.display = "none";
          },
        });
      }
      loadingCounter.textContent = `[${counter.toFixed(0).padStart(2, "0")}]`;
    }, 30);


//     useEffect(() => {
//   let lenis;

//   // Initialize Lenis
//   const initLenis = () => {
//     lenis = new Lenis({
//       duration: 1.2,
//       easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
//       smooth: true,
//     });
//     lenis.on("scroll", ScrollTrigger.update);
//     gsap.ticker.add((time) => lenis.raf(time * 1000));
//   };

//   initLenis();

//   // ---- Slider / ScrollTrigger Logic ----
//   const fixedContainer = fixedContainerRef.current;
//   const scrollContainer = scrollContainerRef.current;
//   const backgrounds = fixedContainer.querySelectorAll(".background-image");
//   const artists = fixedContainer.querySelectorAll(".artist");
//   const categories = fixedContainer.querySelectorAll(".category");
//   const featuredContents = fixedContainer.querySelectorAll(".featured-content");
//   const progressFill = fixedContainer.querySelector("#progress-fill");
//   const currentSection = fixedContainer.querySelector("#current-section");

//   const sections = backgrounds.length;

//   ScrollTrigger.create({
//     trigger: scrollContainer,
//     start: "top top",
//     end: () => `+=${sections * window.innerHeight}`,
//     scrub: true,
//     onUpdate: (self) => {
//       const index = Math.floor(self.progress * sections);
      
//       backgrounds.forEach((bg, i) => {
//         bg.classList.toggle("active", i === index);
//         bg.classList.toggle("previous", i < index);
//       });

//       artists.forEach((el, i) => el.classList.toggle("active", i === index));
//       categories.forEach((el, i) => el.classList.toggle("active", i === index));
//       featuredContents.forEach((el, i) => el.classList.toggle("active", i === index));

//       // Progress bar
//       progressFill.style.width = `${self.progress * 100}%`;
//       currentSection.textContent = String(index + 1).padStart(2, "0");
//     },
//   });

//   return () => {
//     ScrollTrigger.getAll().forEach((st) => st.kill());
//     lenis && lenis.destroy();
//   };
// }, []);











































    // ---- Slider / ScrollTrigger Logic ----
    const fixedContainer = fixedContainerRef.current;
    const scrollContainer = scrollContainerRef.current;
    const backgrounds = fixedContainer.querySelectorAll(".background-image");
    const artists = fixedContainer.querySelectorAll(".artist");
    const categories = fixedContainer.querySelectorAll(".category");
    const featuredContents = fixedContainer.querySelectorAll(".featured-content");
    const progressFill = fixedContainer.querySelector("#progress-fill");
    const currentSection = fixedContainer.querySelector("#current-section");

    const sections = backgrounds.length;

    ScrollTrigger.create({
      trigger: scrollContainer,
      start: "top top",
      end: () => `+=${sections * window.innerHeight}`,
      scrub: true,
      onUpdate: (self) => {
        const index = Math.floor(self.progress * sections);

        backgrounds.forEach((bg, i) => {
          bg.classList.toggle("active", i === index);
          bg.classList.toggle("previous", i < index);
        });

        artists.forEach((el, i) => el.classList.toggle("active", i === index));
        categories.forEach((el, i) => el.classList.toggle("active", i === index));
        featuredContents.forEach((el, i) => el.classList.toggle("active", i === index));

        // Progress bar
        progressFill.style.width = `${self.progress * 100}%`;
        currentSection.textContent = String(index + 1).padStart(2, "0");
      },
    });

    return () => {
      clearInterval(interval);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      lenis && lenis.destroy();
    };
  }, []);

  // ---- JSX ----
  return (
    <div className="scroll-container" ref={scrollContainerRef}>
      {/* Loading Overlay */}
      <div className="loading-overlay" ref={loadingOverlayRef}>
        Loading <span className="loading-counter" ref={loadingCounterRef}>[00]</span>
      </div>

      {/* Debug Info */}
      <div className="debug-info" ref={debugInfoRef}>Current Section: 0</div>

      {/* Fixed Slideshow Section */}
      <div className="fixed-section">
        <div className="fixed-container" ref={fixedContainerRef}>
          {/* Background Images */}
          <div className="background-container">
            {[...Array(10)].map((_, i) => (
              <img
                key={i}
                src={`https://assets.codepen.io/7558/flame-glow-blur-00${i + 1}.jpg`}
                alt={`Background ${i + 1}`}
                className={`background-image ${i === 0 ? "active" : ""}`}
              />
            ))}
          </div>

          {/* Grid Content */}
          <div className="grid-container">
            <div className="header">
              <div className="header-row">The Creative</div>
              <div className="header-row">Process</div>
            </div>

            <div className="content">
              <div className="left-column">
                {[
                  "Silence","Meditation","Intuition","Authenticity","Presence",
                  "Listening","Curiosity","Patience","Surrender","Simplicity"
                ].map((item, i) => (
                  <div key={i} className={`artist ${i === 0 ? "active" : ""}`}>{item}</div>
                ))}
              </div>

              <div className="featured">
                {[
                  "Creative Elements","Inner Stillness","Deep Knowing","True Expression",
                  "Now Moment","Deep Attention","Open Exploration","Calm Waiting",
                  "Let Go Control","Pure Essence"
                ].map((text, i) => (
                  <div key={i} className={`featured-content ${i === 0 ? "active" : ""}`}>
                    <h3>{text}</h3>
                  </div>
                ))}
              </div>

              <div className="right-column">
                {[
                  "Reduction","Essence","Space","Resonance","Truth",
                  "Feeling","Clarity","Emptiness","Awareness","Minimalism"
                ].map((item, i) => (
                  <div key={i} className={`category ${i === 0 ? "active" : ""}`}>{item}</div>
                ))}
              </div>
            </div>
            <br></br>

            <div className="footer">
              <div className="header-row">Beyond</div>
              <div className="header-row">Thinking</div>
              <div className="progress-indicator">
                <div className="progress-numbers">
                  <span id="current-section">01</span>
                  <span id="total-sections">10</span>
                </div>
                <div className="progress-fill" id="progress-fill"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* End Section */}
      <div className="end-section">
        <p className="fin">fin</p>
      </div>
    </div>
  );
};

export default Slideshow;

