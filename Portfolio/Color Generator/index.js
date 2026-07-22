const picker = document.getElementById("picker");
const box = document.getElementById("box");
const hex = document.getElementById("hex");
const rgb = document.getElementById("rgb");
const hsl = document.getElementById("hsl");

function update(color) {
    box.style.background = color;
    picker.value = color;

    hex.innerHTML = "HEX: " + color;

    let r = parseInt(color.slice(1, 3), 16);
    let g = parseInt(color.slice(3, 5), 16);
    let b = parseInt(color.slice(5, 7), 16);

    rgb.innerHTML = `RGB: rgb(${r}, ${g}, ${b})`;

    let hslValue = rgbToHsl(r, g, b);

    hsl.innerHTML = `HSL: hsl(${hslValue.h}, ${hslValue.s}%, ${hslValue.l}%)`;
}

picker.addEventListener("input", () => {
    update(picker.value);
});

function randomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    update(color);
}

function rgbToHsl(r, g, b) {
    r /= 255;
    g /= 255;
    b /= 255;

    let max = Math.max(r, g, b);
    let min = Math.min(r, g, b);

    let h, s, l = (max + min) / 2;

    if (max == min) {
        h = s = 0;
    } else {
        let d = max - min;

        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

        switch (max) {
            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;
            case g:
                h = (b - r) / d + 2;
                break;
            case b:
                h = (r - g) / d + 4;
                break;
        }

        h /= 6;
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

function copy(text) {
    navigator.clipboard.writeText(text);
    alert("Copied: " + text);
}

hex.onclick = () => copy(hex.textContent.replace("HEX: ", ""));
rgb.onclick = () => copy(rgb.textContent.replace("RGB: ", ""));
hsl.onclick = () => copy(hsl.textContent.replace("HSL: ", ""));

randomColor();