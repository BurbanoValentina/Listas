var pedidos = [];
function solicitarPedido(cliente, items) {
    var nuevoPedido = { cliente: cliente, items: items };
    pedidos.push(nuevoPedido);
    console.log("\u2705 Pedido recibido de ".concat(cliente, ": ").concat(items.join(", ")));
}

function elaborarPedido() {
    if (pedidos.length === 0) {
        console.log(" No hay pedidos pendientes.");
        return;
    }
    console.log("\uD83D\uDC68\u200D\uD83C\uDF73 Elaborando pedido de ".concat(pedidos[0].cliente, "..."));
}

function servirPedido() {
    if (pedidos.length === 0)
        return;
    console.log("\uD83C\uDF7D\uFE0F Pedido servido a ".concat(pedidos[0].cliente));
}

function calcularTotal(precioUnitario) {
    if (precioUnitario === void 0) { precioUnitario = 10; }
    if (pedidos.length === 0)
        return;
    var pedido = pedidos[0];
    pedido.total = pedido.items.length * precioUnitario;
    console.log("\uD83D\uDCB2 Total del pedido de ".concat(pedido.cliente, ": $").concat(pedido.total));
}

function pagarPedido() {
    if (pedidos.length === 0)
        return;
    var pedido = pedidos.shift(); 
    if (pedido) {
        pedido.pagado = true;
        console.log("\uD83D\uDCB5 Pedido de ".concat(pedido.cliente, " pagado. \u2705"));
    }
}

solicitarPedido("Ana", ["Hamburguesa", "Papas", "Gaseosa"]);
elaborarPedido();
servirPedido();
calcularTotal(12);
pagarPedido();
