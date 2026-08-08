const button = document.querySelector('#logout')

        button.addEventListener('click', () => {
            console.log('oy')

            localStorage.removeItem('status')
            window.location.href = 'login.html'
        })
        
        if(localStorage.getItem('status') != 'login') {
            alert('anda belum login')
            window.location.href = 'login.html'
        }