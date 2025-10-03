// mapping tombol -> slide id
const slidesMap = {
    'word': 'slideWord',
    'ppt': 'slidePpt',
    'canva': 'slideCanva',
    'cert': 'slideCert'
};

let carouselIntervals = {};

// tampilkan satu slide sesuai key
function showSlide(key) {
    const container = document.getElementById('slideContainer');
    const slideId = slidesMap[key];
    if (!slideId) return;

    // tampilkan overlay
    container.style.display = 'flex';
    container.setAttribute('aria-hidden', 'false');

    // sembunyikan semua slide terlebih dahulu
    const slides = container.querySelectorAll('.slide');
    slides.forEach(s => s.style.display = 'none');

    // tampilkan slide yg dipilih
    const slide = document.getElementById(slideId);
    if (!slide) return;
    slide.style.display = 'block';

    // hentikan carousel lama
    Object.values(carouselIntervals).forEach(clearInterval);

    // mulai carousel untuk slide itu (jika ada gambar lebih dari 1)
    const imgs = slide.querySelectorAll('.carousel');
    if (imgs.length > 0) {
        let currentIndex = 0;
        imgs.forEach(img => img.classList.remove('active'));
        imgs[currentIndex].classList.add('active');

        carouselIntervals[slideId] = setInterval(() => {
            imgs[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % imgs.length;
            imgs[currentIndex].classList.add('active');
        }, 2000);
    }
}

// tutup overlay & bersihkan interval
function closeSlide() {
    const container = document.getElementById('slideContainer');
    container.style.display = 'none';
    container.setAttribute('aria-hidden', 'true');
    Object.values(carouselIntervals).forEach(clearInterval);
}



