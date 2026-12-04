window.addEventListener("load", function () {
    var loader = document.querySelector(".loader");
    if (loader) {
        loader.classList.add("hidden");
        window.setTimeout(function () { loader.remove(); }, 500);
    }
});
