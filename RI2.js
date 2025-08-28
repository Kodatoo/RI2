function Cliente(nome, telefonecelular, email, endereco) {
    this.nome = nome
    this.telefonecelular = telefonecelular
    this.email = email
    this.endereco = endereco

    // GET
    this.getnome = () => this.nome
    this.getemail = () => this.email
    this.gettelefonecelular = () => this.telefonecelular
    this.getendereco = () => this.endereco

    // SET
    this.setnome = (novoNome) => this.nome = novoNome
    this.settelefonecelular = (novoCelular) => this.telefonecelular = novoCelular
    this.setemail = (novoemail) => this.email = novoemail
    this.setendereco = (novoendereco) => this.endereco = novoendereco

    // uppercase
    this.getnomeupper = () => this.nome.toUpperCase()
    this.gettelefoneupper = () => this.telefonecelular.toUpperCase()
    this.getemailupper = () => this.email.toUpperCase()
    this.getenderecoupper = () => this.endereco.toUpperCase()

    // lowercase
    this.getnomelower = () => this.nome.toLowerCase()
    this.gettelefonelower = () => this.telefonecelular.toLowerCase()
    this.getemaillower = () => this.email.toLowerCase()
    this.getenderecolower = () => this.endereco.toLowerCase()

    // descrição completa cliente
    this.getDescricao = () => {
        return `-----------------
Informações do Cliente: ${this.nome}
-----------------
Telefone:
${this.telefonecelular}
-----------------
Endereço:
${this.endereco}
-----------------
Email: ${this.email}
-----------------`
    }
}


function Telefonecelular(ddd, numero) {
   this.ddd = ddd
   this.numero = numero

   this.getnumero = () => this.numero
   this.getddd = () => this.ddd

   this.setnumero = (novonumero) => this.numero = novonumero
   this.setddd = (novoddd) => this.ddd = novoddd

   this.toString = () => `DDD: ${this.ddd}\nNúmero: ${this.numero}`
}


function Endereco(rua, numero, cidade, estado) {
    this.rua = rua
    this.numero = numero
    this.cidade = cidade
    this.estado = estado


    //GET
    this.getrua = () => this.rua
    this.getnumero = () => this.numero
    this.getcidade = () => this.cidade
    this.getestado = () => this.estado


    //SET
    this.setrua = (novaRua) => this.rua = novaRua
    this.setnumero = (NovoNumero) => this.numero = NovoNumero
    this.setcidade = (NovaCidade) => this.cidade = NovaCidade
    this.setestado = (Novoestado) => this.estado = Novoestado

    this.toString = () => `Rua: ${this.rua}\nNúmero: ${this.numero}\nCidade: ${this.cidade}\nEstado: ${this.estado}`
}




// CRIAÇÃO DOS CLIENTES
const telJose = new Telefonecelular("12", "999999999")
const endJose = new Endereco("Avenida Paulista", "987", "São Paulo", "SP")
const clienteJose = new Cliente("José", telJose.toString(), "jose@email.com", endJose.toString())

const telAna = new Telefonecelular("12", "11111111")
const endAna = new Endereco("Avenida NN", "222", "São José dos Campos", "SP")
const clienteAna = new Cliente("Ana", telAna.toString(), "ana@email.com", endAna.toString())

// DESCRIÇÕES
console.log("Original \n----------------")
console.log(clienteJose.getDescricao())

console.log("\nEm caixa baixa \n----------------")
console.log(clienteJose.getnomelower())
console.log(clienteJose.getemaillower())

console.log("\nEm caixa alta \n----------------")
console.log(clienteJose.getnomeupper())
console.log(clienteJose.getemailupper())

// MUDANDO VALORES
clienteJose.setnome("José Carlos")
clienteJose.setemail("josecarlos@gmail.com")
telJose.setddd("11")
telJose.setnumero("888888888")
endJose.setrua("Rua Nova")
endJose.setnumero("123")
endJose.setcidade("São José dos Campos")
endJose.setestado("SP")

// AATUALIZANDO
clienteJose.settelefonecelular(telJose.toString())
clienteJose.setendereco(endJose.toString())

console.log("\nDepois das alterações \n----------------")
console.log(clienteJose.getDescricao())

// Lista de clientes
let clientes = [clienteJose, clienteAna]

console.log("\nLista Original \n----------------")
clientes.forEach(c => console.log(c.getnome()))

// Ordenando pesquisei a funcao localecompare professor kk
clientes.sort((a, b) => a.getnome().localeCompare(b.getnome()))

console.log("\nLista Ordenada \n----------------")
clientes.forEach(c => console.log(c.getnome()))
