const container = document.getElementById('container');
const img = document.getElementById('draggable');
img.ondragstart = () => false; // отключаем стандартный drag

let offsetX, offsetY;
let isDragging = false;

const minVisible = 20; // минимальная видимая часть картинки

img.addEventListener('mousedown', (e) => {
    isDragging = true;
    offsetX = e.clientX - img.offsetLeft;
    offsetY = e.clientY - img.offsetTop;
    img.style.cursor = 'grabbing';
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;

    const maxX = container.clientWidth - minVisible; // максимально смещение вправо
    const maxY = container.clientHeight - minVisible; // максимально смещение вниз

    const minX = -img.clientWidth + minVisible; // минимально смещение влево
    const minY = -img.clientHeight + minVisible; // минимально смещение вверх

    // Ограничиваем движение
    if (x < minX) x = minX;
    if (y < minY) y = minY;
    if (x > maxX) x = maxX;
    if (y > maxY) y = maxY;

    img.style.left = x + 'px';
    img.style.top = y + 'px';
});

document.addEventListener('mouseup', () => {
    isDragging = false;
    img.style.cursor = 'grab';
});

