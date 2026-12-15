document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    if (!form) return;
    form.addEventListener("submit", function (event) {

        event.preventDefault();
        
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");
        const formMessage = document.getElementById("formMessage");

        formMessage.textContent = "";

        if
        (name.value.trim() === "" ||
        email.value.trim() === "" ||
        subject.value.trim() === "" ||
        message.value.trim() === "" )

        {
            event.preventDefault();
            formMessage.textContent = "Please complete all fields before submitting.";
            return;
        }

        if (!email.value.include("@"))
        {
            event.preventDefault();
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }

        formMessage.style.color = "green";
        formMessage.textContent = "Message successfully sent."
    });

});