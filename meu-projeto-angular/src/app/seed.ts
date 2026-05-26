import { Cliente } from './services/cliente';

export const clientesSeed: Cliente[] = [
    {
        id: Date.now(),
        nome: 'João Silva',
        email: 'joao.silva@email.com',
        documento: '12345678900',
        status: 'ativo'
    },
    {
        id: Date.now() + 1,
        nome: 'Maria Oliveira',
        email: 'maria.oliveira@email.com',
        documento: '98765432100',
        status: 'inativo'
    },
    {
        id: Date.now() + 2,
        nome: 'Carlos Souza',
        email: 'carlos.souza@email.com',
        documento: '11122233344',
        status: 'ativo'
    },
    {
        id: Date.now() + 3,
        nome: 'Ana Pereira',
        email: 'ana.pereira@email.com',
        documento: '22233344455',
        status: 'ativo'
    },
    {
        id: Date.now() + 4,
        nome: 'Pedro Santos',
        email: 'pedro.santos@email.com',
        documento: '33344455566',
        status: 'inativo'
    },
    {
        id: Date.now() + 5,
        nome: 'Fernanda Costa',
        email: 'fernanda.costa@email.com',
        documento: '44455566677',
        status: 'ativo'
    },
    {
        id: Date.now() + 6,
        nome: 'Lucas Almeida',
        email: 'lucas.almeida@email.com',
        documento: '55566677788',
        status: 'ativo'
    },
    {
        id: Date.now() + 7,
        nome: 'Patrícia Gomes',
        email: 'patricia.gomes@email.com',
        documento: '66677788899',
        status: 'inativo'
    },
    {
        id: Date.now() + 8,
        nome: 'Ricardo Fernandes',
        email: 'ricardo.fernandes@email.com',
        documento: '77788899900',
        status: 'ativo'
    },
    {
        id: Date.now() + 9,
        nome: 'Juliana Martins',
        email: 'juliana.martins@email.com',
        documento: '88899900011',
        status: 'ativo'
    }
];
