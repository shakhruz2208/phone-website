let btn7 = document.querySelector('.btn7')
let container = document.querySelector('.container')
let clock = document.querySelector('.clock')
let clearLS = document.querySelector('.clearLS')

let text = document.querySelector('.clock .center h1')

let intervalStarted = false

if (btn7) {
    btn7.addEventListener('click', () => {
    container.classList.add('none')
    clock.classList.add('active')
    clearLS.classList.add('act')
    text.classList.remove('none')
    sessionStorage.setItem('calendarOpened', 'yes')
    localStorage.removeItem('cleared') 

    
    if (!intervalStarted) {
        startClock()
        intervalStarted = true
    }
})
}




if (sessionStorage.getItem('calendarOpened') === 'yes') {
    container.classList.add('none')
    clock.classList.add('active')
    clearLS.classList.add('act')
    text.classList.remove('none')
    if (!intervalStarted) {
        startClock()
        intervalStarted = true
    }
}


function startClock() {
       setInterval(() => {
        let date = new Date();
        let hour = date.getHours().toString().padStart(2, '0')
        let minute = date.getMinutes().toString().padStart(2, '0')
        let seconds = date.getSeconds().toString().padStart(2, '0')

        text.textContent = `${hour}:${minute}:${seconds}`
    }, 1000)
}



clearLS.addEventListener('click', () => {
    sessionStorage.clear()

    container.classList.remove('none')
    clock.classList.remove('active')
    clearLS.classList.remove('act')
    text.classList.add('none')
    sessionStorage.setItem('cleared', 'ok')
})


if (sessionStorage.getItem('cleared') === 'ok') {
    container.classList.remove('none')
    clock.classList.remove('active')
    clearLS.classList.remove('act')
    text.classList.add('none')
}



