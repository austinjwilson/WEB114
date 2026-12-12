// Austin Wilson Final Project 12/11/2026
"use strict";

// Array of my favorite photos
const photos = [
    {
        src: "photo1.jpg",
        title: "Contemporary Art Museum Chicago Downtown",
        alt: "Photo I took at the contemporary art museum in Chicago downtown. I went with my cousin for my birthday."
    },
    {
        src: "photo2.jpg",
        title: "Zombie Coffee",
        alt: "Photo I took of a coffee drink called the Zombie. The food was good as well."
    },
    {
        src: "photo3.jpg",
        title: "Sunset at Grandma's House",
        alt: "Photo I took of a sunset in my grandma's backyard."
    },
    {
        src: "photo4.jpg",
        title: "Miami Beach",
        alt: "Photo my cousin took at South Beach in Miami. We loved that place. RIP Jami."
    },
    {
        src: "photo5.jpg",
        title: "Curacao Beach",
        alt: "Photo I took at a beach in Curacao. That place is beautiful. I want to go back."
    }
];

// Start of the photos array
let currentPhotoIndex = 0;

// Dom Elemennts
const photoDoMElement = document.querySelector("#photoGallery");
const titleElement = document.querySelector("#title");
const captionElement = document.querySelector("#caption");
const headingElement = document.querySelector("#photoHeading");


// Previous and Next buttons
const prevButton = document.querySelector("#prevBtn");
const nextButton = document.querySelector("#nextBtn");


// Display function
function showPhoto(index) {
    // photo object from the photos array
    const photo = photos[index];

    // image source for the photo
    photoDoMElement.src = photo.src;

    // Accessibility description for the photo
    photoDoMElement.alt = photo.alt;
    
    // Title of photo
    titleElement.textContent = photo.title;
    
    // Description of the photo 
    captionElement.textContent = photo.alt;

    // Show the current photo number and total photos in the heading
    headingElement.textContent = `Photo ${index + 1} of ${photos.length}`;
    // Add one because the index starts at 0, we want to display the photo number starting from 1,
    // Also want to show the total number of photos photos.length, the length of the array 
}

// Show first photo when page loads
showPhoto(currentPhotoIndex);

// Previous Button function
function handlePrevButtonClick() {
    // Go backwards
    currentPhotoIndex--;

    // If currentPhotoIndex is less than 0, go to last photo of the array
    if (currentPhotoIndex < 0) {
        currentPhotoIndex = photos.length - 1;
    }
    showPhoto(currentPhotoIndex);
}


// Next Button function
function handleNextButtonClick() {
    // Next photo
    currentPhotoIndex++;

    // If currentPhotoIndex is greater than the length of array go to first photo
    if (currentPhotoIndex >= photos.length) {
        currentPhotoIndex = 0;
    }
    showPhoto(currentPhotoIndex); 
}

//Event Listeners for the buttons
prevButton.addEventListener("click", handlePrevButtonClick);
nextButton.addEventListener("click", handleNextButtonClick);