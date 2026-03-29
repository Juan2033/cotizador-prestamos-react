function calcular(e, setCantidad) {
    setCantidad(Number(e.target.value));
}

// Permite aumentar el valor del contador
function aumento(cantidad, step, setCantidad) {
    let aumento = cantidad + step;
    setCantidad(aumento);
}
// Permite disminuir el valor del contador
function decremento(cantidad, step, min, setCantidad) {
    let decremento = cantidad - step;

    if (decremento < min) {
        alert("No se permiten valores negativos");
        return;
    }

    setCantidad(decremento);
}

// Formatea el valor del contador
function convertirCantidad (cantidad) {
    let formatter = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }) 
    return formatter.format(cantidad);
}

// Calcula el total a pagar
function calcularTotal (meses, cantidad) {
    let total;

    if(cantidad < 5000) {
        total = cantidad * 1.5;
    } else if(cantidad >= 5000 && cantidad <= 10000) {
        total = cantidad * 1.3;
    } else if(cantidad >= 10000 && cantidad <= 15000) {
        total = cantidad * 1.1;
    } else if(cantidad >= 15000 && cantidad <= 20000) {
        total = cantidad * 1.1;            
    } else {
        total = cantidad *1.1;
        return;
    }

    if(meses === 6) {
        total = total * 1.1;
    } else if(meses === 12) {
        total = total *1.2;
    } else if(meses === 18) {
        total = total * 1.3
    }

    return total;

}

function totalPagarMensual(total, meses) {
    let totalPagar = total / meses;
    return totalPagar;
}

export {
    calcular,
    aumento,
    decremento,
    convertirCantidad,
    calcularTotal,
    totalPagarMensual
}