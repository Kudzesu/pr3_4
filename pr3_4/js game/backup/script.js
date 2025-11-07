const $btnKick = document.getElementById('btn-kick');
const $btnSpecial = document.getElementById('btn-special');

// Функції, які будуть використовуватися в об'єктах
function renderHP() {
    this.renderHPLife();
    this.renderProgressbarHP();
    this.updateProgressbarColor();
}

function renderHPLife() {
    this.elHP.innerText = this.damageHP + ' / ' + this.defaultHP;
}

function renderProgressbarHP() {
    const hpPercent = this.damageHP / this.defaultHP * 100;
    this.elProgressbar.style.width = hpPercent + '%';
}

function updateProgressbarColor() {
    const hpPercent = this.damageHP / this.defaultHP * 100;
    const progressbar = this.elProgressbar;
    
    // Remove all color classes
    progressbar.classList.remove('low', 'critical');
    
    // Add appropriate color class based on HP percentage
    if (hpPercent <= 25) {
        progressbar.classList.add('critical');
    } else if (hpPercent <= 50) {
        progressbar.classList.add('low');
    }
}

function dealDamage(damage) {
    if (this.damageHP < damage) {
        this.damageHP = 0;
    } else {
        this.damageHP -= damage;
    }
    this.renderHP();
}

const character = {
    name: 'Pikachu',
    defaultHP: 100,
    damageHP: 100,
    elHP: document.getElementById('health-character'),
    elProgressbar: document.getElementById('progressbar-character'),
    
    // Методи об'єкта
    renderHP: renderHP,
    renderHPLife: renderHPLife,
    renderProgressbarHP: renderProgressbarHP,
    updateProgressbarColor: updateProgressbarColor,
    dealDamage: dealDamage
}

const enemy = {
    name: 'Charmander',
    defaultHP: 100,
    damageHP: 100,
    elHP: document.getElementById('health-enemy'),
    elProgressbar: document.getElementById('progressbar-enemy'),
    
    // Методи об'єкта
    renderHP: renderHP,
    renderHPLife: renderHPLife,
    renderProgressbarHP: renderProgressbarHP,
    updateProgressbarColor: updateProgressbarColor,
    dealDamage: dealDamage
}

$btnKick.addEventListener('click', function () {
    console.log('Thunder Jolt Attack');
    character.dealDamage(random(5, 15));
    enemy.dealDamage(random(15, 25));
    checkWinner();
});

$btnSpecial.addEventListener('click', function () {
    console.log('Thunderbolt Special Attack');
    character.dealDamage(random(2, 10));
    enemy.dealDamage(random(25, 35));
    checkWinner();
});

function init() {
    console.log('Start Game!');
    character.renderHP();
    enemy.renderHP();
}

function checkWinner() {
    if (character.damageHP === 0 && enemy.damageHP === 0) {
        alert('It\'s a draw!');
        disableButtons();
    } else if (character.damageHP === 0) {
        alert('Бедный ' + character.name + ' проиграл бой');
        disableButtons();
    } else if (enemy.damageHP === 0) {
        alert('Бедный ' + enemy.name + ' проиграл бой');
        disableButtons();
    }
}

function disableButtons() {
    $btnKick.disabled = true;
    $btnSpecial.disabled = true;
}

function random(min, max) {
    return Math.ceil(Math.random() * (max - min) + min);
}

init();