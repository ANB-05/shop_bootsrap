let bn = document.querySelector('.bannernav')
let txr = document.querySelector('.textright')
let plans_card =document.querySelectorAll('.pcard')




//navbar_button
document.querySelector('.navbutton').addEventListener('click',e =>{
    let bu = e.target
    bu.classList.toggle('change')

})

//change_navigationBar
document.addEventListener('scroll',()=>{
    if(window.scrollY > 1000){
        bn.classList.add('bannernav2')
    }else{
        bn.classList.remove('bannernav2')
    }
})

//medals_text
document.addEventListener('scroll',()=>{
    if(window.scrollY > 700){
        txr.classList.add('fromright')
    }else{
        txr.classList.remove('fromright')
    }
})

//palns_card
document.addEventListener('scroll',()=>{
    if(window.scrollY > 2700){
        plans_card[0].classList.add('movefromright')
        plans_card[1].classList.add('movefrombottom')
        plans_card[2].classList.add('movefromleft')
    }else{
        plans_card[0].classList.remove('movefromright')
        plans_card[1].classList.remove('movefrombottom')
        plans_card[2].classList.remove('movefromleft')
    }
})




