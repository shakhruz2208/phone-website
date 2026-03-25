let container2 = document.querySelector('.container')
let btn5 = document.querySelector('.btn5')
let chromeApp = document.querySelector('.chrome')
let clearCh = document.querySelector('.clearCh')
let google = document.querySelector('.google')
if (btn5) {
    btn5.addEventListener('click', ()=>{
    container2.classList.add('n')
    chromeApp.classList.add('start')
    clearCh.classList.add('st')
    google.classList.add('begin')
    sessionStorage.setItem('chromeOpened', 'ofc')
    sessionStorage.removeItem('removed')
})
}

if (sessionStorage.getItem('chromeOpened') ==='ofc') {
    container2.classList.add('n')
     chromeApp.classList.add('start')
    clearCh.classList.add('st')
    google.classList.add('begin')
}
if (clearCh) {
    

clearCh.addEventListener('click', ()=>{
    sessionStorage.clear()
    container2.classList.remove('n')
    chromeApp.classList.remove('start')
    clearCh.classList.remove('st')
    google.classList.remove('begin')
    sessionStorage.setItem('removed', 'yeah')
})}

if (sessionStorage.getItem('removed')==='yeah') {
    container2.classList.remove('n')
    chromeApp.classList.remove('start')
    clearCh.classList.remove('st')
    google.classList.remove('begin')
}
