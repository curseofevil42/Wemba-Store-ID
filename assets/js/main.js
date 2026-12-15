var root = document.documentElement;
var kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menu untuk layar HP
var tombol = document.querySelector('.menu-toggle');
var menu = document.getElementById('menu-utama');
if (tombol && menu) {
    tombol.addEventListener('click', function () {
        var buka = menu.classList.toggle('open');
        tombol.setAttribute('aria-expanded', buka ? 'true' : 'false');
    });
}

// Bayangan header saat halaman digulir
var header = document.querySelector('header');
// Gerak halus oval dan stiker di hero
var hero = document.querySelector('.hero-photo');
var menunggu = false;
function saatGulir() {
    if (menunggu) return;
    menunggu = true;
    requestAnimationFrame(function () {
        var y = window.scrollY;
        if (header) header.classList.toggle('scrolled', y > 8);
        if (hero && !kurangiGerak && y < 900) {
            hero.style.setProperty('--py', (y * -0.08) + 'px');
            hero.style.setProperty('--py2', (y * 0.1) + 'px');
        }
        menunggu = false;
    });
}
window.addEventListener('scroll', saatGulir, { passive: true });
saatGulir();

// Elemen muncul saat masuk layar
var elemen = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !kurangiGerak) {
    var pengamat = new IntersectionObserver(function (daftar) {
        daftar.forEach(function (d) {
            if (d.isIntersecting) {
                d.target.classList.add('in-view');
                pengamat.unobserve(d.target);
            }
        });
    }, { threshold: 0.15 });
    elemen.forEach(function (el) { pengamat.observe(el); });
} else {
    elemen.forEach(function (el) { el.classList.add('in-view'); });
}

// Formulir pemesanan: membuka WhatsApp dengan pesan yang sudah terisi
var form = document.getElementById('form-pesan');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var data = new FormData(form);
        var baris = [
            'Halo Wemba Store, saya mau pesan.',
            'Nama: ' + data.get('nama'),
            'Produk: ' + data.get('produk'),
            'Pembayaran: ' + data.get('pembayaran')
        ];
        if (data.get('email')) baris.push('Email: ' + data.get('email'));
        baris.push('Catatan: ' + (data.get('catatan') || '-'));
        var status = document.getElementById('status-form');
        if (status) status.textContent = 'Membuka WhatsApp dengan pesan pesanan Anda...';
        window.open('https://wa.me/6285876072340?text=' + encodeURIComponent(baris.join('\n')), '_blank', 'noopener');
    });
}

// Pilih warna: ganti foto produk sesuai warna
document.querySelectorAll('[data-gallery]').forEach(function (kartu) {
    var foto = kartu.querySelector('.product-photo img');
    var tombolWarna = kartu.querySelectorAll('.swatch');
    tombolWarna.forEach(function (btn) {
        btn.addEventListener('click', function () {
            if (btn.getAttribute('aria-pressed') === 'true') return;
            tombolWarna.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
            btn.setAttribute('aria-pressed', 'true');
            foto.classList.add('swap');
            setTimeout(function () {
                foto.src = btn.dataset.src;
                foto.alt = btn.dataset.alt;
                foto.style.objectPosition = btn.dataset.pos;
                foto.onload = function () { foto.classList.remove('swap'); };
                setTimeout(function () { foto.classList.remove('swap'); }, 600);
            }, kurangiGerak ? 0 : 200);
        });
    });
});
