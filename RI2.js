function Clientes(nome, telefonecelular, email, endereco){
    this.nome = nome
    this.telefonecelular = telefonecelular
    this.email = email
    this.endereco = endereco
    

    //GET


    this.getnome =() =>{
        return this.nome
    } 

    this.getemail = () =>{
        return this.email
    }

    this.gettelefone = () =>{
        return this.telefonecelular
    }

    this.getendereco = () =>{
        return this.endereco
    }

    
//SET

    setnome = (novoNome) =>{
        return this.nome = novoNome
    }

    settelefonecelular =  (novoCelular) => {
        return this.telefonecelular = novoCelular
    } 

    setemail = (novoemail) => {
        return this.email = novoemail
    }

    setendereco = (novoendereco) => {
        return this.endereco = novoendereco
    }
    }

    //uppercase

    get 



function telefonecelular(numero, ddd){
   this.numero = numero
   this.ddd = ddd 

   //GET

   this.getnumero = () =>{
    return this.numero
   }

   this.getddd = () =>{
    return this.ddd
   }

   //SET

    setnumero = (novonumero) => {
    return this.numero = novonumero
   }

   setddd = (novoddd) => {
    return this.ddd = novoddd
   }
}




function endereco(rua, numero, cidade, estado){
    this.rua = rua
    this.numero = numero
    this.cidade = cidade
    this.estado = estado


    //GET

    this.getrua = () =>{
        return this.rua
    }

    this.getnumero = () =>{
        return this.numero
    }

    this.getcidade = () =>{
        return this.cidade
    }

    this.getestado = () => {
        return this.estado
    }


    //SET

    setrua = (novaRua) => {
        return this.rua = novaRua
    }

    setnumerorua = (NovoNumeroo) => {
        return this.numero = NovoNumeroo
    }

    setcidade = (NovaCidade) => {
        return this.cidade = NovaCidade
    }

    setestado = (Novoestado) => {
        return this.estado = Novoestado
    }
}

