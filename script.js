const form = document.getElementById("contactForm");
const qrContainer = document.getElementById("qrcode");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    qrContainer.innerHTML = ""; // limpiar QR anterior

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const telefono = document.getElementById("telefono").value;
    const email = document.getElementById("email").value;
    const empresa = document.getElementById("empresa").value;

    // Formato vCard (esto hace que el celular lo reconozca como contacto)
    const vCard = `
BEGIN:VCARD
VERSION:3.0
N:${apellido};${nombre}
FN:${nombre} ${apellido}
ORG:${empresa}
TEL:${telefono}
EMAIL:${email}
END:VCARD
`;

    // Generar QR
    new QRCode(qrContainer, {
        text: vCard,
        width: 200,
        height: 200
    });
});

function reiniciarPagina() {
    location.reload();
}