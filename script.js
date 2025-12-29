function loadingAnimation() {
  var tl = gsap.timeline();
  
  tl.from(".line h1", {
    y: 150,
    stagger: 0.25,
    duration: 0.6,
    delay: 0.5,
  });
  
  tl.from("#line1-part1", {
    opacity: 0,
    onStart: function() {
      var h5Timer = document.querySelector("#line1-part1 h5");
      var grow = 0;
      var counterInterval = setInterval(function() {
        if (grow < 100) {
          grow++;
          h5Timer.innerHTML = grow;
        } else {
          h5Timer.innerHTML = grow;
          clearInterval(counterInterval);
        }
      }, 33);
    }
  });
  
  tl.to(".line h2", {
    animationName: "loaderAnime",
    opacity: 1,
  });
  
  tl.to("#loader", {
    opacity: 0,
    duration: 0.4,
    delay: 3,
  });
  
  tl.from("#page1", {
    y: 1500,
    opacity: 0,
    delay: 0.2,
    duration: 0.5,
    ease: "power4"
  });
  
  tl.to("#loader", {
    display: "none",
  });
  
  tl.from("#nav", {
    opacity: 0,
  });
  
  tl.from("#btm-text1 h1, #btm-text2 h1, #btm-text3 h2, #btm-text4 h1", {
    y: 140,
    stagger: 0.2,
  });
  
  tl.from("#btm-text1, #page2", {
    opacity: 0,
  }, "-=1.2");
}

function cursorAnimation() {
  if (window.innerWidth > 768) {
    document.addEventListener("mousemove", function(dets) {
      gsap.to("#cursr", {
        left: dets.x,
        top: dets.y,
      });
    });

    if (typeof Shery !== 'undefined') {
      Shery.makeMagnet("#nav-part2 h4", {
        ease: "cubic-bezier(0.23, 1, 0.320, 1)",
        duration: 1,
      });
    }
  }
}

function videoAnimation() {
  var videoContainer = document.querySelector("#video-container");
  var video = document.querySelector("#video-container video");
  var videoCrsr = document.querySelector("#video-crsr");

  if (videoContainer && video && videoCrsr) {
    videoContainer.addEventListener("mouseenter", function() {
      gsap.to(videoCrsr, {
        opacity: 1,
        scale: 1,
        duration: 0.3
      });
    });

    videoContainer.addEventListener("mouseleave", function() {
      gsap.to(videoCrsr, {
        opacity: 0,
        scale: 0,
        duration: 0.3
      });
    });

    videoContainer.addEventListener("mousemove", function(dets) {
      gsap.to(videoCrsr, {
        left: dets.x - videoContainer.getBoundingClientRect().left,
        top: dets.y - videoContainer.getBoundingClientRect().top,
        duration: 0.3
      });
    });

    videoContainer.addEventListener("click", function() {
      if (video.paused) {
        video.play();
        videoCrsr.innerHTML = '<i class="ri-pause-fill"></i>';
      } else {
        video.pause();
        videoCrsr.innerHTML = '<i class="ri-play-fill"></i>';
      }
    });
  }
}

function sheryAnimation() {
  if (typeof Shery !== 'undefined') {
    Shery.imageEffect("#page3", {
      style: 5,
      config: {
        a: { value: 2, range: [0, 30] },
        b: { value: 0.75, range: [-1, 1] },
        zindex: { value: -9996999, range: [-9999999, 9999999] },
        aspect: { value: 2.0340557275541797 },
        ignoreShapeAspect: { value: true },
        shapePosition: { value: { x: 0, y: 0 } },
        shapeScale: { value: { x: 0.5, y: 0.5 } },
        shapeEdgeSoftness: { value: 0, range: [0, 0.5] },
        shapeRadius: { value: 0, range: [0, 2] },
        currentScroll: { value: 0 },
        scrollLerp: { value: 0.07 },
        gooey: { value: true },
        infiniteGooey: { value: true },
        growSize: { value: 4, range: [1, 15] },
        durationOut: { value: 1, range: [0.1, 5] },
        durationIn: { value: 1.5, range: [0.1, 5] },
        displaceAmount: { value: 0.5 },
        masker: { value: true },
        maskVal: { value: 1.18, range: [1, 5] },
        scrollType: { value: 0 },
        geoVertex: { range: [1, 64], value: 1 },
        noEffectGooey: { value: false },
        onMouse: { value: 1 },
        noise_speed: { value: 0.2, range: [0, 10] },
        metaball: { value: 0.2, range: [0, 2] },
        discard_threshold: { value: 0.5, range: [0, 1] },
        antialias_threshold: { value: 0, range: [0, 0.1] },
        noise_height: { value: 0.5, range: [0, 2] },
        noise_scale: { value: 10, range: [0, 100] }
      },
      gooey: true
    });
  }
}

function page15Animations() {
  gsap.from("#page1-5 h1", {
    scrollTrigger: {
      trigger: "#page1-5 h1",
      start: "top 80%",
      end: "top 50%",
      scrub: 2
    },
    y: 100,
    opacity: 0
  });
}

function page4Animations() {
  gsap.from("#page4-content h1", {
    scrollTrigger: {
      trigger: "#page4-content h1",
      start: "top 80%",
      end: "top 50%",
      scrub: 2
    },
    y: 100,
    opacity: 0
  });

  gsap.from("#page4-image", {
    scrollTrigger: {
      trigger: "#page4-image",
      start: "top 80%",
      end: "top 50%",
      scrub: 2
    },
    y: 100,
    opacity: 0
  });

  gsap.from("#page4-bluediv", {
    scrollTrigger: {
      trigger: "#page4-bluediv",
      start: "top 80%",
      end: "top 50%",
      scrub: 2
    },
    x: -100,
    opacity: 0
  });
}

function footerAnimations() {
  gsap.from("#footer h1", {
    scrollTrigger: {
      trigger: "#footer h1",
      start: "top 80%",
      end: "top 50%",
      scrub: 2
    },
    y: 100,
    opacity: 0
  });

  gsap.from("#footer-div .box", {
    scrollTrigger: {
      trigger: "#footer-div",
      start: "top 80%",
      end: "top 50%",
      scrub: 2
    },
    y: 50,
    opacity: 0,
    stagger: 0.2
  });
}

function locomotiveAnimation() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length 
        ? locoScroll.scrollTo(value, 0, 0) 
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0, 
        left: 0, 
        width: window.innerWidth, 
        height: window.innerHeight
      };
    },
    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}

loadingAnimation();
cursorAnimation();
videoAnimation();

setTimeout(function() {
  sheryAnimation();
  page15Animations();
  page4Animations();
  footerAnimations();
}, 5000);