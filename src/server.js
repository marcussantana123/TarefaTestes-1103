const { Console } = require('console');
const app = require('./app');
const Port = process.env.PORT || 3000;

app.listen(Port,() =>{
	console.log(`Rodando na porta ${Port}`);
});