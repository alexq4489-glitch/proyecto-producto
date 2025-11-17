import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductoService } from '../services/productos.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class Productos {
  productos: any[] = [];
  nuevoProducto = { title: '', price: 0, description: '', category: '' };
  productoEditado: any = null;

  constructor(private productoService: ProductoService) {}

  cargarProductos() {
    this.productoService.getProductos().subscribe(data => this.productos = data);
  }

  crearProducto() {
    if (!this.nuevoProducto.title) { alert('Título obligatorio'); return; }
    this.productoService.agregarProducto(this.nuevoProducto).subscribe(data => {
      this.nuevoProducto = { title: '', price: 0, description: '', category: '' };
      this.cargarProductos();
    });
  }

  seleccionarProducto(p: any) {
    this.productoEditado = { ...p };
  }

  actualizarProducto() {
    if (!this.productoEditado?.id) return;
    this.productoService.actualizarProducto(this.productoEditado.id, this.productoEditado)
      .subscribe(() => {
        this.productoEditado = null;
        this.cargarProductos();
      });
  }

  borrarProducto(id: number) {
    this.productoService.eliminarProducto(id).subscribe(() => this.cargarProductos());
  }
}
