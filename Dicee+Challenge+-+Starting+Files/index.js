var number1=Math.floor(Math.random()*6)+1;

var randomdiceimage1="dice"+number1+".png";

var randomimagesource1="images/"+randomdiceimage1;

var image1=document.querySelectorAll("img")[0];

image1.setAttribute("src", randomimagesource1);

var number2=Math.floor(Math.random()*6)+1;

var randomdiceimage2="dice"+number2+".png";

var randomimagesource2="images/"+randomdiceimage2;

var image2=document.querySelectorAll("img")[1];

image2.setAttribute("src", randomimagesource2);

if(number1>number2){
    document.querySelector("h1").innerHTML="🏁 player 1 wins";
    
}else if(number2>number1){
    document.querySelector("h1").innerHTML="player 2 wins 🏁";

}else{
    document.querySelector("h1").innerHTML="It's a draw!";

}