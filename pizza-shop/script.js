document.body.style.width = "100%"
var Count1 = 0

var Count2 = 0

var Count3 = 0

var Count4 = 0

var Count5 = 0

var Count6 = 0

var Count7 = 0

var Count8 = 0

var negativebtn = document.querySelector(".circle2")
var positivebtn = document.querySelector(".circle3")
var number = document.querySelector(".jsnumber")

var negativebtn2 = document.querySelector(".circle4")
var positivebtn2 = document.querySelector(".circle5")
var number2 = document.querySelector(".jsnumber2")

var negativebtn3 = document.querySelector(".circle6")
var positivebtn3 = document.querySelector(".circle7")
var number3 = document.querySelector(".jsnumber3")

var negativebtn4 = document.querySelector(".circle8")
var positivebtn4 = document.querySelector(".circle9")
var number4 = document.querySelector(".jsnumber4")

var negativebtn5 = document.querySelector(".circle10")
var positivebtn5 = document.querySelector(".circle11")
var number5 = document.querySelector(".jsnumber5")

var negativebtn6 = document.querySelector(".circle12")
var positivebtn6 = document.querySelector(".circle13")
var number6 = document.querySelector(".jsnumber6")

var negativebtn7 = document.querySelector(".circle14")
var positivebtn7 = document.querySelector(".circle15")
var number7 = document.querySelector(".jsnumber7")

var negativebtn8 = document.querySelector(".circle16")
var positivebtn8 = document.querySelector(".circle17")
var number8 = document.querySelector(".jsnumber8")

var info = document.querySelector(".information-picture")

var left = document.querySelector(".btn-left")
var Count9 = 0

var right = document.querySelector(".btn-right")

var bgchange = document.querySelector(".dark-mode")

var basket = document.querySelector(".num-inp")

var button1 = document.querySelector(".button-order1")

var button2 = document.querySelector(".button-order2")

var button3 = document.querySelector(".button-order3")

var button4 = document.querySelector(".button-order4")

var button5 = document.querySelector(".button-order5")

var button6 = document.querySelector(".button-order6")

var button7 = document.querySelector(".button-order7")

var button8 = document.querySelector(".button-order8")

var count = 0

var likebtn = document.querySelector(".like")

var likebtn2 = document.querySelector(".like2")

var likebtn3 = document.querySelector(".like3")

var likebtn4 = document.querySelector(".like4")

var likebtn5 = document.querySelector(".like5")

var likebtn6 = document.querySelector(".like6")

var likebtn7 = document.querySelector(".like7")

var likebtn8 = document.querySelector(".like8")

var chimg = document.querySelector(".img")

var btnPizza = document.querySelector(".button-pizza")

var btnFood = document.querySelector(".button-food")

negativebtn.addEventListener("click", ()=> {
    if (Count1 > 0) {
    Count1--;
    number.innerText = Count1;
    }
})
positivebtn.addEventListener("click", ()=> {
    Count1++;
    number.innerText = Count1;
})

negativebtn2.addEventListener("click", ()=> {
    if (Count2 > 0) {
    Count2--;
    number2.innerText = Count2;
    }
})
positivebtn2.addEventListener("click", ()=> {
    Count2++;
    number2.innerText = Count2;
})

negativebtn3.addEventListener("click", ()=> {
    if (Count3 > 0) {
    Count3--;
    number3.innerText = Count3;
    }
})
positivebtn3.addEventListener("click", ()=> {
    Count3++;
    number3.innerText = Count3;
})

negativebtn4.addEventListener("click", ()=> {
    if (Count4 > 0) {
    Count4--;
    number4.innerText = Count4;
    }
})
positivebtn4.addEventListener("click", ()=> {
    Count4++;
    number4.innerText = Count4;
})

negativebtn5.addEventListener("click", ()=> {
    if (Count5 > 0) {
    Count5--;
    number5.innerText = Count5;
    }
})
positivebtn5.addEventListener("click", ()=> {
    Count5++;
    number5.innerText = Count5;
})

