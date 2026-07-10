const items = document.querySelectorAll(".faq_item")

items.forEach((item, i, a) => {
    item.addEventListener("click", () => {
        const isActive = item.classList.contains("active")
        a.forEach(item => {
            item.classList.remove("active")
        })
        if(!isActive) {
            item.classList.add("active")
        }
    })
})