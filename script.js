function loco() {
  gsap.registerPlugin(ScrollTrigger);

  // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true,
    lerp: 0.07,
  });
  // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
  locoScroll.on("scroll", ScrollTrigger.update);

  // tell ScrollTrigger to use these proxy methods for the ".main" element since Locomotive Scroll is hijacking things
  ScrollTrigger.scrollerProxy(".main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    }, // we don't have to define a scrollLeft because we're only scrolling vertically.
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
    pinType: document.querySelector(".main").style.transform
      ? "transform"
      : "fixed",
  });

  // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll.
  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.defaults({ scroller: ".main" });

  // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
  ScrollTrigger.refresh();
}
function cluttereffect(dest) {
  // console.log('c', document.querySelectorAll(dest));
  let clutter = "";
  document
    .querySelector(dest)
    .textContent.split(" ")
    .forEach(function (ele) {
      clutter += `<span> ${ele} </span>`;
      document.querySelector(dest).innerHTML = clutter;
    });
  gsap.to(`${dest}>span`, {
    scrollTrigger: {
      trigger: `${dest}>span`,
      scroller: ".main",
      start: "top bottom",
      end: "bottom 10%",
      scrub: 0.5,
    },
    stagger: 0.2,
    color: "white",
    duration: "1s",
    ease: Power3.easeInOut,
  });
}
function canvas1() {
  gsap.to(".page3>canvas", {
    scrollTrigger: {
      trigger: `.page3`,
      ease: "power2.inOut",
      start: `top center`,
      end: `bottom top`,
      scroller: `.main`,
      scrub: 0.5,
      Markers: true,
      // onEnter: () => document.querySelector(".page4-bg").style.opacity = "1",
      // onEnterBack: () => document.querySelector(".page4-bg").style.opacity = "1",
    },
    opacity: "1",
  })
  const canvas = document.querySelector(".page3>canvas");
  const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
  });

  function files(index) {
    var data = ` 
  ./images/frames00007.png
  ./images/frames00010.png
  ./images/frames00013.png
  ./images/frames00016.png
  ./images/frames00019.png
  ./images/frames00022.png
  ./images/frames00025.png
  ./images/frames00028.png
  ./images/frames00031.png
  ./images/frames00034.png
  ./images/frames00037.png
  ./images/frames00040.png
  ./images/frames00043.png
  ./images/frames00046.png
  ./images/frames00049.png
  ./images/frames00052.png
  ./images/frames00055.png
  ./images/frames00058.png
  ./images/frames00061.png
  ./images/frames00064.png
  ./images/frames00067.png
  ./images/frames00070.png
  ./images/frames00073.png
  ./images/frames00076.png
  ./images/frames00079.png
  ./images/frames00082.png
  ./images/frames00085.png
  ./images/frames00088.png
  ./images/frames00091.png
  ./images/frames00094.png
  ./images/frames00097.png
  ./images/frames00100.png
  ./images/frames00103.png
  ./images/frames00106.png
  ./images/frames00109.png
  ./images/frames00112.png
  ./images/frames00115.png
  ./images/frames00118.png
  ./images/frames00121.png
  ./images/frames00124.png
  ./images/frames00127.png
  ./images/frames00130.png
  ./images/frames00133.png
  ./images/frames00136.png
  ./images/frames00139.png
  ./images/frames00142.png
  ./images/frames00145.png
  ./images/frames00148.png
  ./images/frames00151.png
  ./images/frames00154.png
  ./images/frames00157.png
  ./images/frames00160.png
  ./images/frames00163.png
  ./images/frames00166.png
  ./images/frames00169.png
  ./images/frames00172.png
  ./images/frames00175.png
  ./images/frames00178.png
  ./images/frames00181.png
  ./images/frames00184.png
  ./images/frames00187.png
  ./images/frames00190.png
  ./images/frames00193.png
  ./images/frames00196.png
  ./images/frames00199.png
  ./images/frames00202.png
 
 `;
    return data.split("\n")[index];
  }

  const frameCount = 67;

  const images = [];
  const imageSeq = {
    frame: 1,
  };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = files(i);
    images.push(img);
  }

  gsap.to(imageSeq, {
    frame: frameCount - 1,
    ease: "power2.inOut",
    snap: "frame",
    scrollTrigger: {
      scrub: 0.3,
      trigger: `.page3>canvas`,
      //   markers:true,
      //   set start end according to preference
      start: `top 320%`,
      end: `600% top`,
      scroller: `.main`,
    },
    onUpdate: render,
  });

  images[1].onload = render;

  function render() {
    scaleImage(images[imageSeq.frame], context);
  }

  function scaleImage(img, ctx) {
    var canvas = ctx.canvas;
    var hRatio = canvas.width / img.width;
    var vRatio = canvas.height / img.height;
    var ratio = Math.max(hRatio, vRatio);
    var centerShift_x = (canvas.width - img.width * ratio) / 2;
    var centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  }
  ScrollTrigger.create({
    trigger: ".page3",
    pin: true,
    // markers:true,
    scroller: `.main`,
    //   set start end according to preference
    start: `top top`,
    end: `370% top`,
  });
}
function canvas2() {
  gsap.to(".page5>canvas", {
    scrollTrigger: {
      trigger: `.page5`,
      ease: "power2.inOut",
      start: `10% center`,
      end: `bottom top`,
      scroller: `.main`,
      scrub: 0.5,
      // onEnter: () => document.querySelector(".page4-bg").style.opacity = "1",
      // onEnterBack: () => document.querySelector(".page4-bg").style.opacity = "1",
    },
    opacity: "1",
  })
  const canvas = document.querySelector(".page5>canvas");
  const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
  });

  function files(index) {
    var data = ` 
  images/./images/bridges00004.png
./images/bridges00007.png
./images/bridges00010.png
./images/bridges00013.png
./images/bridges00016.png
./images/bridges00019.png
./images/bridges00022.png
./images/bridges00025.png
./images/bridges00028.png
./images/bridges00031.png
./images/bridges00034.png
./images/bridges00037.png
./images/bridges00040.png
./images/bridges00043.png
./images/bridges00046.png
./images/bridges00049.png
./images/bridges00052.png
./images/bridges00055.png
./images/bridges00058.png
./images/bridges00061.png
./images/bridges00064.png
./images/bridges00067.png
./images/bridges00070.png
./images/bridges00073.png
./images/bridges00076.png
./images/bridges00079.png
./images/bridges00082.png
./images/bridges00085.png
./images/bridges00088.png
./images/bridges00091.png
./images/bridges00094.png
./images/bridges00097.png
./images/bridges00100.png
./images/bridges00103.png
./images/bridges00106.png
./images/bridges00109.png
./images/bridges00112.png
./images/bridges00115.png
./images/bridges00118.png
./images/bridges00121.png
./images/bridges00124.png
./images/bridges00127.png
./images/bridges00130.png
./images/bridges00133.png
./images/bridges00136.png
./images/bridges00139.png
./images/bridges00142.png
./images/bridges00145.png
./images/bridges00148.png
./images/bridges00151.png
./images/bridges00154.png
./images/bridges00157.png
./images/bridges00160.png
./images/bridges00163.png


 
 `;
    return data.split("\n")[index];
  }

  const frameCount = 54;

  const images = [];
  const imageSeq = {
    frame: 1,
  };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = files(i);
    images.push(img);
  }

  gsap.to(imageSeq, {
    frame: frameCount - 1,
    ease: "power2.inOut",
    snap: "frame",
    scrollTrigger: {
      scrub: 0.3,
      trigger: `.page5>canvas`,
      //   set start end according to preference
      start: `top 320%`,
      end: `600% top`,
      scroller: `.main`,
    },
    onUpdate: render,
  });

  images[1].onload = render;

  function render() {
    scaleImage(images[imageSeq.frame], context);
  }

  function scaleImage(img, ctx) {
    var canvas = ctx.canvas;
    var hRatio = canvas.width / img.width;
    var vRatio = canvas.height / img.height;
    var ratio = Math.max(hRatio, vRatio);
    var centerShift_x = (canvas.width - img.width * ratio) / 2;
    var centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  }
  ScrollTrigger.create({
    trigger: ".page5",
    pin: true,
    // markers: true,
    scroller: `.main`,
    //   set start end according to preference
    start: `top top`,
    end: `370% top`,
  });
}
function canvas3() {
  const canvas = document.querySelector(".page7>canvas");
  const context = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
  });

  function files(index) {
    var data = ` 
https://thisismagma.com/assets/home/lore/seq/1.webp?2
https://thisismagma.com/assets/home/lore/seq/2.webp?2
https://thisismagma.com/assets/home/lore/seq/3.webp?2
https://thisismagma.com/assets/home/lore/seq/4.webp?2
https://thisismagma.com/assets/home/lore/seq/5.webp?2
https://thisismagma.com/assets/home/lore/seq/6.webp?2
https://thisismagma.com/assets/home/lore/seq/7.webp?2
https://thisismagma.com/assets/home/lore/seq/8.webp?2
https://thisismagma.com/assets/home/lore/seq/9.webp?2
https://thisismagma.com/assets/home/lore/seq/10.webp?2
https://thisismagma.com/assets/home/lore/seq/11.webp?2
https://thisismagma.com/assets/home/lore/seq/12.webp?2
https://thisismagma.com/assets/home/lore/seq/13.webp?2
https://thisismagma.com/assets/home/lore/seq/14.webp?2
https://thisismagma.com/assets/home/lore/seq/15.webp?2
https://thisismagma.com/assets/home/lore/seq/16.webp?2
https://thisismagma.com/assets/home/lore/seq/17.webp?2
https://thisismagma.com/assets/home/lore/seq/18.webp?2
https://thisismagma.com/assets/home/lore/seq/19.webp?2
https://thisismagma.com/assets/home/lore/seq/20.webp?2
https://thisismagma.com/assets/home/lore/seq/21.webp?2
https://thisismagma.com/assets/home/lore/seq/22.webp?2
https://thisismagma.com/assets/home/lore/seq/23.webp?2
https://thisismagma.com/assets/home/lore/seq/24.webp?2
https://thisismagma.com/assets/home/lore/seq/25.webp?2
https://thisismagma.com/assets/home/lore/seq/26.webp?2
https://thisismagma.com/assets/home/lore/seq/27.webp?2
https://thisismagma.com/assets/home/lore/seq/28.webp?2
https://thisismagma.com/assets/home/lore/seq/29.webp?2
https://thisismagma.com/assets/home/lore/seq/30.webp?2
https://thisismagma.com/assets/home/lore/seq/31.webp?2
https://thisismagma.com/assets/home/lore/seq/32.webp?2
https://thisismagma.com/assets/home/lore/seq/33.webp?2
https://thisismagma.com/assets/home/lore/seq/34.webp?2
https://thisismagma.com/assets/home/lore/seq/35.webp?2
https://thisismagma.com/assets/home/lore/seq/36.webp?2
https://thisismagma.com/assets/home/lore/seq/37.webp?2
https://thisismagma.com/assets/home/lore/seq/38.webp?2
https://thisismagma.com/assets/home/lore/seq/39.webp?2
https://thisismagma.com/assets/home/lore/seq/40.webp?2
https://thisismagma.com/assets/home/lore/seq/41.webp?2
https://thisismagma.com/assets/home/lore/seq/42.webp?2
https://thisismagma.com/assets/home/lore/seq/43.webp?2
https://thisismagma.com/assets/home/lore/seq/44.webp?2
https://thisismagma.com/assets/home/lore/seq/45.webp?2
https://thisismagma.com/assets/home/lore/seq/46.webp?2
https://thisismagma.com/assets/home/lore/seq/47.webp?2
https://thisismagma.com/assets/home/lore/seq/48.webp?2
https://thisismagma.com/assets/home/lore/seq/49.webp?2
https://thisismagma.com/assets/home/lore/seq/50.webp?2
https://thisismagma.com/assets/home/lore/seq/51.webp?2
https://thisismagma.com/assets/home/lore/seq/52.webp?2
https://thisismagma.com/assets/home/lore/seq/53.webp?2
https://thisismagma.com/assets/home/lore/seq/54.webp?2
https://thisismagma.com/assets/home/lore/seq/55.webp?2
https://thisismagma.com/assets/home/lore/seq/56.webp?2
https://thisismagma.com/assets/home/lore/seq/57.webp?2
https://thisismagma.com/assets/home/lore/seq/58.webp?2
https://thisismagma.com/assets/home/lore/seq/59.webp?2
https://thisismagma.com/assets/home/lore/seq/60.webp?2
https://thisismagma.com/assets/home/lore/seq/61.webp?2
https://thisismagma.com/assets/home/lore/seq/62.webp?2
https://thisismagma.com/assets/home/lore/seq/63.webp?2
https://thisismagma.com/assets/home/lore/seq/64.webp?2
https://thisismagma.com/assets/home/lore/seq/65.webp?2
https://thisismagma.com/assets/home/lore/seq/66.webp?2
https://thisismagma.com/assets/home/lore/seq/67.webp?2
https://thisismagma.com/assets/home/lore/seq/68.webp?2
https://thisismagma.com/assets/home/lore/seq/69.webp?2
https://thisismagma.com/assets/home/lore/seq/70.webp?2
https://thisismagma.com/assets/home/lore/seq/71.webp?2
https://thisismagma.com/assets/home/lore/seq/72.webp?2
https://thisismagma.com/assets/home/lore/seq/73.webp?2
https://thisismagma.com/assets/home/lore/seq/74.webp?2
https://thisismagma.com/assets/home/lore/seq/75.webp?2
https://thisismagma.com/assets/home/lore/seq/76.webp?2
https://thisismagma.com/assets/home/lore/seq/77.webp?2
https://thisismagma.com/assets/home/lore/seq/78.webp?2
https://thisismagma.com/assets/home/lore/seq/79.webp?2
https://thisismagma.com/assets/home/lore/seq/80.webp?2
https://thisismagma.com/assets/home/lore/seq/81.webp?2
https://thisismagma.com/assets/home/lore/seq/82.webp?2
https://thisismagma.com/assets/home/lore/seq/83.webp?2
https://thisismagma.com/assets/home/lore/seq/84.webp?2
https://thisismagma.com/assets/home/lore/seq/85.webp?2
https://thisismagma.com/assets/home/lore/seq/86.webp?2
https://thisismagma.com/assets/home/lore/seq/87.webp?2
https://thisismagma.com/assets/home/lore/seq/88.webp?2
https://thisismagma.com/assets/home/lore/seq/89.webp?2
https://thisismagma.com/assets/home/lore/seq/90.webp?2
https://thisismagma.com/assets/home/lore/seq/91.webp?2
https://thisismagma.com/assets/home/lore/seq/92.webp?2
https://thisismagma.com/assets/home/lore/seq/93.webp?2
https://thisismagma.com/assets/home/lore/seq/94.webp?2
https://thisismagma.com/assets/home/lore/seq/95.webp?2
https://thisismagma.com/assets/home/lore/seq/96.webp?2
https://thisismagma.com/assets/home/lore/seq/97.webp?2
https://thisismagma.com/assets/home/lore/seq/98.webp?2
https://thisismagma.com/assets/home/lore/seq/99.webp?2
https://thisismagma.com/assets/home/lore/seq/100.webp?2
https://thisismagma.com/assets/home/lore/seq/101.webp?2
https://thisismagma.com/assets/home/lore/seq/102.webp?2
https://thisismagma.com/assets/home/lore/seq/103.webp?2
https://thisismagma.com/assets/home/lore/seq/104.webp?2
https://thisismagma.com/assets/home/lore/seq/105.webp?2
https://thisismagma.com/assets/home/lore/seq/106.webp?2
https://thisismagma.com/assets/home/lore/seq/107.webp?2
https://thisismagma.com/assets/home/lore/seq/108.webp?2
https://thisismagma.com/assets/home/lore/seq/109.webp?2
https://thisismagma.com/assets/home/lore/seq/110.webp?2
https://thisismagma.com/assets/home/lore/seq/111.webp?2
https://thisismagma.com/assets/home/lore/seq/112.webp?2
https://thisismagma.com/assets/home/lore/seq/113.webp?2
https://thisismagma.com/assets/home/lore/seq/114.webp?2
https://thisismagma.com/assets/home/lore/seq/115.webp?2
https://thisismagma.com/assets/home/lore/seq/116.webp?2
https://thisismagma.com/assets/home/lore/seq/117.webp?2
https://thisismagma.com/assets/home/lore/seq/118.webp?2
https://thisismagma.com/assets/home/lore/seq/119.webp?2
https://thisismagma.com/assets/home/lore/seq/120.webp?2
https://thisismagma.com/assets/home/lore/seq/121.webp?2
https://thisismagma.com/assets/home/lore/seq/122.webp?2
https://thisismagma.com/assets/home/lore/seq/123.webp?2
https://thisismagma.com/assets/home/lore/seq/124.webp?2
https://thisismagma.com/assets/home/lore/seq/125.webp?2
https://thisismagma.com/assets/home/lore/seq/126.webp?2
https://thisismagma.com/assets/home/lore/seq/127.webp?2
https://thisismagma.com/assets/home/lore/seq/128.webp?2
https://thisismagma.com/assets/home/lore/seq/129.webp?2
https://thisismagma.com/assets/home/lore/seq/130.webp?2
https://thisismagma.com/assets/home/lore/seq/131.webp?2
https://thisismagma.com/assets/home/lore/seq/132.webp?2
https://thisismagma.com/assets/home/lore/seq/133.webp?2
https://thisismagma.com/assets/home/lore/seq/134.webp?2
https://thisismagma.com/assets/home/lore/seq/135.webp?2
https://thisismagma.com/assets/home/lore/seq/136.webp?2

 
 `;
    return data.split("\n")[index];
  }

  const frameCount = 136;

  const images = [];
  const imageSeq = {
    frame: 1,
  };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = files(i);
    images.push(img);
  }

  gsap.to(imageSeq, {
    frame: frameCount - 1,
    ease: "power2.inOut",
    snap: "frame",
    scrollTrigger: {
      scrub: 0.3,
      trigger: `.page7>canvas`,
      //   set start end according to preference
      start: `top 200%`,
      end: `600% top`,
      scroller: `.main`,
    },
    onUpdate: render,
  });

  images[1].onload = render;

  function render() {
    scaleImage(images[imageSeq.frame], context);
  }

  function scaleImage(img, ctx) {
    var canvas = ctx.canvas;
    var hRatio = canvas.width / img.width;
    var vRatio = canvas.height / img.height;
    var ratio = Math.max(hRatio, vRatio);
    var centerShift_x = (canvas.width - img.width * ratio) / 2;
    var centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  }
  ScrollTrigger.create({
    trigger: ".page7",
    ease: "power2.inOut",
    pin: true,
    // markers: true,
    scroller: `.main`,
    //   set start end according to preference
    start: `top top`,
    end: `350% top`,
  });
}
function canvas4() {
  const canvas = document.querySelector(".DTT-right>canvas");
  const context = canvas.getContext("2d");
  const container = document.querySelector(".DTT-right");

  canvas.width = container.clientWidth -140;
  canvas.height = container.clientHeight - 1020 ; // Adjust height to fit the design
  console.log('container.clientWidth', container.clientWidth -140)
  console.log('container.clientHeight', container.clientHeight - 1020)

  window.addEventListener("resize", function () {
    canvas.width = container.clientWidth -140;
    canvas.height = container.clientHeight- 1020 ;
    render();
  });

  function files(index) {
    var data = ` 
https://thisismagma.com/assets/home/roadmap/seq/1.webp
https://thisismagma.com/assets/home/roadmap/seq/2.webp
https://thisismagma.com/assets/home/roadmap/seq/3.webp
https://thisismagma.com/assets/home/roadmap/seq/4.webp
https://thisismagma.com/assets/home/roadmap/seq/5.webp
https://thisismagma.com/assets/home/roadmap/seq/6.webp
https://thisismagma.com/assets/home/roadmap/seq/7.webp
https://thisismagma.com/assets/home/roadmap/seq/8.webp
https://thisismagma.com/assets/home/roadmap/seq/9.webp
https://thisismagma.com/assets/home/roadmap/seq/10.webp
https://thisismagma.com/assets/home/roadmap/seq/11.webp
https://thisismagma.com/assets/home/roadmap/seq/12.webp
https://thisismagma.com/assets/home/roadmap/seq/13.webp
https://thisismagma.com/assets/home/roadmap/seq/14.webp
https://thisismagma.com/assets/home/roadmap/seq/15.webp
https://thisismagma.com/assets/home/roadmap/seq/16.webp
https://thisismagma.com/assets/home/roadmap/seq/17.webp
https://thisismagma.com/assets/home/roadmap/seq/18.webp
https://thisismagma.com/assets/home/roadmap/seq/19.webp
https://thisismagma.com/assets/home/roadmap/seq/20.webp
https://thisismagma.com/assets/home/roadmap/seq/21.webp
https://thisismagma.com/assets/home/roadmap/seq/22.webp
https://thisismagma.com/assets/home/roadmap/seq/23.webp
https://thisismagma.com/assets/home/roadmap/seq/24.webp
https://thisismagma.com/assets/home/roadmap/seq/25.webp
https://thisismagma.com/assets/home/roadmap/seq/26.webp
https://thisismagma.com/assets/home/roadmap/seq/27.webp
https://thisismagma.com/assets/home/roadmap/seq/28.webp
https://thisismagma.com/assets/home/roadmap/seq/29.webp
https://thisismagma.com/assets/home/roadmap/seq/30.webp
https://thisismagma.com/assets/home/roadmap/seq/31.webp
https://thisismagma.com/assets/home/roadmap/seq/32.webp
https://thisismagma.com/assets/home/roadmap/seq/33.webp
https://thisismagma.com/assets/home/roadmap/seq/34.webp
https://thisismagma.com/assets/home/roadmap/seq/35.webp
https://thisismagma.com/assets/home/roadmap/seq/36.webp
https://thisismagma.com/assets/home/roadmap/seq/37.webp
https://thisismagma.com/assets/home/roadmap/seq/38.webp
https://thisismagma.com/assets/home/roadmap/seq/39.webp
https://thisismagma.com/assets/home/roadmap/seq/40.webp
https://thisismagma.com/assets/home/roadmap/seq/41.webp
https://thisismagma.com/assets/home/roadmap/seq/42.webp
https://thisismagma.com/assets/home/roadmap/seq/43.webp
https://thisismagma.com/assets/home/roadmap/seq/44.webp
https://thisismagma.com/assets/home/roadmap/seq/45.webp
https://thisismagma.com/assets/home/roadmap/seq/46.webp
https://thisismagma.com/assets/home/roadmap/seq/47.webp
https://thisismagma.com/assets/home/roadmap/seq/48.webp
https://thisismagma.com/assets/home/roadmap/seq/49.webp
https://thisismagma.com/assets/home/roadmap/seq/50.webp
https://thisismagma.com/assets/home/roadmap/seq/51.webp
https://thisismagma.com/assets/home/roadmap/seq/52.webp
https://thisismagma.com/assets/home/roadmap/seq/53.webp
https://thisismagma.com/assets/home/roadmap/seq/54.webp
https://thisismagma.com/assets/home/roadmap/seq/55.webp
https://thisismagma.com/assets/home/roadmap/seq/56.webp
https://thisismagma.com/assets/home/roadmap/seq/57.webp
https://thisismagma.com/assets/home/roadmap/seq/58.webp
https://thisismagma.com/assets/home/roadmap/seq/59.webp
https://thisismagma.com/assets/home/roadmap/seq/60.webp
https://thisismagma.com/assets/home/roadmap/seq/61.webp
https://thisismagma.com/assets/home/roadmap/seq/62.webp
https://thisismagma.com/assets/home/roadmap/seq/63.webp
https://thisismagma.com/assets/home/roadmap/seq/64.webp
https://thisismagma.com/assets/home/roadmap/seq/65.webp
https://thisismagma.com/assets/home/roadmap/seq/66.webp
https://thisismagma.com/assets/home/roadmap/seq/67.webp
https://thisismagma.com/assets/home/roadmap/seq/68.webp
https://thisismagma.com/assets/home/roadmap/seq/69.webp
https://thisismagma.com/assets/home/roadmap/seq/70.webp
https://thisismagma.com/assets/home/roadmap/seq/71.webp
https://thisismagma.com/assets/home/roadmap/seq/72.webp
https://thisismagma.com/assets/home/roadmap/seq/73.webp
https://thisismagma.com/assets/home/roadmap/seq/74.webp
https://thisismagma.com/assets/home/roadmap/seq/75.webp

 
 `;
    return data.split("\n")[index];
  }

  const frameCount = 75;

  const images = [];
  const imageSeq = {
    frame: 1,
  };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = files(i);
    images.push(img);
  }

  gsap.to(imageSeq, {
    frame: frameCount - 1,
    ease: "power2.in",
    snap: "frame",
    scrollTrigger: {
      scrub: 0.3,
      trigger: `.DTT-right`,
      // pin: true,
      //   set start end according to preference
      start: `top 50%`,
      end: `160% bottom`,
      scroller: `.main`,
    },
    onUpdate: render,
  });

  images[1].onload = render;

  function render() {
    scaleImage(images[imageSeq.frame], context);
  }

  function scaleImage(img, ctx) {
    var canvas = ctx.canvas;
    var hRatio = canvas.width / img.width;
    var vRatio = canvas.height / img.height;
    var ratio = Math.max(hRatio, vRatio);
    var centerShift_x = (canvas.width - img.width * ratio) / 2;
    var centerShift_y = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  }
  ScrollTrigger.create({
    trigger: ".DTT-right>canvas",
    ease: "power2.inOut",
    pin: true,
    // markers: true,
    scroller: `.main`,
    //   set start end according to preference
    start: `top top`,
    end: `+170%`,
  });
}
loco();
cluttereffect(".page2-desc>h1");
canvas1();
cluttereffect(".page4-desc>h1");
canvas2();
cluttereffect(".page6-desc>h1");
canvas3();
canvas4();

