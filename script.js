// Implementação de Smooth Scroll
let links = document.querySelectorAll('a[href^="#"]')

links.forEach(function (link) {
    link.addEventListener('click', function (e) {
        e.preventDefault()
        let alvo = document.querySelector(this.getAttribute('href'))
        if (alvo) {
            alvo.scrollIntoView({ behavior: "smooth" })
        }
    })
})

// Animação de Fade-in ao rolar a página
window.addEventListener('scroll', function () {
    let elementos = document.querySelectorAll('.aparecer-devagar')
    elementos.forEach(function (el) {
        let rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('ta-visivel')
        }
    })
})

console.log("Portfolio carregado com sucesso!")
