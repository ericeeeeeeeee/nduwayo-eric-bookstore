
document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to Nduwayo Eric's Bookstore!");
});

document.addEventListener("DOMContentLoaded", () => {

    const orderForm = document.getElementById("orderForm");

    orderForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value;
        const email = document.getElementById("customerEmail").value;
        const phone = document.getElementById("customerPhone").value;
        const format = document.getElementById("bookFormat").value;
        const message = document.getElementById("customerMessage").value;

        const subject = "DREAM BIG - Book Enquiry";

        const body = `
New enquiry for DREAM BIG

Name: ${name}
Email: ${email}
Phone: ${phone}
Preferred format: ${format}

Message: ${message}

Book author: Nduwayo Eric
        `;

        const mailto =
            "mailto:ericmichael027@gmail.com" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        document.getElementById("formMessage").textContent =
            "Your email application should open with your enquiry.";

        window.location.href = mailto;

    });

});
