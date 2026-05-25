// aos
AOS.init();

// music
var music = document.querySelector('.music');
var isPlaying = false; 

// autoplay musik saat halaman dimuat
window.addEventListener('DOMContentLoaded', function () {
    if (music) {
        music.play().then(function () {
            isPlaying = true;
            var musicButton = document.getElementById('music-button'); // FIXED typo 'muisc-button'
            if (musicButton) {
                musicButton.innerHTML = '<i class="fas fa-fw fa-pause"></i>';
                musicButton.classList.add('rotate');
            }
        }).catch(function (err) {
            console.warn('Autoplay diblokir browser:', err);
        });
    }
});

// button music
function toggleMusic(event) {
    event.preventDefault();
    var musicButton = document.getElementById('music-button');
    if (!musicButton || !music) return;

    if (isPlaying) {
        musicButton.innerHTML = '<i class="fas fa-fw fa-compact-disc"></i>';
        musicButton.classList.remove('rotate');
        musicButton.style.transform = 'translateY(0)';
        music.pause();
    } else {
        musicButton.innerHTML = '<i class="fas fa-fw fa-pause"></i>';
        musicButton.classList.add('rotate');
        music.play().catch(function (err) {
            console.warn('Play gagal:', err);
        });
    }
    isPlaying = !isPlaying;
}

// countdown wedding
var countdownDate = new Date("June 09, 2026 10:00:00").getTime();
var x = setInterval(function () {
    var now = new Date().getTime();
    var distance = countdownDate - now;

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    var countdownElement = document.getElementById('countdown-wedding');
    if (countdownElement) {
        countdownElement.innerHTML = `
        <div class="col-lg-2 col-3">
            <div class="text-center p-2 rounded text-light">
                <h5>${days}</h5>
                <div>Hari</div>
            </div>
        </div>
        <div class="col-lg-2 col-3">
            <div class="text-center p-2 rounded text-light">
                <h5>${hours}</h5>
                <div>Jam</div>
            </div>
        </div>
        <div class="col-lg-2 col-3">
            <div class="text-center p-2 rounded text-light">
                <h5>${minutes}</h5>
                <div>Menit</div>
            </div>
        </div>
        <div class="col-lg-2 col-3">
            <div class="text-center p-2 rounded text-light">
                <h5>${seconds}</h5>
                <div>Detik</div>
            </div>
        </div>`;

        if (distance < 0) {
            clearInterval(x);
            countdownElement.innerHTML = "<span class='text-center p-3 rounded text-light m-2'><h2>Sudah dimulai!</h2></span>";
        }
    }
}, 1000);

// nama sambutan
const urlParams = new URLSearchParams(window.location.search); 
const panggilan = urlParams.get('p') || '';
const nama = urlParams.get('n') || '';
const namaSambutan = document.querySelector('#nama-sambutan');

if(namaSambutan) {
    namaSambutan.innerText = `${panggilan} ${nama}`.trim();
}

document.addEventListener('DOMContentLoaded', function () {
    var btnGetStarted = document.querySelector('.btn-get-started');
    var nav = document.querySelector('.nav');

    if (btnGetStarted && nav) {
        btnGetStarted.addEventListener('click', function () {
            nav.classList.add('show');
            var pembukaSection = document.querySelector('#pembuka-section');
            if (pembukaSection) {
                pembukaSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

// copy text
function copyText(el) {
    var content = jQuery(el).siblings('div.card-container').find('div.card-number').text().trim();
    var temp = document.createElement("textarea");
    document.body.appendChild(temp);
    temp.value = content.replace(/\s+/g, '');
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);

    jQuery(el).text('Berhasil di Copy');
    setTimeout(function () {
        jQuery(el).html(`<i class="fas fa-regular fa-copy"></i> Copy`);
    }, 2000); 
}

// rsvp
window.addEventListener("load", function(){
    const form = document.getElementById('rsvp-form');
    if (!form) return;

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const status = document.getElementById('status').value;
        const namaInput = document.getElementById('nama').value.trim();

        if (namaInput === "") {
            Swal.fire({
                icon: "error", // FIXED: Ditambahkan koma di akhir baris
                text: "Nama harus diisi"
            });
            return;
        }

        if (status === "" || status === "0") {
            Swal.fire({
                icon: "error", // FIXED: Ditambahkan koma di akhir baris
                text: "Pilih salah satu status terlebih dahulu"
            });
            return;
        }

        const data = new FormData(form);
        const action = e.target.action;
        const inputs = form.querySelectorAll('input, select, button');
        
        inputs.forEach(input => {
            input.disabled = true;
        });

        fetch(action, {
            method: 'POST', // FIXED: Ditambahkan koma pembatas parameter
            body: data
        })
        .then(() => {
            Swal.fire({
                icon: "success", // FIXED: Mengubah "Succsess" menjadi "success"
                text: "Konfirmasi kehadiran anda berhasil terkirim!"
            });
            form.reset();
        })
        .catch((error) => {
            Swal.fire({
                icon: "error",
                text: "Terjadi kesalahan sistem, silakan coba lagi."
            });
            console.error(error);
        })
        .finally(() => {
            inputs.forEach(input => {
                input.disabled = false; // FIXED: Typo 'disbaled' diperbaiki
            });
        });
    });
});