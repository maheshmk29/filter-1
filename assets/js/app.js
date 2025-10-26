
const cl = console.log;


const bgcolour = document.getElementById('bgcolour');
const allDivs = document.querySelectorAll('.all');

const onBgChange = (eve) => {
    let clr=eve.target.value;
    cl(clr);

allDivs.forEach(box => box.classList.add('d-none'));

let selectedBoxes = [...document.querySelectorAll(`.${clr}`)];

selectedBoxes.forEach(div => div.classList.remove('d-none'));
}


bgcolour.addEventListener('change', onBgChange);