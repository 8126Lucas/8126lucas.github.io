document.addEventListener("DOMContentLoaded", function() {
    gsap.to('.loading', {
        y: -60, 
        duration: 1, 
        delay: 1, 
        rotation: 360, 
        // backgroundColor: "#ffdb58", 
        backgroundColor: "#F2F2F2", 
        repeat: -1, 
        yoyo: true, 
        stagger:0.5
});
});