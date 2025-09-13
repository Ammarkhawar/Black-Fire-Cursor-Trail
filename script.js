// Object to store the coordinates
const coords = { x: 0, y: 0 };
// Select all circle elements
const circles = document.querySelectorAll('.circle');

const colors = [
  "#e0f7fa", // very light cyan
  "#b3e5fc",
  "#81d4fa",
  "#4fc3f7",
  "#29b6f6",
  "#03a9f4", // bright blue
  "#039be5",
  "#0288d1",
  "#26c6da", // teal-ish cyan
  "#4dd0e1",
  "#80deea",
  "#b2ebf2",
  "#bbdefb", // pale sky blue
  "#90caf9",
  "#64b5f6",
  "#42a5f5",
  "#5c6bc0", // soft violet-blue
  "#7986cb",
  "#9fa8da",
  "#c5cae9"  // light lavender
];



circles.forEach((circle, index) => {
    circle.x = 0;
    circle.y = 0;
    circle.style.backgroundColor = colors[index % colors.length];
})

// When you move the mouse, you just store its position into coords.
window.addEventListener('mousemove', (e) => {
    coords.x = e.clientX;
    coords.y = e.clientY;
    console.log("coords: ", coords);
})

function animateCircles() {

    //Every frame, copy the current target
    let x = coords.x;
    let y = coords.y;

    circles.forEach((circle, index) => {

        //Place each circle
        circle.style.left = (x - 12) + 'px';
        circle.style.top = (y - 12) + 'px';

        //Scale the circles - Head big, tail small.
        circle.style.scale = (circles.length - index) / 10;

        // z-index: head above, tail behind
        circle.style.zIndex = String(circles.length - index);

        // Remember where each circle was placed this frame
        circle.x = x;
        circle.y = y;

        const nextCircle = circles[index + 1] || circles[0];
        //makes the circles follow each other
        x += (nextCircle.x - x) * 0.2;
        y += (nextCircle.y - y) * 0.2;
    })

    // This is the engine. It tells the browser: “run animateCircles again on the next screen refresh (~60 times per sec or framers per sec).”
    requestAnimationFrame(animateCircles);
}


animateCircles();