//Sem localStorage

var listaUsers = [];

function salvar(){
    let nome = document.querySelector("#name").value;
    let idade = document.querySelector("#age").value;
    console.log("Inseriu:\n");
    console.log(`${nome} ${idade}`);

    listaUsers.push({name: nome, age:idade});

    document.querySelector("#name").value = "";
    document.querySelector("#age").value = "";
}

function showMensage(){
    var msg= document.querySelector("#mensagem");
    msg.style.visibility = "visible";
    msg.innerHTML = "";

    if(listaUsers.length == 0){
        console.log("Vetor vazio, insira algum valor");
        msg.innerHTML += "<p id='erromsg'>Não há nada salvo no vetor! <br> insira valores nele para continuar</p>";
    }else{
        msg.innerHTML += "<h2>Dados Salvos:</h2>";
        msg.innerHTML += `<h4>Nome   |   Idade</h4>`;

        for(let user of listaUsers){
            //Mensagem no Frotend
            msg.innerHTML += `<p>${user.name}  |  ${user.age} anos de idade<br></p>`;

            //Mensagem no console
            console.log("Nome | Idade");
            console.log (`${user.name}  | ${user.age} anos de idade`);
        }   
    } 
}