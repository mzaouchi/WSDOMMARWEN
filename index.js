// var sadok = document.getElementById('title')

// sadok.style.color = 'green'

// var x = document.getElementsByClassName("para")
// console.log(x)
// x[1].style.color = "blue"


// var paragraphes = document.getElementsByTagName('p')

// console.log(paragraphes)

// paragraphes[0].style.color = 'red'

// var parA = document.querySelector('.para')

// console.log(parA)

// var titre = document.querySelector('#title')

// console.log(titre)

// titre.style.color =  "blue"


// var y = document.querySelectorAll('.para')

// console.log(y)

// y[0].style.color = "yellow"

// var principal = document.getElementsByTagName('div')

// console.log(principal[0])


// var main = document.getElementById('main')

// console.log(main)

// console.log(main.innerHTML)

// console.log(main.innerText)

// var x = document.getElementById('title')

// x.nextElementSibling.nextElementSibling.style.color = 'pink'

// var main = document.querySelector('div')
// main.lastElementChild.previousElementSibling.style.color = 'red'
// main.firstElementChild.style.color = 'yellow'

// var main = document.getElementById('main')
// var newBut = document.createElement('button')
// newBut.innerText = "Marwen"
// newBut.style.color = 'red'
// newBut.style.backgroundColor = 'green'
// main.appendChild(newBut)

// var titre = document.querySelector('#title')

// titre.setAttribute('class', 'a7mer')

// function jihen(){
//     alert('Ahla jihen')
// }


// var butt = document.querySelector('button')

// butt.addEventListener('click',function(){
//     alert('Jihen')
// })

// var btnPlus = document.querySelector('.btnPlus')

// btnPlus.addEventListener('click', function(){
//     btnPlus.previousElementSibling.innerText ++
// })





// var btnMoins = document.querySelector('.btnMoins')

// btnMoins.addEventListener('click', function(){
//     if(btnMoins.nextElementSibling.innerText > 0){
//         btnMoins.nextElementSibling.innerText --
//     }
    
// })


var btnPlus = document.querySelectorAll('.btnPlus')

// console.log(btnPlus)


for(let i = 0 ; i < btnPlus.length; i++){
    btnPlus[i].addEventListener('click', function(){
        btnPlus[i].previousElementSibling.innerText ++
    })
}







var btnMoins = document.querySelectorAll('.btnMoins')

for(let i = 0 ; i < btnMoins.length; i++){
    btnMoins[i].addEventListener('click', function(){
        if(btnMoins[i].nextElementSibling.innerText > 0){
            btnMoins[i].nextElementSibling.innerText --
        }
        
    })
}