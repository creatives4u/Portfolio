const cursorCircle = document.querySelector(".cursor-circle");

const heading = document.querySelector(".container h1");

// Update circle position on mouse move
document.addEventListener("mousemove", (e) => {

const mouseX = e.clientX;
const mouseY = e.clientY;

// move the circle to the cursor position
cursorCircle.style.left =`${mouseX}px`;
cursorCircle.style.top =`${mouseY}px`;

// handle hover effect on the heading
heading.addEventListener("mouseenter",()=> {
cursorCircle.style.width ="320px";
cursorCircle.style.height ="320px";
});

heading.addEventListener("mouseleave",()=> {
    cursorCircle.style.width ="25px";
    cursorCircle.style.height ="25px";
    });

});