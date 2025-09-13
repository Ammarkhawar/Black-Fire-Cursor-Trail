// Object to store the coordinates
const coords = { x: 0, y: 0 };
// Select all circle elements
const circles = document.querySelectorAll('.circle');

const colors = [
  "#ffb56b",
  "#fdaf69",
  "#f89d63",
  "#f59761",
  "#ef865e",
  "#ec805d",
  "#e36e5c",
  "#df685c",
  "#d5585c",
  "#d1525c",
  "#c5415d",
  "#c03b5d",
  "#b22c5e",
  "#ac265e",
  "#9c155f",
  "#950f5f",
  "#830060",
  "#7c0060",
  "#680060",
  "#60005f",
  "#48005f",
  "#3d005e"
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
        x += (nextCircle.x - x) * 0.3;
        y += (nextCircle.y - y) * 0.3;
    })

    // This is the engine. It tells the browser: “run animateCircles again on the next screen refresh (~60 times per sec or framers per sec).”
    requestAnimationFrame(animateCircles);
}


animateCircles();