import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],  
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  formularioEnviado = false;

  aluno = {
    nome: '',
    email: '',
    idade: null,
    senha: '',
    confirmarSenha: '',
    genero: '',
    cidade: '',
    outraCidade: '',
    aceitaTermos: false
  };

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.formularioEnviado = true;
    }
  }
}