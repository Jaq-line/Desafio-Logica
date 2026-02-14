// SISTEMA DE CLASSIFICAÇÃO DE HERÓIS
const herois = [
    { nome: "Homem de Ferro", xp: 8500 },
    { nome: "Capitão América", xp: 7200 },
    { nome: "Thor", xp: 10500 },
    { nome: "Hulk", xp: 9800 },
    { nome: "Viúva Negra", xp: 3500 },
    { nome: "Gavião Arqueiro", xp: 2800 },
    { nome: "Doutor Estranho", xp: 6200 },
    { nome: "Pantera Negra", xp: 4900 },
    { nome: "Homem-Aranha", xp: 1800 },
    { nome: "Capitã Marvel", xp: 12000 }
];

function classificarHeroi(xp) {
    if (xp < 1000) return "Ferro";
    if (xp >= 1001 && xp <= 2000) return "Bronze";
    if (xp >= 2001 && xp <= 5000) return "Prata";
    if (xp >= 5001 && xp <= 7000) return "Ouro";
    if (xp >= 7001 && xp <= 8000) return "Platina";
    if (xp >= 8001 && xp <= 9000) return "Ascendente";
    if (xp >= 9001 && xp <= 10000) return "Imortal";
    if (xp >= 10001) return "Radiante";
    return "XP inválido";
}

console.log("=== CLASSIFICAÇÃO DOS HERÓIS ===\n");
for (let i = 0; i < herois.length; i++) {
    const heroi = herois[i];
    const nivel = classificarHeroi(heroi.xp);
    console.log(`${i + 1}. ${heroi.nome}: ${heroi.xp} XP - Nível: ${nivel}`);
}