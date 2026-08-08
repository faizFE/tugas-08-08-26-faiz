const email = document.querySelector('#email')
const password = document.querySelector('#password')
const button = document.querySelector('.btn')

function pindahIndex(){
    if(email.value == ''){
        alert('masukkan email anda')
    } else if (password.value == ''){
        alert('masukkan password anda')
    } else if(localStorage.getItem('email') != email.value) {
        alert('email anda salah')
    } else if(localStorage.getItem('password') != password.value) {
        alert('password anda salah')
    } else if (localStorage.getItem('isregister') != 'register') {
        alert('email belum terdaftar')
    } else {
        alert('berhasil masuk')
        window.location.href = 'index.html'
        localStorage.setItem('status', 'login')
    }
}

button.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('masuk')

    pindahIndex()
})

if(localStorage.getItem('status') == 'login') {
    window.location.href = 'index.html'
}