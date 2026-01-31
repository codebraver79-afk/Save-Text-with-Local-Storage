const text = document.querySelector('#text');
const save = localStorage.getItem('save');
const btn = document.getElementById('btn');
const text2 = document.getElementById('h2text');

text2.innerHTML = save;

btn.addEventListener('click', function(){
    
    localStorage.setItem('save', text.value);
    text2.innerHTML = text.value;

    text.value = '';
})
