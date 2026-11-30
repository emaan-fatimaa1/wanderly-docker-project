
// ===== WANDERLY DESTINATION SLIDER =====

// Destinations data
const destinations = [
    {
        name: "Dolomites, Italy",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=2200&q=90"
    },
    {
        name: "Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=2200&q=90"
    },
    {
        name: "Kyoto, Japan",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=2200&q=90"
    }
];


// Select HTML elements
const background = document.querySelector(".background-image");
const destinationName = document.querySelector(".location h3");
const currentSlide = document.querySelector(".slide-info span:first-child");

const prevButton = document.querySelector("#prevSlide");
const nextButton = document.querySelector("#nextSlide");


// Current destination index
let currentIndex = 0;


// Update destination information
function updateDestination() {

    const destination = destinations[currentIndex];

    background.style.backgroundImage =
        `url("${destination.image}")`;

    destinationName.textContent = destination.name;

    currentSlide.textContent =
        `0${currentIndex + 1}`;
}


// Previous destination
prevButton.addEventListener("click", () => {

    currentIndex =
        (currentIndex - 1 + destinations.length) % destinations.length;

    updateDestination();

});


// Next destination
nextButton.addEventListener("click", () => {

    currentIndex =
        (currentIndex + 1) % destinations.length;

    updateDestination();

});


// Automatic slider
setInterval(() => {

    currentIndex =
        (currentIndex + 1) % destinations.length;

    updateDestination();

}, 5000);


// Initialize first destination
updateDestination();
