const b1 = document.getElementById('b1')
const b2 = document.getElementById('b2')
const natija = document.getElementById('tanlang')

b1.onclick = function () {
    natija.textContent = '✅ siz ovoz berdingiz! '
    b1.classList.add('tanlandi')
    b2.classList.remove('tanlandi')
}
b2.onclick = function () {
    natija.textContent = '✅ siz betaraf qoldingiz. '
    b2.classList.add('tanlandi')
    b1.classList.remove('tanlandi')
}
















