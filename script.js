const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnim(){
    var tl = gsap.timeline();

    tl.from(".nav", {
        y: -10,
        opacity: 0,
        ease: "expo.inOut",
        duration: 1.5,
        stagger: .2
    })
    .to(".boundingelem", {
        y: 0,
        ease: "expo.inOut",
        duration: 2,
        delay: -1
    })
    .from("#herofooter", {
        y: -10,
        opacity: 0,
        ease: "expo.inOut",
        duration: 1.5,
        delay: -.1
    });
}

//  GLOBAL cursor values
let xscale = 1;
let yscale = 1;
let xprev = 0;
let yprev = 0;
function circleMouseFollower(){
    window.addEventListener("mousemove", (dets) => {

        xscale = gsap.utils.clamp(0.8, 1.2, dets.clientX - xprev);
        yscale = gsap.utils.clamp(0.8, 1.2, dets.clientY - yprev);

        xprev = dets.clientX;
        yprev = dets.clientY;

        gsap.to("#minicircle", {
            x: dets.clientX,
            y: dets.clientY,
            scaleX: xscale,
            scaleY: yscale,
            duration: 0.2,
            ease: "power3.out"
        });
    });
}

circleMouseFollower();
firstPageAnim();


document.querySelectorAll('.elem').forEach((elem)=>{
    let rotate = 0;
    let diffrot = 0;
    elem.addEventListener("mouseleave",(details)=>{
        let diff = details.clientY-elem.getBoundingClientRect().top
        diffrot = details.clientX-rotate;
        rotate= details.clientX;
        gsap.utils.clamp(-20,20,diff);
        
        gsap.to(elem.querySelector('img'),{
            opacity:0,
            ease: Power3,
            duration:0.5
        })
    })

    elem.addEventListener("mousemove",(details)=>{
        let diff = details.clientY-elem.getBoundingClientRect().top
        diffrot = details.clientX-rotate;
        rotate= details.clientX;
        gsap.utils.clamp(-20,20,diff);
        
        gsap.to(elem.querySelector('img'),{
            opacity:1,
            ease: Power3,
            top:diff,
            left:details.clientX,
            rotate: gsap.utils.clamp(-20,20,diffrot *0.5)
        })
    })
})