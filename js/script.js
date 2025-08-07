// const { createElement } = require("react");

const modal = document.querySelector('.modal');
const modalBox = document.querySelector(".modal__box");
const modalCloseBtn = document.querySelector('.modal__box-close');
const modalOpenBtn = document.querySelector('.modal__open-btn')
const modalCancelBtn = document.querySelector('.modal__cance-btn');
const modalConfirmBtn = document.querySelector('.modal__confirm-btn');
const container = document.querySelector(".container")
// Open Modal Window
modalOpenBtn.addEventListener('click', () => {
    modal.classList.add('open');
    
});

// Close Modal Window

modalCloseBtn.addEventListener('click', () => {
    modal.classList.remove('open');
})

// Cancel Modal Window
modalCancelBtn.addEventListener("click", () => {
    if(modalCancelBtn.value === "1"){
        modal.classList.remove('open');
        console.log(modalCancelBtn.value);
    }
});

// Confirm Modal Window
modalConfirmBtn.addEventListener("click", () => {
    var confirmBox = document.createElement('div');
    container.appendChild(confirmBox);
    confirmBox.innerText = 'You are confirm Modal Window and close window';
    confirmBox.classList.add('confirm__box');
    modal.classList.remove('open');

    setTimeout(() => {
        confirmBox.innerText = '';
    }, 4000);
});


document.addEventListener('keydown', (e) =>{
    if(e.key === 'esc' || e.key === 'Escape'){
        modal.classList.remove('open');
    }
});

document.addEventListener('click', function (e) {
    if (
        modal.classList.contains('open') && // модалка открыта
        modal.contains(e.target) &&         // клик внутри модалки
        !modalBox.contains(e.target)        // но не в теле окна
    ) {
        modal.classList.remove('open'); // закрываем
    }
});
