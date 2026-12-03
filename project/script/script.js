/* MENU */

const navbarToggle =
document.querySelector(".navbarToggle");

const navigation =
document.querySelector(".navigation");

function toggleMenu() {

    navigation.classList.toggle("active");

    navbarToggle.classList.toggle("active");
}

if (navbarToggle) {

    navbarToggle.addEventListener(
        "click",
        toggleMenu
    );
}

/* FOOTER */

function updateFooter() {

    const year =
    document.querySelector("#currentyear");

    const modified =
    document.querySelector("#lastModified");

    if (year) {
        year.textContent =
        new Date().getFullYear();
    }

    if (modified) {
        modified.textContent =
        `Last Modified: ${document.lastModified}`;
    }
}

updateFooter();

/* BACK TO TOP */

const backTopButton =
document.querySelector(".back-top");

function showBackButton() {

    if (!backTopButton) return;

    if (window.scrollY > 300) {
        backTopButton.classList.add("show");
    }
    else {
        backTopButton.classList.remove("show");
    }
}

window.addEventListener(
    "scroll",
    showBackButton
);

if (backTopButton) {

    backTopButton.addEventListener(
        "click",
        function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );
}

/* OBJECT */

const tourismAgency = {

    company: "Explore DRCongo",

    country:
    "Democratic Republic of the Congo",

    year: 2025,

    description() {

        return `${this.company}
promotes tourism in
${this.country}`;

    }
};

console.log(
tourismAgency.description()
);

/* ARRAY + ARRAY METHODS */

const destinations = [
    "Kinshasa",
    "Goma",
    "Lubumbashi",
    "Kisangani"
];

destinations.forEach(
destination =>
console.log(
`Available: ${destination}`
)
);

const upperDestinations =
destinations.map(
destination =>
destination.toUpperCase()
);

console.log(
upperDestinations
);

/* BOOKING FORM */

const bookingForm =
document.querySelector(
"#bookingForm"
);

function saveBooking(
travelerName,
destination
) {

    localStorage.setItem(
        "travelerName",
        travelerName
    );

    localStorage.setItem(
        "destination",
        destination
    );
}

function handleBooking(event) {

    event.preventDefault();

    const travelerName =
    document.querySelector(
        "#name"
    ).value;

    const destination =
    document.querySelector(
        "#destination"
    ).value;

    saveBooking(
        travelerName,
        destination
    );

    alert(
`Thank you ${travelerName}!
Your reservation for
${destination}
has been submitted.`
    );

    bookingForm.reset();
}

if (bookingForm) {

    bookingForm.addEventListener(
        "submit",
        handleBooking
    );
}

/* DESTINATION BUTTON */

const destinationSelect =
document.querySelector(
"#destination"
);

const bookingButton =
document.querySelector(
"#bookingButton"
);

function updateBookingButton() {

    if (
        destinationSelect &&
        bookingButton
    ) {

        bookingButton.textContent =
        `Reserve ${destinationSelect.value}`;
    }
}

if (
destinationSelect &&
bookingButton
) {

    destinationSelect.addEventListener(
        "change",
        updateBookingButton
    );
}

/* NEWSLETTER */

const newsletterButton =
document.querySelector(
".newsletter button"
);

function subscribeNewsletter() {

    const emailInput =
    document.querySelector(
        "#newsletterEmail"
    );

    if (
        emailInput.value.trim() === ""
    ) {

        alert(
        "Please enter a valid email."
        );

        return;
    }

    localStorage.setItem(
        "subscriberEmail",
        emailInput.value
    );

    alert(
`Thank you for subscribing
to Explore DRCongo!`
    );

    emailInput.value = "";
}

if (newsletterButton) {

    newsletterButton.addEventListener(
        "click",
        subscribeNewsletter
    );
}

/* LOCAL STORAGE */

function updateVisitCounter() {

    let visits =
    Number(
    localStorage.getItem(
        "pageVisits"
    )) || 0;

    visits++;

    localStorage.setItem(
        "pageVisits",
        visits
    );

    const counter =
    document.querySelector(
        "#visit-counter"
    );

    if (counter) {

        counter.textContent =
        `Visits: ${visits}`;
    }
}

updateVisitCounter();