let active = document.querySelector('.back-top')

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