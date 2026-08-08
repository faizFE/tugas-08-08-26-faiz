const email = document.querySelector('#email')
const password = document.querySelector('#password')
const button = document.querySelector('.btn')

function pindahLogin(){
    if(email.value == ''){
        alert('masukkan email anda')
    } else if (password.value == '') {
        alert('masukkan password anda')
    } else {
        alert('email berhasil terdaftar')
        window.location.href = "login.html"
        localStorage.setItem('isregister', 'register')
        localStorage.setItem('email', email.value)
        localStorage.setItem('password', password.value)
    }
}

button.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('tes')

    pindahLogin()
})

if(localStorage.getItem('isregister') == 'register' && localStorage.getItem('status') == 'login') {
    window.location.href = 'index.html'
}