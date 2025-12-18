let moodBtn = document.getElementById('moodButton');
let bodyElement = document.getElementsByTagName('body')[0];

if (moodBtn) {
    moodBtn.innerHTML = "Switch to Light Mode";

    moodBtn.onclick = function() {
        if (bodyElement.className === "light-mode") {
            bodyElement.className = "";
            moodBtn.innerHTML = "Switch to Light Mode";
        } else {
            bodyElement.className = "light-mode";
            moodBtn.innerHTML = "Switch to Dark Mode";
        }
    };
}

let images = document.getElementsByTagName('img');
for (let i = 0; i < images.length; i++) {
    console.log(images[i].alt);
    if (images[i].alt === "Wtc Inside") {
        images[i].onclick = function() {
            alert("Fun Fact: The Oculus structure was designed by Santiago Calatrava.");
        };
    } else if (images[i].alt === "Wtc Oculus Outside") {
        images[i].onclick = function() {
            alert("Fun Fact: It's like a pigeon that symbolizes peace.");
        };
    } else if (images[i].alt === "Coney Mta") {
        images[i].onclick = function() {
            alert("Fun Fact: Coney Island is the end of the line for the D, F, N, and Q trains.");
        };
    } else if (images[i].alt === "Coney Beach") {
        images[i].onclick = function() {
            alert("Fun Fact: The tower looks like space needle!");
        };
    } else if (images[i].alt === "Coney Sign") {
        images[i].onclick = function() {
            alert("Fun Fact: Coney Island was once the largest amusement area in the United States.");
        };
    } else {
        images[i].onclick = function() {
            alert("Fun Fact: The NYC Subway runs 24 hours a day, 7 days a week.");
        };
    }
}
