const generateBtn = document.getElementById("generate");
const qrcodeContainer = document.getElementById("qrcode");

generateBtn.addEventListener("click", () => {
    const text = document.getElementById("text").value;

    // Limpiar QR anterior
    qrcodeContainer.innerHTML = "";

    if (text.trim() !== "") {
        new QRCode(qrcodeContainer, {
            text: text,
            width: 200,
            height: 200
        });
    } else {
        alert("Escribe algo para generar el QR");
    }
});