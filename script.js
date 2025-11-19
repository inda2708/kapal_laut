// berisi variable class panel yg di ambil dari html
const panels=document.querySelectorAll('.panel')
const sounds = [
    'sound kapal/kapal1.mp3', 
    'sound kapal/kapal2.mp3', 
    'sound kapal/kapal3.mp3',
    'sound kapal/kapal4.mp3',
    'sound kapal/kapal5.mp3',
    'sound kapal/kapal6.mp3', 
    'sound kapal/kapal7.mp3',
    'sound kapal/kapal8.mp3',
    'sound kapal/kapal9.mp3',
    'sound kapal/kapal10.mp3'
];//menampung sound yg telah di ambil dari folder sound kapal

let currentAudio = null;// mendeklarasikan variabel, yg valuenya belum berisi apa apa/null

panels.forEach((panel, index) => { //untuk menjalankan sebuah fungsi array
    panel.addEventListener('click', () => {//mengambil variabel panel lalu diisikan dengan event click
        removeActiveClasses();//ngehapus class dan sound sebelumnya
        panel.classList.add('active');// mengactifkan class baru
        playSound(sounds[index]); //memulai sound index yg akan  di click
    });
});

function removeActiveClasses(){//menghapus active class 
    panels.forEach(panel=> {
        panel.classList.remove('active')//menghapus classlist aktive dari panel
    })
    

//jika currentaudio di pause maka akan mengatur ulang waktu pemutaran audio
    if (currentAudio) {
        currentAudio.pause();  
        currentAudio.currentTime = 0;
    }
}

// memulai sound baru
function playSound(sound) {
    currentAudio = new Audio(sound);//dia akan memasukkan audio aru ke dalam variable current audio
    currentAudio.play();// lalu akan memulai variable current audio
}
