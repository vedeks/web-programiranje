
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const body = `Ime i prezime: ${fullName}
E-mail: ${email}

Poruka:
${message}`;

    const mailtoLink = "mailto:info@ipi-akademija.ba"
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);

    window.location.href = mailtoLink;
});

