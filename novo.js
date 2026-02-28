let nomes = [];
const MAX_NOMES = 5;

while(true) {
    let entrada = prompt("Digite seu nome");

    if (entrada === null || entrada.toLowerCase() === "sair"){
        break;
    }
    
    nomes.push(entrada);
    
    if (nomes.length >= MAX_NOMES){
        alert("Limite de nomes atingido.");
        break;
    }
}

console.log("Lista enumerada: ")
for(let i = 0; i < nomes.length; i++){
    console.log(`$(i+1): ${nomes[i]}`);
}

console.log("mensagem personalizada");
for (let nome of nomes) {
    console.log(`Bem-Vindo(a), ${nome}!`);
}

if (nomes.length === 0){
    console.log("Nenhum nome foi inserido.")
}