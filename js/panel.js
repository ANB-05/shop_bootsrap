let itrash = document.querySelectorAll('.itrash')
let iedit = document.querySelectorAll('.iedit')



itrash.forEach(e=>{
    e.addEventListener('click',e=>{
        e.target.parentElement.parentElement.parentElement.remove()
    })
})

iedit.forEach(e=>{
    e.addEventListener('click',e=>{
        let newtext = prompt('enter your new text : ')
        if(newtext.length > 28){
            alert('متن شما بیشتر از 28 کلمه هست!')
        }else{
            e.target.parentElement.parentElement.parentElement.children[1].innerText = newtext
        }
    })
})

