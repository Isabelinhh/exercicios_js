const os = require('os');

const process = require('process');

const sistemaOperacional = os.platform();

let nomeSistema;
if (sistemaOperacional === 'win32') {
nomeSistema = 'windows';
}else if (sistemaOperacional === 'darwin') {
nomeSistema = 'macOS';
}else if (sistemaOperacional === 'linux') {
nomeSistema = 'linux';
}else{
nomeSistema = 'Sistema Desconhecido';
}
const memoriaBytes = os.totalmem();
const memoriaGB = (memoriaBytes / (1024 * 1024 * 1024)).toFixed(2);

const numeroCPUs = os.cpus().length;

const tempoLigadoSegundos = os.uptime();
const horas = Math.floor(tempoLigadoSegundos / 3600);
const minutos = Math.floor((tempoLigadoSegundos % 3600) /60);

const nomeUsuario = os.userInfo().username;
console.log('💻 === INFORMAÇÕES DO SISTEMA ===\n');
console.log('💻 Plataforma:', process.platform);
console.log('⚙️ Arquitetura:', process.arch);
console.log('🟢 Versão do Node.js:', process.version);
console.log('📁 Diretório atual:', process.cwd());

console.log('💻 Sistema Operacional:', nomeSistema);
console.log('🧠 Memória RAM total:', memoriaGB, 'GB');
console.log('⚡ Processadores (CPUs):', numeroCPUs);
console.log('⏰ Tempo ligado:', horas, 'horas,', minutos, 'minutos');
console.log('👤 Usuário:', nomeUsuario);
console.log('\n✅ Ánalise concluída com sucesso!');


const processador = os.arch();
const computador = os.hostname();
const homeusuario = os.homedir();
console.log('🗃️ Arquitetura do Processador: (32 ou 64 bits)', processador);
console.log('💻 Nome do Computador:', computador);
console.log('😊 Home do usuário:', homeusuario);



