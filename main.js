document.addEventListener('DOMContentLoaded', () => {
    // Photo Carousel Logic
    const carouselItems = document.querySelectorAll('#image-carousel .carousel-item');
    let currentImageIndex = 0;

    function showNextImage() {
        carouselItems[currentImageIndex].classList.remove('active');
        currentImageIndex = (currentImageIndex + 1) % carouselItems.length;
        carouselItems[currentImageIndex].classList.add('active');
    }

    // Set an interval to change the image every 5 seconds
    setInterval(showNextImage, 5000);

    // Notice Board Marquee Logic
    const noticeList = document.querySelector('.notice-list');
    const marqueeContainer = document.querySelector('.marquee-container');

    // Duplicate the list items to create a continuous loop
    // This is important for the marquee to scroll seamlessly
    noticeList.innerHTML += noticeList.innerHTML;
});