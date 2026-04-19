const products = JSON.parse(localStorage.getItem("productos")) || [];
//console.log(products)


const button = document.getElementById("btn-create");
const inputValor = document.getElementById("valor");
const form = document.getElementById("form-crud");
const descuento = "ABRIL2026";
const flexLayout = document.getElementById("layout");
const tituloForm = document.getElementById("titulo-form");

flexLayout.addEventListener("click", (e) => {

    if (e.target.closest('.btn-edit')) {
        let id = e.target.closest('.btn-edit').dataset.id;
        //console.log(id)
        updateProduct(id);
        window.scrollTo(0, 0)
    }

    if (e.target.closest(".btn-delete")) {
        let id = e.target.closest('.btn-delete').dataset.id;
        //console.log(id)
        deleteProduct(id);
    }

})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = (key === "valor") ? Number(value) : value;
    });

    if (form.dataset.id) {
        let product = products.find(item => item.id === form.dataset.id);
        if (product) {
            product.url = data.url;
            product.titulo = data.titulo;
            product.descripcion = data.descripcion;
            product.valor = data.valor;
            product.cupon = data.cupon;
            updateLocalStorage(products);
            renderProducts(products);
        }
        form.reset();
        form.dataset.id = "";
        form.elements["btn-create"].textContent = "Crear Producto";
        tituloForm.textContent = "Registrar Nuevo Producto";
    } else {
        if (data.cupon === descuento) {
            data.valor = data.valor * 0.5;
        }
        data.id = crypto.randomUUID();
        products.push(data);
        //console.log({ products });
        form.reset()
        updateLocalStorage(products);
        renderProducts(products);
    }
})


function renderProducts(data) {
    if (data.length === 0) {
        flexLayout.innerHTML = "";
        let plantillaHTML = `<p class="empty-message">Aún no tienes productos disponibles.</p>`;
        flexLayout.replaceChildren(document.createRange().createContextualFragment(plantillaHTML));
    } else {
        let plantillaHTML = ``;
        data.forEach(product => {
            plantillaHTML += `
        <article class="card" data-id="${product.id}">
            <header class="card-header">
                <img src="${product.url}"alt="${product.descripcion}">
                </header>
                <div class="card-body">
                    <h3>${product.titulo}</h3>
                    <p>${product.descripcion}</p>
                    <span>$ ${product.valor.toLocaleString("es-Co")} COP</span>
                </div>
                <footer class="card-footer">
                    <button class="btn-edit" data-id="${product.id}">Editar</button>
                    <button class="btn-delete" data-id="${product.id}">Eliminar</button>
                </footer>
            </article>`;
        })

        flexLayout.replaceChildren(document.createRange().createContextualFragment(plantillaHTML));
    }
}

function updateLocalStorage(data) {
    localStorage.setItem("productos", JSON.stringify(data));
}

function updateProduct(id) {
    let product = products.find(item => item.id === id);
    //console.log(form.elements);
    //console.log(product)
    Object.entries(product).forEach(([key, value]) => {

        if (key != "id" && form.elements[key]) {
            form.elements[key].value = value;
        }
    })

    form.elements["btn-create"].textContent = "Guardar Cambios";
    tituloForm.textContent = "Actualizar Producto";
    form.dataset.id = product.id;

}


function deleteProduct(id) {
    let index = products.findIndex(item => item.id === id);
    //console.log(index)
    if (index != -1) {
        products.splice(index, 1);
        updateLocalStorage(products)
        renderProducts(products)
    }

}
renderProducts(products);