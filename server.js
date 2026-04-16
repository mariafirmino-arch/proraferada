const app = express();
const PORT = 3000;

// Middleware para arquivos estáticos 
app.use(express.static('public'));

// Rota principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src/pages/index.html'));
});

// Rota serviço A
app.get('/servicoA', (req, res) => {
    res.sendFile(path.join(__dirname, 'src/pages/produtoA.html'));
});

// Rota serviço B
app.get('/servicoB', (req, res) => {
    res.sendFile(path.join(__dirname, 'src/pages/produtoB.html'));
});

// Inicio do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});