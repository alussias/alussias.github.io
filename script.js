// Menampilkan/menghilangkan form pencarian saat klik ikon
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.navbar a');

    // Fungsi untuk menandai link aktif
    function updateActiveLink() {
        links.forEach(link => {
            const section = document.querySelector(link.getAttribute('href'));

            // Pastikan section ada
            if (section) {
                const rect = section.getBoundingClientRect();

                // Mengecek apakah bagian section ada di viewport
                if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    }

    // Menambahkan event listener untuk scroll
    window.addEventListener('scroll', updateActiveLink);

    // Memanggil fungsi saat pertama kali halaman dimuat
    updateActiveLink();

    // Event listener untuk dropdown provinsi
    const dropdownProvinsi = document.getElementById("provinsi");
    if (dropdownProvinsi) {
        dropdownProvinsi.addEventListener("change", function () {
            let selectedProvinsi = this.value;
            
            if (selectedProvinsi === "DI Yogyakarta") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/yogyakarta/kota-yogyakarta", "_blank");
            } else if (selectedProvinsi === "DKI Jakarta") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/jakarta", "_blank");
            } else if (selectedProvinsi === "Jawa Barat") {
                window.open("https://daftarsekolah.net/sekolah/smk/negeri/jawa-barat", "_blank");
            } else if (selectedProvinsi === "Jawa Tengah") {
                window.open("https://data.sekolah-kita.net/provinsi/Jawa%20Tengah_9/SMK", "_blank");
            } else if (selectedProvinsi === "Jawa Timur") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/jawa-timur", "_blank");
            } else if (selectedProvinsi === "Aceh") {
                window.open("https://data.sekolah-kita.net/provinsi/Aceh_20/SMK", "_blank");
            } else if (selectedProvinsi === "Sumatera Utara") {
                window.open("https://data.sekolah-kita.net/provinsi/Sumatera%20Utara_33/SMK", "_blank");
            } else if (selectedProvinsi === "Sumatera Selatan") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/sumatera-selatan", "_blank");
            } else if (selectedProvinsi === "Sumatera Barat") {
                window.open("https://daftarsekolah.net/sekolah/smk/negeri/sumatera-barat", "_blank");
            } else if (selectedProvinsi === "Riau") {
                window.open("https://daftarsekolah.net/sekolah/smk/negeri/riau", "_blank");
            } else if (selectedProvinsi === "Kepulauan Riau") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/kepulauan-riau", "_blank");
            } else if (selectedProvinsi === "Jambi") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/jambi/kota-jambi", "_blank");
            } else if (selectedProvinsi === "Bengkulu") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/bengkulu", "_blank");
            } else if (selectedProvinsi === "Lampung") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/lampung/kota-bandar-lampung", "_blank");
            } else if (selectedProvinsi === "Bangka") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/bangka-belitung/kab-bangka", "_blank");
            } else if (selectedProvinsi === "Banten") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/banten", "_blank");
            } else if (selectedProvinsi === "Bali") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/bali", "_blank");
            } else if (selectedProvinsi === "Nusa Tenggara Barat") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/nusa-tenggara-barat/page/17", "_blank");
            } else if (selectedProvinsi === "Nusa Tenggara Timur") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/nusa-tenggara-timur", "_blank");
            } else if (selectedProvinsi === "Kalimantan Barat") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/kalimantan-barat", "_blank");
            } else if (selectedProvinsi === "Kalimantan Selatan") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/kalimantan-selatan", "_blank");
            } else if (selectedProvinsi === "Kalimantan Utara") {
                window.open("https://daftarsekolah.net/sekolah/smk/negeri/kalimantan-utara", "_blank");
            } else if (selectedProvinsi === "Kalimantan Timur") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/kalimantan-timur", "_blank");
            } else if (selectedProvinsi === "Kalimantan Tengah") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/kalimantan-tengah", "_blank");
            } else if (selectedProvinsi === "Sulawesi Utara") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/sulawesi-utara", "_blank");
            } else if (selectedProvinsi === "Sulawesi Tengah") {
                window.open("https://daftarsekolah.net/sekolah/smk/negeri/sulawesi-tengah", "_blank");
            } else if (selectedProvinsi === "Sulawesi Selatan") {
                window.open("https://daftarsekolah.net/sekolah/smk/negeri/sulawesi-selatan", "_blank");
            } else if (selectedProvinsi === "Sulawesi Tenggara") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/sulawesi-tenggara#:~:text=Dalam%20basis%20data%20kami%20tercatat,77%25)%20SMK%20milik%20swasta.", "_blank");
            } else if (selectedProvinsi === "Sulawesi Barat") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/sulawesi-barat", "_blank");
            } else if (selectedProvinsi === "Gorontalo") {
                window.open("https://daftarsekolah.net/sekolah/smk/negeri/gorontalo", "_blank");
            } else if (selectedProvinsi === "Maluku") {
                window.open("https://daftarsekolah.net/sekolah/smk/negeri/maluku", "_blank");
            } else if (selectedProvinsi === "Maluku Utara") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/maluku-utara/page/5", "_blank");
            } else if (selectedProvinsi === "Papua") {
                window.open("https://data.sekolah-kita.net/provinsi/Papua_23/SMK", "_blank");
            } else if (selectedProvinsi === "Papua Barat") {
                window.open("https://daftarsekolah.net/sekolah/smk/all/papua-barat", "_blank");
            }
        });
    }
});
  
    // FAQ utama toggle (menampilkan jawabannya)
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const answer = button.nextElementSibling;
            answer.style.display = (answer.style.display === 'block') ? 'none' : 'block';
        });
    });

    // Sub FAQ toggle (hanya satu terbuka)
    document.querySelectorAll('.sub-faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const answer = button.nextElementSibling;

            // Tutup semua sub-faq-answer kecuali yang sedang diklik
            document.querySelectorAll('.sub-faq-answer').forEach(a => {
                if (a !== answer) a.style.display = 'none';
            });

            // Toggle yang diklik
            answer.style.display = (answer.style.display === 'block') ? 'none' : 'block';
        });
    });
