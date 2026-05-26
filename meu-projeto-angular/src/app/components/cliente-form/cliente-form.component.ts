import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClienteService, Cliente } from '../../services/cliente';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './cliente-form.component.html'
})
export class ClienteFormComponent implements OnInit {
  @Input() cliente?: Cliente;
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: ClienteService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      documento: ['', Validators.required],
      status: ['ativo', Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const cliente = this.service.getById(Number(id));
      if (cliente) {
        this.cliente = cliente;
        this.form.patchValue(cliente);
      }
    }
  }

  salvar() {
    if (this.form.valid) {
      const dados: Cliente = { ...this.cliente, ...this.form.value };

      if (this.cliente) {
        this.service.update(dados);
        alert('Cliente atualizado com sucesso!');
      } else {
        this.service.add(dados);
        alert('Cliente cadastrado com sucesso!');
      }

      this.form.reset({
        nome: '',
        email: '',
        documento: '',
        status: 'ativo'
      });

      this.cliente = undefined;
    }
  }



}
