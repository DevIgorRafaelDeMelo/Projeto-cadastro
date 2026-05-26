📘 Projeto de Cadastro de Clientes (Angular)
🚀 Instalação e execução
Instale as dependências:

bash
npm install
Inicie o servidor de desenvolvimento:

bash
npm run start
🛠️ Estrutura do projeto
Componente de Lista: responsável por exibir os clientes cadastrados, com filtros e paginação.

Componente de Formulário: usado tanto para criar quanto para editar clientes, reaproveitando a mesma lógica.

Home: ajustada para navegação via navbar, com a lista como aba principal.

Service Cliente: abstrai o CRUD usando localStorage.

📋 Funcionalidades implementadas
Cadastro de clientes armazenado no localStorage.

Formulário reutilizável para novo e editar.

Atualização de dados com update.

Filtro de busca por nome e email.

Checkbox para alternar entre ativos e todos (incluindo inativos).

Paginação com limite de 50 cadastros por página.

💡 Melhorias planejadas
Popup/modal para cadastro e exclusão, em vez de navegação de rota.

Filtros avançados para otimizar consultas (ex.: por documento, status).

Validações de negócio:

Bloquear cadastro duplicado de CPF/CNPJ.

Bloquear cadastro duplicado de email.

Limitar tamanho e formato de CPF/CNPJ.

Integração futura com backend + SQL para paginação e filtros mais eficientes.

🕒 Tempo de desenvolvimento
Projeto desenvolvido em cerca de 3 horas, aproveitando semelhanças com React (conceito de componentes e props).

Ajustes e melhorias incrementais foram feitos após validar o funcionamento básico.

📝 Relato reformulado
Apesar de não ter grande experiência com Angular, meu conhecimento em React.js ajudou bastante, já que percebi várias semelhanças que facilitaram a entrega do sistema. O desenvolvimento levou em média 3 horas, incluindo algumas melhorias.

Primeiro, criei os componentes de lista e formulário. Em seguida, ajustei a home para permitir navegação pela navbar, definindo a lista como aba principal. Testei o fluxo e não encontrei erros. Depois, verifiquei se o cadastro estava sendo armazenado corretamente no localStorage do navegador.

Na sequência, implementei o formulário de edição, reutilizando o mesmo componente de formulário. Atualizei algumas funções para permitir a atualização dos dados e adicionei melhorias, como:

Um checkbox para alternar entre mostrar apenas cadastros ativos ou incluir também os inativos.

Uma paginação com limite mínimo de 50 cadastros por página (essa funcionalidade terá mais impacto quando houver integração com backend e filtros SQL, otimizando tempo de resposta).

Também pensei em melhorias visuais e funcionais futuras, como:

Popup/modal para cadastro e exclusão, em vez de navegação.

Filtros adicionais de pesquisa para otimizar consultas no banco.

Validações de negócio: impedir cadastro duplicado de CPF/CNPJ ou email, além de validar corretamente os formatos de CPF/CNPJ.

Gerenciamento de contas com regras de limite de cadastros e condições de retorno mais robustas.