
const navbarToggle = document.querySelector(".navbarToggle");
// const navbarMenu = document.querySelector(".navbarMenu");
const navigation = document.querySelector(".navigation");

navbarToggle.addEventListener("click", (e) => {
    navbarToggle.classList.toggle("active");
    // navbarMenu.classList.toggle("active");
    navigation.classList.toggle("active");

});




/* =====================================
   BACK TO TOP BUTTON
===================================== */
const backTopButton =
    document.createElement("button");
backTopButton.classList.add("back-top");
backTopButton.innerHTML =
    '<i class="fa-solid fa-arrow-up"></i>';
document.body.appendChild(backTopButton);
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backTopButton.classList.add("show");
    } else {
        backTopButton.classList.remove("show");
    }
});
backTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
/* =====================================
   BOOKING FORM
===================================== */
const bookingForm =
    document.querySelector("#bookingForm");
if (bookingForm) {
    bookingForm.addEventListener("submit", event => {
        event.preventDefault();
        const travelerName =
            document.querySelector("#name")?.value;
        alert(
            `Thank you ${travelerName}! Your reservation request has been successfully submitted.`
        );
        bookingForm.reset();
    });
}
/* =====================================
   DESTINATION SELECT
===================================== */
const destinationSelect =
    document.querySelector(
        "#bookingForm select"
    );
const bookingButton =
    document.querySelector(
        "#bookingForm button"
    );
if (destinationSelect && bookingButton) {
    destinationSelect.addEventListener("change", () => {
        const destination =
            destinationSelect.options[
                destinationSelect.selectedIndex
            ].text;
        bookingButton.textContent =
            `Reserve ${destination}`;
    });
}
/* =====================================
   NEWSLETTER
===================================== */
const newsletterButton =
    document.querySelector(".newsletter button");
if (newsletterButton) {
    newsletterButton.addEventListener("click", () => {
        const emailInput =
            document.querySelector(
                ".newsletter input[type='email']"
            );
        if (
            !emailInput ||
            emailInput.value.trim() === ""
        ) {
            alert(
                "Please enter a valid email address."
            );
            return;
        }
        alert(
            "Thank you for subscribing to Explore DRCongo!"
        );
        emailInput.value = "";
    });
}

