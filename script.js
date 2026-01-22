const clickBtn = document.querySelector(".click>button")
const closeBtn = document.querySelector(".cBtn")
const cancelBtn = document.querySelector(".cancel")
const overlayBtn = document.querySelector(".overlay")

clickBtn.addEventListener("click", () => {
    overlayBtn.classList.toggle("active")
})
closeBtn.addEventListener("click", () => {
    overlayBtn.classList.remove("active");
})
cancelBtn.addEventListener("click", () => {
    overlayBtn.classList.remove("active")
})

overlayBtn.addEventListener("click", (e) => {
    if (e.target === overlayBtn) {
        overlayBtn.classList.remove("active")
    }
})