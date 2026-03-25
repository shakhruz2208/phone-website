let container3 = document.querySelector('.container')
let btn9 = document.querySelector('.btn9')
let ToDoApp = document.querySelector('.ToDo')
let clearTo = document.querySelector('.clearTo')
let list = document.querySelector('.ToDoList')

let inputs = document.querySelector('.inputs')
let add = document.querySelector('.add')
let inp = document.querySelector('.inp')
let box2 = document.querySelector('.box2')
let remove = document.querySelector('.remove')
let todos = JSON.parse(localStorage.getItem('todos')) || []

if (btn9) {
    btn9.addEventListener('click',()=>{
        container3.classList.add('invisible')
        ToDoApp.classList.add('lets')
        clearTo.classList.add('get')
        list.classList.add('go')
        inputs.classList.add('s')
        box2.classList.add('b')
        sessionStorage.setItem('ToDoOpened', 'yeah')
        sessionStorage.removeItem('remove')
})
}

if (sessionStorage.getItem('ToDoOpened') ==='yeah') {
    container3.classList.add('invisible')
     ToDoApp.classList.add('lets')
    clearTo.classList.add('get')
    list.classList.add('go')
    inputs.classList.add('s')
    box2.classList.add('b')
}
if (clearTo) {
    

clearTo.addEventListener('click', ()=>{
    sessionStorage.clear()
    container3.classList.remove('invisible')
    ToDoApp.classList.remove('lets')
    clearTo.classList.remove('get')
    list.classList.remove('go')
    inputs.classList.remove('s')
    box2.classList.remove('b')
    sessionStorage.setItem('remove', 'yes')
})}

if (sessionStorage.getItem('remove')==='yes') {
    container3.classList.remove('invisible')
    ToDoApp.classList.remove('lets')
    clearTo.classList.remove('get')
    list.classList.remove('go')
    inputs.classList.remove('s')
    box2.classList.remove('b')
}



if (add) {
    add.addEventListener('click', () => {
        if (inp.value.trim() === '') return

        todos.push(inp.value)
        localStorage.setItem('todos', JSON.stringify(todos))
        renderTodos()
        inp.value = ''
        try {
            Swal.fire({
            title: "Successfully Added",
            icon: "success"
});
        } catch (error) {
            Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",});
        }
    })
}


if (remove) {
    remove.addEventListener('click', () => {
        todos.pop()
        localStorage.setItem('todos', JSON.stringify(todos))
        renderTodos()

    })}

function renderTodos() {
    box2.innerHTML = ''
    todos.forEach(text => {
        let d = document.createElement('h3')
        d.textContent = text
        d.classList.add('item')
        d.addEventListener('click', () => {
            d.classList.toggle('selected')
        })
        box2.appendChild(d)
    })
}

renderTodos()

