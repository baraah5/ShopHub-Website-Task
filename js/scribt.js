let open = document.querySelector('.menu button')
let close = document.querySelector('.sidemenu .close')
let side = document.querySelector('.sidemenu')

let active = document.querySelector('.back-top')



open.onclick = () => side.classList.add('open')

close.onclick = () =>  side.classList.remove('open')

window.onscroll = ()=>{
    // console.log(window.pageYOffset)

    if(window.pageYOffset > 300){
        console.log('ntjg')
        active.classList.add('active')
    } else {
        active.classList.remove('active')
    }
}

active.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}

let form = document.querySelector('form')
let req_inputs = document.querySelectorAll('.required')
console.log(req_inputs);

form.onsubmit = (e) => {
    req_inputs.forEach(el => {
        if(el.value.length == 0){
            e.preventDefault();
            el.style.borderColor = 'red'
        }else{
            el.style.borderColor = '#fff'
        }
    })
}


req_inputs.forEach(el => {
    el.onkeyup = () => {
        if(el.value.length > 0) {
            el.style.borderColor = '#fff'
        }else{
            el.style.borderColor = 'red'
        }
    }
})