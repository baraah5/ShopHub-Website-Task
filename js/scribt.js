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