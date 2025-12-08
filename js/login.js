let form = document.querySelector('form')
let req_inputs = document.querySelectorAll('.required')
console.log(req_inputs);

form.onsubmit = (e) => {
    req_inputs.forEach(el => {
        if(el.value.length == 0){
            e.preventDefault();
            el.style.borderColor = 'red'
        }else{
            el.style.borderColor = '#dbdbdb'
        }
    })
}


req_inputs.forEach(el => {
    el.onkeyup = () => {
        if(el.value.length > 0) {
            el.style.borderColor = '#dbdbdb'
        }else{
            el.style.borderColor = 'red'
        }
    }
})