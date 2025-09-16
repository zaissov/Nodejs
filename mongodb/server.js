// Importa o framework Express para criar o servidor
const express = require("express");

// Importa o Mongoose para trabalhar com MongoDB
const mongoose = require("mongoose");

// Carrega variáveis de ambiente do arquivo .env
require("dotenv").config();

// Cria a aplicação Express
const app = express();

// Define a porta (usa a do .env ou a 3000 como padrão)
const PORT = process.env.PORT || 3000;

// Middleware para permitir trabalhar com JSON nas requisições
app.use(express.json());

/* -------------------------------
   Conexão com o banco de dados
   ------------------------------- */
mongoose.connect(process.env.MONGO_URI, {})
  .then(() => { 
    console.log("✅ Conectado ao banco TaskBD"); 
  })
  .catch((err) => console.error("❌ Erro ao conectar:", err));

/* -------------------------------
   Definição do Schema / Model
   ------------------------------- */
// Estrutura da coleção "tasks"
const taskSchema = new mongoose.Schema({
    taskname: { type: String, required: true, trim: true }, // em vez de title
    description: { type: String, trim: true },
    status: { type: String, default: "pendente" },
    done: { type: Boolean, default: false },
  }, { timestamps: true });

// Cria o model baseado no schema (vai gerar a coleção "tasks")
const Task = mongoose.model("Task", taskSchema);

/* -------------------------------
   Rotas da aplicação
   ------------------------------- */

// POST /tasks → cria uma nova tarefa
app.post("/tasks", async (req, res) => {
    try {
      const { done, taskname, description, status } = req.body;
  
      if (!taskname) {
        return res.status(400).json({ error: "O nome da tarefa é obrigatório" });
      }
  
      const newTask = await Task.create({ done, taskname, description, status });
      res.status(201).json(newTask);
    } catch (error) {
      console.error("❌ Erro ao salvar:", error);
      res.status(500).json({ error: "Erro ao salvar dados", details: error.message });
    }
  });

// GET /tasks → lista todas as tarefas salvas
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar dados" });
  }
});
//Update /tasks/:id → atualiza uma tarefa pelo ID
app.put("/tasks/:id",async(req,res)=>{
    try {
    const{id}=req.params;
    const{done,taskname,description,status}=req.body;
    const tasks=await Task.findByIdAndUpdate(id,{done,taskname,description,status},{new:true,runValidators:true});
    if(!tasks){
        return res.status(404).json({error:"Tarefa não encontrada"});
    }
    res.json(tasks);
  
        
    } catch (error) {
        console.error("❌ Erro ao atualizar:", error);
        res.status(500).json({ error: "Erro ao atualizar dados", details: error.message });
        
    }
})
//get /tasks/:id → busca uma tarefa pelo ID
app.get("/tasks/:id", async(req,res)=>{
  try {
    const{id}=req.params;
    const tasks=await Task.findById(id)
    if (!tasks) {
      return res.status(404).json({error:"Tarefa não encontrada"})
    }
    res.json(tasks);
    
  } catch (error) {
    console.error("Error ao buscar:",error);
    res.status(500).json({error:"Erro ao buscar dados",details:error.message})
    
  }
})
//DELETE /tasks/:id → deleta uma tarefa pelo ID
app.delete("/tasks/:id",async(req,res)=>{
  try {
    const  tasks=await Task.findByIdAndDelete(req.params.id);
    if(!tasks){
      return res.status(404).json({error:"Tarefa não encontrado"})
    }
    res.status(204).send();
    
  } catch (error) {
    console.error("Error ao deletar:",error);
    res.status(500).json({error:"Erro ao deletar dados",details:error.message})
    
  }
})

/* -------------------------------
   Inicialização do servidor
   ------------------------------- */
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});