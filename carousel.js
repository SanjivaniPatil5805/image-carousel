var count = 0;
var imageArray = ["https://images.stockcake.com/public/c/7/2/c72301cf-c015-413f-8e31-30c5cb3d9e64_large/birds-flying-high-stockcake.jpg", "https://images.pexels.com/photos/1268874/pexels-photo-1268874.jpeg?cs=srgb&dl=pexels-asadphoto-1268874.jpg&fm=jpg", "https://images.stockcake.com/public/7/f/9/7f989b74-71cc-4c0e-974e-17b833b4e450_large/serene-morning-calm-stockcake.jpg", "https://images.unsplash.com/photo-1685040978160-d73ff65bd0ed?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"];
document.getElementById("imageId").src = imageArray[count];
document.getElementById("circleBtn1").className = "redCircle";
document.getElementById("circleBtn2").className = "blackCircle";
document.getElementById("circleBtn3").className = "blackCircle";
document.getElementById("circleBtn4").className = "blackCircle";

function preIcon(){
    count = count - 1;
    if(count < 0){
        count = imageArray.length - 1;
        document.getElementById("imageId").src = imageArray[count];
    }
    else{ 
        document.getElementById("imageId").src = imageArray[count];
    }
    if(count == 0){
        document.getElementById("circleBtn1").className = "redCircle";
        document.getElementById("circleBtn2").className = "blackCircle";
        document.getElementById("circleBtn3").className = "blackCircle";
        document.getElementById("circleBtn4").className = "blackCircle";
    }
    else if(count == 1){
        document.getElementById("circleBtn1").className = "blackCircle";
        document.getElementById("circleBtn2").className = "redCircle";
        document.getElementById("circleBtn3").className = "blackCircle";
        document.getElementById("circleBtn4").className = "blackCircle";
    }
    else if(count == 2){
        document.getElementById("circleBtn1").className = "blackCircle";
        document.getElementById("circleBtn2").className = "blackCircle";
        document.getElementById("circleBtn3").className = "redCircle";
        document.getElementById("circleBtn4").className = "blackCircle";
    }
    else if(count == 3){
        document.getElementById("circleBtn1").className = "blackCircle";
        document.getElementById("circleBtn2").className = "blackCircle";
        document.getElementById("circleBtn3").className = "blackCircle";
        document.getElementById("circleBtn4").className = "redCircle";
    }
}
function nextIcon(){
    count = count + 1;
    if(count > imageArray.length - 1){
        count = 0;
        document.getElementById("imageId").src = imageArray[count];
    }
    else{
        document.getElementById("imageId").src = imageArray[count];
    }
    if(count == 0){
        document.getElementById("circleBtn1").className = "redCircle";
        document.getElementById("circleBtn2").className = "blackCircle";
        document.getElementById("circleBtn3").className = "blackCircle";
        document.getElementById("circleBtn4").className = "blackCircle";
    }
    else if(count == 1){
        document.getElementById("circleBtn1").className = "blackCircle";
        document.getElementById("circleBtn2").className = "redCircle";
        document.getElementById("circleBtn3").className = "blackCircle";
        document.getElementById("circleBtn4").className = "blackCircle";
    }
    else if(count == 2){
        document.getElementById("circleBtn1").className = "blackCircle";
        document.getElementById("circleBtn2").className = "blackCircle";
        document.getElementById("circleBtn3").className = "redCircle";
        document.getElementById("circleBtn4").className = "blackCircle";
    }
    else if(count == 3){
        document.getElementById("circleBtn1").className = "blackCircle";
        document.getElementById("circleBtn2").className = "blackCircle";
        document.getElementById("circleBtn3").className = "blackCircle";
        document.getElementById("circleBtn4").className = "redCircle";
    }
}
 
function circle1(){
    document.getElementById("imageId").src = imageArray[0];
    document.getElementById("circleBtn1").className = "redCircle";
    document.getElementById("circleBtn2").className = "blackCircle";
    document.getElementById("circleBtn3").className = "blackCircle";
    document.getElementById("circleBtn4").className = "blackCircle";    
}
function circle2(){
    document.getElementById("imageId").src = imageArray[1];
    document.getElementById("circleBtn1").className = "blackCircle";
    document.getElementById("circleBtn2").className = "redCircle";
    document.getElementById("circleBtn3").className = "blackCircle";
    document.getElementById("circleBtn4").className = "blackCircle"; 
}
function circle3(){
    document.getElementById("imageId").src = imageArray[2];
    document.getElementById("circleBtn1").className = "blackCircle";
    document.getElementById("circleBtn2").className = "blackCircle";
    document.getElementById("circleBtn3").className = "redCircle";
    document.getElementById("circleBtn4").className = "blackCircle"; 
}
function circle4(){
    document.getElementById("imageId").src = imageArray[3];
    document.getElementById("circleBtn1").className = "blackCircle";
    document.getElementById("circleBtn2").className = "blackCircle";
    document.getElementById("circleBtn3").className = "blackCircle";
    document.getElementById("circleBtn4").className = "redCircle"; 
}

function autoSlide(){
    nextIcon();
    setTimeout(autoSlide, 5000);
}
window.onload = function(){
    autoSlide();
}

let timer;
function autoSlide(){
    timer = setTimeout(()=>{
        nextIcon();
        autoSlide();
    }, 5000);
}
function stopSlide(){
    clearTimeout(timer);
}