document.addEventListener("DOMContentLoaded", function() {

    // ===================================================================
    // FITUR 1: EFEK MENGETIK (TYPING EFFECT) DI HALAMAN HOME
    // ===================================================================
    const typedTextSpan = document.querySelector("#typed-text");
    if (typedTextSpan) { // Cek dulu apakah elemennya ada
        const textArray = ["Web Developer", "Database Management", "UI/UX Designer"];
        const typingDelay = 100;
        const erasingDelay = 50;
        const newTextDelay = 2000;
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) {
                    textArrayIndex = 0;
                }
                setTimeout(type, typingDelay + 1100);
            }
        }
        
        // Mulai animasi
        type();
    }


    // ===================================================================
    // FITUR 2: NAVIGASI AKTIF SAAT SCROLL (SCROLLSPY)
    // ===================================================================
    const navLinks = document.querySelectorAll('header nav ul li a');
    const sections = document.querySelectorAll('main section');

    function changeLinkState() {
        let index = sections.length;
        while (--index && window.scrollY + 100 < sections[index].offsetTop) {} // Tambah offset agar lebih akurat

        navLinks.forEach((link) => link.classList.remove('active-link'));
        
        // Cari link yang sesuai berdasarkan href, bukan urutan
        const activeLink = document.querySelector(`header nav a[href="#${sections[index].id}"]`);
        if (activeLink) {
            activeLink.classList.add('active-link');
        }
    }
    
    // Panggil saat dimuat dan saat scroll
    changeLinkState();
    window.addEventListener('scroll', changeLinkState);


    // ===================================================================
    // FITUR 3: LIGHTBOX UNTUK GAMBAR SERTIFIKAT
    // ===================================================================
    const certLinks = document.querySelectorAll('.certificate-link');
    
    certLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Mencegah link membuka gambar di tab baru
            e.preventDefault();
            
            // Membuat dan menampilkan lightbox dengan gambar dari link yang diklik
            basicLightbox.create(`
                <img src="${link.href}" style="max-width: 90vw; max-height: 90vh;">
            `).show();
        });
    });

}); // <-- Ini adalah tag penutup dari document.addEventListener