negativebtn6.addEventListener("click", ()=> {
    if (Count6 > 0) {
    Count6--;
    number6.innerText = Count6;
    }
})
positivebtn6.addEventListener("click", ()=> {
    Count6++;
    number6.innerText = Count6;
})

negativebtn7.addEventListener("click", ()=> {
    if (Count7 > 0) {
    Count7--;
    number7.innerText = Count7;
    }
})
positivebtn7.addEventListener("click", ()=> {
    Count7++;
    number7.innerText = Count7;
})

negativebtn8.addEventListener("click", ()=> {
    if (Count8 > 0) {
    Count8--;
    number8.innerText = Count8;
    }
})
positivebtn8.addEventListener("click", ()=> {
    Count8++;
    number8.innerText = Count8;
})

left.addEventListener("click", ()=> {
    Count9--
   
    if (Count9 == -1) {
        info.classList.remove("information-picture")
        info.classList.remove("activ2")
        info.classList.add("activ1")
    }
    else if (Count9 == -2) {
        info.classList.remove("activ1")
        info.classList.remove("information-picture")
        info.classList.add("activ2")
    }
   else if (Count9 == 1) {
        info.classList.remove("information-picture")
        info.classList.remove("activ2")
        info.classList.add("activ1")
    }
    else {
        Count9 = 0
        info.classList.remove("activ1")
        info.classList.remove("activ2")
        info.classList.add("information-picture")
    }
})

right.addEventListener("click", ()=> {
    Count9++
    if (Count9 == 1) {
        info.classList.remove("information-picture")
        info.classList.remove("activ2")
        info.classList.add("activ1")
    }
    else if (Count9 == 2) {
        info.classList.remove("activ1")
        info.classList.remove("information-picture")
        info.classList.add("activ2")
    }
   else if (Count9 == -1) {
        info.classList.remove("information-picture")
        info.classList.remove("activ2")
        info.classList.add("activ1")
    }
    else {
        Count9 = 0
        info.classList.remove("activ1")
        info.classList.remove("activ2")
        info.classList.add("information-picture")
    }
})
bgchange.addEventListener("click", ()=> {
    document.body.classList.toggle("bg-change")
    bgchange.classList.toggle("border")
    chimg.classList.toggle("img-activ")
})

button1.addEventListener("click", ()=> {    
    count++
    basket.innerText = count
})
button2.addEventListener("click", ()=> {    
    count++
    basket.innerText = count
})
button3.addEventListener("click", ()=> {    
    count++
    basket.innerText = count
})
button4.addEventListener("click", ()=> {    
    count++
    basket.innerText = count
})
button5.addEventListener("click", ()=> {    
    count++
    basket.innerText = count
})
button6.addEventListener("click", ()=> {    
    count++
    basket.innerText = count
})
button7.addEventListener("click", ()=> {    
    count++
    basket.innerText = count
})
button8.addEventListener("click", ()=> {    
    count++
    basket.innerText = count
})
likebtn.addEventListener("click", ()=> {
    likebtn.classList.toggle("like-change")
})
likebtn2.addEventListener("click", ()=> {
    likebtn2.classList.toggle("like-change")
})
likebtn3.addEventListener("click", ()=> {
    likebtn3.classList.toggle("like-change")
})
likebtn4.addEventListener("click", ()=> {
    likebtn4.classList.toggle("like-change")
})
likebtn5.addEventListener("click", ()=> {
    likebtn5.classList.toggle("like-change")
})
likebtn6.addEventListener("click", ()=> {
    likebtn6.classList.toggle("like-change")
})
likebtn7.addEventListener("click", ()=> {
    likebtn7.classList.toggle("like-change")
})
likebtn8.addEventListener("click", ()=> {
    likebtn8.classList.toggle("like-change")
})
var bigpic = document.querySelector(".big-picture")
function changepc() {
   bigpic.classList.add("changepc")
}
