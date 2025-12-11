const container = document.getElementById('container');
const img = document.getElementById('draggable');
img.ondragstart = () => false; // отключаем стандартный drag

let offsetX = 0;
let offsetY = 0;
let isDragging = false;

const minVisible = 20; // минимальная видимая часть картинки

img.addEventListener("pointerdown", (e) => {
    isDragging = true;

    // фиксируем точку схвата относительно картинки
    offsetX = e.clientX - img.offsetLeft;
    offsetY = e.clientY - img.offsetTop;

    img.setPointerCapture(e.pointerId); // захватываем указатель
    img.style.cursor = "grabbing";
});

img.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;

    const maxX = container.clientWidth - minVisible;
    const maxY = container.clientHeight - minVisible;

    const minX = -img.clientWidth + minVisible;
    const minY = -img.clientHeight + minVisible;

    // ограничиваем область перемещения
    if (x < minX) x = minX;
    if (y < minY) y = minY;
    if (x > maxX) x = maxX;
    if (y > maxY) y = maxY;

    img.style.left = `${x}px`;
    img.style.top = `${y}px`;
});

img.addEventListener("pointerup", (e) => {
    isDragging = false;
    img.releasePointerCapture(e.pointerId); // освобождаем указатель
    img.style.cursor = "grab";
});

img.addEventListener("pointercancel", () => {
    isDragging = false;
});
