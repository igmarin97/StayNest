const input = document.querySelector(".search-box input");
const button = document.querySelector(".search-box button");
const results = document.getElementById("results");

button.onclick = function(){

    if(input.value.trim()!=""){
        results.classList.add("active");
        results.scrollIntoView({
            behavior:"smooth"
        });
    }
}

const userPhoto = localStorage.getItem("userPhoto");

if (userPhoto) {
    document.getElementById("loginArea").innerHTML = 
        `<img src="${userPhoto}"
             style="width:40px;height:40px;border-radius:50%;cursor:pointer;border:2px solid #00d4ff;">`
    ;
}