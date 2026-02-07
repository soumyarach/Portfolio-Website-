// Smooth Scroll
function scrollToSection(section) {
    document.getElementById(section).scrollIntoView({ behavior: "smooth" });
}

// Portfolio Projects Data
const projects = [
    { title: "Weather App", desc: "Real-time weather info using API." },
    { title: "Calculator", desc: "Fully functional JS calculator." },
    { title: "To-Do App", desc: "Task management web app." },
    { title: "Digital Clock", desc: "Live time digital clock." }
];

// Load Projects into HTML
const container = document.getElementById("projectContainer");

projects.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("project");
    div.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
    `;
    container.appendChild(div);
});

// Contact Form Submission
document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
});