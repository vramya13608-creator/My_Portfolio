function welcomeMessage() {
    alert("Welcome to My Portfolio!");
}

function toggleAbout() {
    var x = document.getElementById("about");
    var btn = document.getElementById("btn");

    if (x.style.display == "none") {
        x.style.display = "block";
        btn.innerHTML = "Hide";
    }
    else {
        x.style.display = "none";
        btn.innerHTML = "Show";
    }
}