gsap.to(".page7-cir", {
  scrollTrigger: {
    trigger: `.page7-cir`,
    ease: "power2.inOut",
    // markers: true,
    start: `top center`,
    end: `650% top`,
    scroller: `.main`,
    scrub: 0.5,
  },
  scale: 2.5,
});
gsap.to(".page7-inner-cir", {
  scrollTrigger: {
    trigger: `.page7-inner-cir`,
    ease: "power2.inOut",
    start: `top center`,
    end: `650% top`,
    scroller: `.main`,
    scrub: 0.5,
  },
  scale: 3,
  backgroundColor: `#0a3bce91`,
});
for(let i=0;i<4;i++){
  gsap.to(`#DTT-${i+1}`, {
    scrollTrigger: {
      trigger: `#DTT-${i+1}`,
      ease: "power2.inOut",
      start: `center center`,
      end: `bottom top`,
      scroller: `.main`,
      scrub: 0.5,
      onEnter: () => document.getElementById(`DTT-${i+1}`).style.opacity = "1",
      onEnterBack: () => document.getElementById(`DTT-${i+1}`).style.opacity = "1",
      
      onLeave: () => document.getElementById(`DTT-${i+1}`).style.opacity = "0.5",
      onLeaveBack: () => document.getElementById(`DTT-${i+1}`).style.opacity = "0.5",
    },
  });
}
let xmouse, ymouse;
 document.querySelector(".page10").addEventListener("mousemove", (e) => {
   xmouse = e.clientX || e.pageX;
   ymouse = e.clientY || e.pageY;
   followmouse()
 })
 let ball = document.querySelector(".mousefollower");
 console.log('ball', ball)
 let x = void 0, y = void 0, dy = void 0, dx = void 0, tx = void 0 , ty = void 0, key = -1;
 let followmouse = function() {
   key = requestAnimationFrame(followmouse);
   if(!x || !y){
    x = xmouse;
    y = ymouse;
   } else {
    dx = ( xmouse - x)  * 0.025;
    dy = ( ymouse - y)  * 0.025;
    if (Math.abs(dx) + Math.abs(dy) > 0.5) {
      x = xmouse;
      y = ymouse;
    } else{
      x += dx;
      y += dy;
    }
   }
   ball.style.left = x + "px";
   ball.style.top = y + "px";
 }

document.querySelectorAll(".social").forEach(function(ele) {
  ele.addEventListener("mouseenter", function() {
    ele.querySelector(".cover").style.height = "100%";
  })});
document.querySelectorAll(".social").forEach(function(ele) {
  ele.addEventListener("mouseleave", function() {
    ele.querySelector(".cover").style.height = "0%";
  })});

