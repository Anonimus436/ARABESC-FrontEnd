let mdish = document.getElementById("dishs") ;
let sweetdish = document.getElementById("sweet") ;
let saladdish = document.getElementById("saladfood") ;
let drink = document.getElementById("coffee") ;
let seconddish = document.getElementById("dishs2");

document.getElementById("maindish").addEventListener('click' , ()=>{
    sweetdish.style.display = "none";
    drink.style.display = "none" ;
    saladdish.style.display = "none" ;
    mdish.style.display = "block" ;
    seconddish.style.display = "block";
}) ;

document.getElementById("sweets").addEventListener('click' , ()=>{
    sweetdish.style.display = "block";
    drink.style.display = "none" ;
    saladdish.style.display = "none" ;
    mdish.style.display = "none" ;
    seconddish.style.display = "none";
}) ;

document.getElementById("drink").addEventListener('click' , ()=>{
    sweetdish.style.display = "none";
    drink.style.display = "block" ;
    saladdish.style.display = "none" ;
    mdish.style.display = "none" ;
    seconddish.style.display = "none";
}) ;

document.getElementById("salad").addEventListener('click' , ()=>{
    sweetdish.style.display = "none";
    drink.style.display = "none" ;
    saladdish.style.display = "block" ;
    mdish.style.display = "none" ;
    seconddish.style.display = "none";
}) ;

document.getElementById("all").addEventListener('click' , ()=>{
    sweetdish.style.display = "block";
    drink.style.display = "block" ;
    saladdish.style.display = "block" ;
    mdish.style.display = "block" ;
    seconddish.style.display = "block";
}) ;




let closebutton = document.getElementById("mediaQuery") ;
let navdispaly = document.getElementById("navbar") ;
let navlinkdisplay = document.querySelectorAll(".navstyle") ;

closebutton.addEventListener('click' , ()=>{

    if(closebutton.innerHTML === '<i class="fas fa-bars"></i>'){
        closebutton.innerHTML = '<i class="fas fa-times"></i>' ;
        navdispaly.style.display = "block" ;
    } 
    else{
       closebutton.innerHTML = '<i class="fas fa-bars"></i>' ;
       navdispaly.style.display = "none" ;
    }
})

   
 navlinkdisplay.forEach(k =>{
         k.addEventListener('click' , ()=>{
               navdispaly.style.display = "none" ;
               closebutton.innerHTML = '<i class="fas fa-bars"></i>' ;
            })
      })

       
