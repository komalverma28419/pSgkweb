const mobileMenu = document.querySelector("#mobileMenu")
const menuBtn =  document.querySelector("#menuBtn")

menuBtn.addEventListener("click",()=>{
    mobileMenu.classList.toggle("hidden")
})

const items = document.querySelectorAll(".faq-item")
items.forEach((item)=>{
    const btn = item.querySelector(".faq-btn")
    btn.addEventListener("click",()=>{
        const isActive = item.classList.contains("active-faq")

        items.forEach((el)=>el.classList.remove("active-faq"))

        if(!isActive){
            item.classList.add("active-faq")
        }
    })
})

