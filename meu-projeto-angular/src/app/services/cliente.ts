import { Injectable } from '@angular/core';
import { clientesSeed } from '../seed';


export interface Cliente {
  id: number;
  nome: string;
  email: string;
  documento: string;
  status: 'ativo' | 'inativo';
}

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private storageKey = 'clientes';

  constructor() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify(clientesSeed));
    }
  }

  private get clientes(): Cliente[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private set clientes(value: Cliente[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(value));
  }

  listar(): Cliente[] {
    return this.clientes;
  }

  add(cliente: Cliente) {
    cliente.id = Date.now();
    this.clientes = [...this.clientes, cliente];
  }

  update(cliente: Cliente) {
    this.clientes = this.clientes.map(c => c.id === cliente.id ? cliente : c);
  }

  excluir(id: number) {
    this.clientes = this.clientes.filter(c => c.id !== id);
  }

  getById(id: number): Cliente | undefined {
    return this.clientes.find(c => c.id === id);
  }




}
