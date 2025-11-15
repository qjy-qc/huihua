const canvas = document.querySelector('.canvas');

// 监听键盘按下事件
document.addEventListener('keydown', (e) => {
    // 清空画布：仅保留Escape键
    if (e.key === 'Escape') {
        clearCanvas();
        return;
    }

    // 按下C键：生成显示“乔静怡”的元素
    if (e.key.toLowerCase() === 'c') {
        createRandomElement('乔静怡');
        return;
    }

    // 其他按键：生成对应字符的元素
    createRandomElement(e.key);
});

/**
 * 生成随机样式的元素
 * @param {string} content - 元素内显示的内容
 */
function createRandomElement(content) {
    const element = document.createElement('div');
    element.classList.add('paint-element');

    // 1. 随机位置（画布内）
    const maxX = canvas.clientWidth - 100;
    const maxY = canvas.clientHeight - 100;
    element.style.left = `${Math.random() * maxX}px`;
    element.style.top = `${Math.random() * maxY}px`;

    // 2. 随机形状
    const shapes = ['', 'circle', 'rounded', 'triangle'];
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
    if (randomShape) element.classList.add(`shape-${randomShape}`);

    // 3. 统一颜色（字体与形状颜色一致）
    const color = `rgb(${Math.random()*255}, ${Math.random()*255}, ${Math.random()*255})`;
    if (randomShape === 'triangle') {
        // 三角形：通过border-color实现形状颜色，字体颜色与border颜色一致
        element.style.borderBottomColor = color;
        element.style.color = color;
    } else {
        // 其他形状：背景色与字体颜色一致（或字体用对比色，这里统一为同色）
        element.style.backgroundColor = color;
        element.style.color = "#fff"; // 若要同色，把"#fff"改成color即可
    }

    // 4. 随机大小（20-100px）
    const size = 20 + Math.random() * 80;
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;

    // 显示内容
    element.textContent = content;

    // 点击元素消失
    element.addEventListener('click', () => {
        element.classList.add('remove');
        setTimeout(() => element.remove(), 300);
    });

    canvas.appendChild(element);
}
/**
 * 清空画布
 */
function clearCanvas() {
    const elements = canvas.querySelectorAll('.paint-element');
    elements.forEach(item => {
        item.classList.add('remove');
        setTimeout(() => item.remove(), 300);
    });
}