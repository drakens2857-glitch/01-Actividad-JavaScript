import { Gift } from "./clases.js";
import datos from "../Data/Data.json" assert { type: "json" };

let idGiftUpdate = null;

const cuerpoTabla = document.querySelector("#cuerpo-tabla");

const myModal = new bootstrap.Modal(document.getElementById("modal-gift"));

const cargarTabla = () => {
  cuerpoTabla.innerHTML = "";
  datos.map(item=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.gift}</td>
      <td>${item.tipo}</td>
      <td>${item.tiempo}</td>
      <td>$${item.precio}</td>
      <td>
        <button class="btn btn-warning" onclick="window.MostrarModal(${item.id})"><i class="fas fa-pencil-alt"></i></button>
        <button class="btn btn-danger" onclick="window.BorrarGift(${item.id})"><i class="fas fa-times"></i></button>
      </td>
    `;
    cuerpoTabla.appendChild(tr);
  });
};
cargarTabla();

window.BorrarGift = (id)=>{
  const index = datos.findIndex(i=>i.id===id);
  if(confirm("Eliminar "+datos[index].gift+" ?")){
    datos.splice(index,1);
    cargarTabla();
  }
};

window.MostrarModal = (id)=>{
  idGiftUpdate = id;
  const index = datos.findIndex(i=>i.id===id);
  document.querySelector("#gift-modal").value = datos[index].gift;
  document.querySelector("#tipo-modal").value = datos[index].tipo;
  document.querySelector("#tiempo-modal").value = datos[index].tiempo;
  document.querySelector("#precio-modal").value = datos[index].precio;
  document.querySelector("#imagen-modal").value = datos[index].imagen;
  myModal.show();
};

const formAgregar = document.querySelector("#form-gift");
formAgregar.addEventListener("submit", e=>{
  e.preventDefault();
  const id = datos.at(-1).id + 1;
  const gift = document.querySelector("#gift").value;
  const tipo = document.querySelector("#tipo").value;
  const tiempo = document.querySelector("#tiempo").value;
  const precio = document.querySelector("#precio").value;
  const imagen = document.querySelector("#imagen").value;
  datos.push(new Gift(id,gift,tipo,tiempo,precio,imagen));
  formAgregar.reset();
  cargarTabla();
});

const formModal = document.querySelector("#form-modal");
formModal.addEventListener("submit", e=>{
  e.preventDefault();
  const index = datos.findIndex(i=>i.id===idGiftUpdate);
  datos[index].gift = document.querySelector("#gift-modal").value;
  datos[index].tipo = document.querySelector("#tipo-modal").value;
  datos[index].tiempo = document.querySelector("#tiempo-modal").value;
  datos[index].precio = document.querySelector("#precio-modal").value;
  datos[index].imagen = document.querySelector("#imagen-modal").value;
  cargarTabla();
  myModal.hide();
});
