import express from "express"
import cors from "cors"
import mysql2 from "mysql2"
import "dotenv/config"

const app = express()

app.use(express.json())
app.use(cors())

const sql = mysql2.createPool({
    host: process.env.HOST_BANCO,
    user: process.env.USUARIO_BANCO,
    password: process.env.SENHA_BANCO,
    database: process.env.NOME_BANCO
})

app.get("/", (request, response) => {
    const comandoSelect = "SELECT * FROM musica_vitorbitencourt"
    sql.query(comandoSelect, (error, data) => { 
        if(error){
            console.log(error)
            return
        }

        response.json(data)
    })

 })

app.listen (3000, mensagem)

function mensagem(){
    console.log ("Servidor ativo!")
}

export default app

app.post("/cadastrar", (request, response) => {
    const { titulo, artista, genero, ano, duracao } = request.body;
  
   
    const comandoInsert = "INSERT INTO musica_vitorbitencourt (titulo, artista, genero, ano, duracao) VALUES (?, ?, ?, ?, ?)";
  
    
    sql.query(comandoInsert, [titulo, artista, genero, ano, duracao], (error) => {
      
      
      if (error) {
        console.log(error);
        return response.status(500).json({ mensagem: "Erro ao cadastrar a música." }); 
      }
      response.status(201).json({ mensagem: "Música cadastrada com sucesso!" });
    });
  });
  app.delete("/apagar/:id", (request, response) => {
    const { id } = request.params;
  
    const comandoDelete = "DELETE FROM musica_vitorbitencourt WHERE id = ?";
  
    sql.query(comandoDelete, [id], (error) => {
      if (error) {
        console.log(error);
        return response.status(500).json({ mensagem: "Erro ao apagar a música." });
      }
  
      response.json({ mensagem: "Música apagada com sucesso!" });
    });
  });

  app.get("/musica/:id", (request, response) => {
    const { id } = request.params

    const comandoSelect = "SELECT * FROM musica_vitorbitencourt WHERE id = ?"

    sql.query(comandoSelect, [id], (error, data) => {
        if (error) {
            console.log(error)
            return
        }

        response.json(data[0])
    })
})
app.put("/editar/:id", (request, response) => {
    const { id } = request.params;
    const { titulo, artista, genero, ano, duracao } = request.body;
  
    const comandoUpdate = "UPDATE musica_vitorbitencourt SET titulo = ?, artista = ?, genero = ?, ano = ?, duracao = ? WHERE id = ?";
  
    sql.query(comandoUpdate, [titulo, artista, genero, ano, duracao, id], (error) => {
      if (error) {
        console.log(error);
        return response.status(500).json({ mensagem: "Erro ao alterar a música." });
      }
  
      response.json({ mensagem: "Música alterada com sucesso!" });
    });
  });