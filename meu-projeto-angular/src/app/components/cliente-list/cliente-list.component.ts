import { Component } from '@angular/core';
import { ClienteService, Cliente } from '../../services/cliente';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cliente-list.component.html'
})
export class ClienteListComponent {
  filtro = '';
  clientes: Cliente[] = [];
  mostrarInativos = false
  paginaAtual = 1;
  tamanhoPagina = 50;

  constructor(private service: ClienteService, private router: Router) {
    this.clientes = service.listar();
  }

  editar(cliente: Cliente) {
    this.router.navigate(['/editar', cliente.id]);
  }

  get clientesFiltrados() {
    let lista = this.clientes;

    if (this.filtro) {
      const termo = this.filtro.toLowerCase();
      lista = lista.filter(c =>
        c.nome.toLowerCase().includes(termo) ||
        c.email.toLowerCase().includes(termo)
      );
    }
 
    lista = this.mostrarInativos ? lista : lista.filter(c => c.status === 'ativo');
 
    const inicio = (this.paginaAtual - 1) * this.tamanhoPagina;
    const fim = inicio + this.tamanhoPagina;
    return lista.slice(inicio, fim);
  }

  get totalPaginas() {
    return Math.ceil(this.clientes.length / this.tamanhoPagina);
  }

  excluir(id: number) {
    if (confirm('Deseja realmente excluir este cliente?')) {
      this.service.excluir(id);
      this.clientes = this.service.listar();
    }
  }
}
