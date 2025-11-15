const minusBtn = document.querySelector('.minus-btn')
const pluseBtn = document.querySelector('.pluse-btn')
const count = document.querySelector('.count')
const changeBy = document.querySelector('.changeby')
const resetBtn = document.querySelector('.reset-btn')


minusBtn.addEventListener('click', ()=>{
    const countValue = parseInt(count.innerText)
    const changeByValue = parseInt(changeBy.value)
    count.innerText = countValue - changeByValue
})


pluseBtn.addEventListener('click', ()=>{
    const countValue = parseInt(count.innerText)
    const changeByValue = parseInt(changeBy.value)
    count.innerText = countValue + changeByValue
})


resetBtn.addEventListener('click',() =>{
    count.innerText = 0
})
















