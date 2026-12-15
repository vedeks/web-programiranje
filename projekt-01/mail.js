const mailModal = document.getElementById("mailModal");
const sendMailBtn = document.getElementById("sendMailBtn");
const cancelMailBtn = document.getElementById("cancelMailBtn");
const mailForm = document.getElementById("mailForm");
const recipientEmail = document.getElementById("recipientEmail");

sendMailBtn.addEventListener("click", () => {
    mailModal.style.display = "flex";
    recipientEmail.value = "";
    recipientEmail.focus();
});

cancelMailBtn.addEventListener("click", () => {
    mailModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === mailModal) {
        mailModal.style.display = "none";
    }
});


mailForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = recipientEmail.value.trim();
    const page = window.location.pathname;

    let subject = "";
    let body = "";

    if (page.includes("whiteboard")) {

        subject = "Interaktivni Whiteboard";
        body = "Pozdrav!\n\nSaljem vam svoj Whiteboard.\nPDF dokument potrebno je priloziti rucno.";

    } else if (page.includes("visionboard")) {

        subject = "Vision Board";
        body = "Pozdrav!\n\nSadrzaj moje vizualne ploce:\n\n";

        document.querySelectorAll(".note, .quote").forEach(item => {
            const copy = item.cloneNode(true);
            copy.querySelectorAll(".delete-btn").forEach(btn => btn.remove());
            body += "- " + copy.textContent.trim() + "\n";
        });

    } else if (page.includes("kanban")) {

        subject = "Kanban Board";
        body = "Pozdrav!\n\nMoji zadaci:\n\n";

        document.querySelectorAll(".column").forEach(column => {

            body += column.querySelector("h2").textContent + ":\n";

            column.querySelectorAll(".task").forEach(task => {
                body += "- " + task.textContent + "\n";
            });

            body += "\n";
        });
    }

    const mailtoLink = "mailto:" + email
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);

    mailModal.style.display = "none";

    window.location.href = mailtoLink;
});

