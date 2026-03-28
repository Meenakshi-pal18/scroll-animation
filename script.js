
gsap.registerPlugin(ScrollTrigger);



/* intro animation */

gsap.to(".title span",{

opacity:1,

y:-15,

stagger:0.05,

duration:1

});



gsap.to(".tagline",{

opacity:1,

delay:0.6

});



gsap.to(".stat",{

opacity:1,

y:0,

stagger:0.3,

delay:1

});



/* scroll animation hero */

gsap.to(".image img",{

y:-180,

scrollTrigger:{

trigger:".hero",

start:"top top",

end:"bottom top",

scrub:1

}

});



gsap.to(".content",{

y:120,

scrollTrigger:{

trigger:".hero",

start:"top top",

end:"bottom top",

scrub:1

}

});



/* section text animation */

gsap.from(".section h2",{

opacity:0,

y:50,

duration:1,

scrollTrigger:{

trigger:".section",

start:"top 80%"

}

});



gsap.from(".section p",{

opacity:0,

y:30,

duration:1,

delay:0.2,

scrollTrigger:{

trigger:".section",

start:"top 80%"

}

});