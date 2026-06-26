const testimonials = [
    {
        service: "Auditoría de Seguridad",
        quote: "Después de haber tenido experiencias muy difíciles con fraudes, intentos de phishing, accesos no autorizados y problemas con cuentas importantes, no me sentía segura trabajando con información sensible desde mi entorno de oficina. Restless Minds revisó mi red Wi-Fi, router, dispositivos críticos y cuentas principales. Además, recibí un reporte claro, recomendaciones prácticas y orientación para mejorar mis contraseñas y usar un gestor de forma segura. El servicio me dio mucha tranquilidad y me ayudó a entender mejor cómo protegerme. Sin duda lo recomendaría.",
        name: "Auditora de calidad en empresa transnacional",
        result: "Resultado: mayor tranquilidad, reporte de auditoría y mejoras prácticas de seguridad."
    },
    {
        service: "Auditoría de Seguridad para Emprendimiento Digital",
        quote: "Contacté a Restless Minds porque venía de experiencias muy estresantes con mi computadora, teléfono y cuentas personales. Me sentía insegura, tenía muchas dudas y no sabía qué riesgos eran reales ni cómo protegerme correctamente. Durante la auditoría revisaron mis activos críticos, resolvieron mis preguntas y me explicaron de forma clara cómo se ven realmente ciertos ataques y qué medidas sí ayudan a reducir riesgos. Después del servicio me sentí mucho más tranquila, con mayor control sobre mi seguridad y con recomendaciones concretas para seguir protegiendo mi información.",
        name: "Emprendedora",
        result: "Resultado: reducción de miedo, claridad técnica y recomendaciones accionables."
    },
    {
        service: "Control de Acceso Vehicular",
        quote: "Necesitaba controles para el acceso vehicular de mi privada, pero las opciones que me ofrecían eran caras y de baja calidad. Restless Minds me ayudó con la programación de controles, resolvió mis dudas y me entregó un control de mejor calidad, con buen alcance y funcionamiento confiable. Me pareció una excelente relación entre precio, calidad y servicio. Quedé satisfecho y volvería a contactarlos si necesito apoyo adicional.",
        name: "Padre de familia",
        result: "Resultado: controles funcionales, mejor alcance y mejor relación precio-calidad."
    }
];

document.addEventListener("DOMContentLoaded", () => {
    setupMobileNavigation();
    markActiveNavigationLink();
    displayFooterYear();
    displayTestimonials();
});

function setupMobileNavigation() {
    const menuButton = document.querySelector("#menu-button");
    const navigation = document.querySelector("#primary-navigation");

    if (!menuButton || !navigation) {
        return;
    }

    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.setAttribute("aria-expanded", `${isOpen}`);
        menuButton.textContent = isOpen ? "✕" : "☰";
    });
}

function markActiveNavigationLink() {
    const links = document.querySelectorAll(".primary-navigation a");
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    links.forEach((link) => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });
}

function displayFooterYear() {
    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = `${new Date().getFullYear()}`;
    }
}

function displayTestimonials() {
    const testimonialContainer = document.querySelector("#testimonial-cards");

    if (!testimonialContainer) {
        return;
    }

    testimonialContainer.innerHTML = testimonials.map((testimonial) => {
        return `
            <article class="testimonial-card">
                <p class="testimonial-service">${testimonial.service}</p>
                <p>"${testimonial.quote}"</p>
                <p><strong>${testimonial.name}</strong></p>
            </article>
        `;
    }).join("");
}