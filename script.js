document.addEventListener("scroll", () => {
    document.querySelector(".bg-text-animation").style.transform =
        `translateX(${window.scrollY / 2}px)`;
});