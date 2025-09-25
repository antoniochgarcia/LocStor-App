//Aplicando o localStore
var userList = [];

//Função que é executda logo que a páfina carega para verificar se há dados no localStorafe
function carregar(){
    if(localStorage.getItem("usersData")){// Se existir o item userData no localStorage

        userList = JSON.parse(localStorage.getItem("usersData"));

        console.log("Dados Salvos");
        userList.map(user => (
            console.log(`${user.name} ${user.age}`)
        ));

    }else{
        console.log("Não há dados salvos no localStorafe");
    }
}


//Função que serve para verificar se os dados informados no formulário são corretos.
function verifyContent(nome, idade){
    if((nome.length == 0 ) && (idade.length == 0)){
        return false;
    }else if((nome.length == 0) && (idade.length != 0)){
        return false;
    }else if((nome.length != 0) && (idade.length == 0)){
        return false;
    }else{
        return true;
    }
}


//Função que salva os dados dos usuários
function salvar(){
    let nome = document.querySelector("#name").value;
    let idade = document.querySelector("#age").value;

    if(verifyContent(nome, idade)){
        console.log(`Condição ${verifyContent(nome, idade)}`);
        console.log(`Inseriu: ${nome} ${idade}`);

        var data = {name: nome, age: idade};

        userList.push(data);

        localStorage.setItem("usersData", JSON.stringify(userList));//Atribição de dados do array para o localStor

        document.querySelector("#name").value = "";
        document.querySelector("#age").value = "";
    }else{
        alert("Falta preencher um dos campos.");
        console.log(`Validação ${verifyContent(nome, idade)}`);
    }    
}

//Função que mostra os dados salvos localmente ao usuário
function showData(){
    var dataCont = document.querySelector("#dataContainer");
    var msg = document.querySelector(".tableData");
    dataCont.style.display = "block";
    msg.innerHTML = "<caption><h2>Dados Salvos</h2></caption>";
    // dataCont.innerHTML += "<h2>Dados Salvos:</h2>";

    if(userList.length == 0){
        console.log("LocalStorage vazio, insira novos dados no formulário");

        msg.innerHTML += "<p id='erromsg'>Não há nada salvo no localStorage! <br> Insira novos dados no formulário.</p>";
    }else{
        msg.innerHTML += `<thead>
                            <tr>
                                <th>Nome</th>
                                <th>Idade</th>
                                <th colspan="2" >Ação</th>
                            </tr>
                        </thead>`;

        userList.map(  user => {
                //Mensagem no Frotend
                msg.innerHTML += 
                `<tbody class="tableData">
                    <tr class="data">
                        <td>${user.name}</td>
                        <td>${user.age}</td>
                        <td>
                            <div  class="actionButton">
                                <button class="btnAction">Editar</button>
                                <button class="btnAction" id="delBtn">Deletar</button>
                            </div>
                        </td>
                    </tr>                        
                </tbody>`;
                //Mensagem no console
                console.log("Nome | Idade");
                console.log (`${user.name}  | ${user.age} anos de idade`);}   
        );
    } 
}