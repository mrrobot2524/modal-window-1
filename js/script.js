// const { createElement } = require("react");

const modal = document.querySelector('.modal');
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
