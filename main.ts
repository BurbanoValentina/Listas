type Pedido = {
  cliente: string;
  items: string[];
  total?: number;
  pagado?: boolean;
};

let pedidos: Pedido[] = [];

function solicitarPedido(cliente: string, items: string[]): void {
  const nuevoPedido: Pedido = { cliente, items };
  pedidos.push(nuevoPedido);
  console.log(` Pedido recibido de ${cliente}: ${items.join(", ")}`);
}

function elaborarPedido(): void {
  if (pedidos.length === 0) {
    console.log(" No hay pedidos pendientes.");
    return;
  }
  console.log(` Elaborando pedido de ${pedidos[0].cliente}...`);
}

function servirPedido(): void {
  if (pedidos.length === 0) return;
  console.log(` Pedido servido a ${pedidos[0].cliente}`);
}

function calcularTotal(precioUnitario: number = 10): void {
  if (pedidos.length === 0) return;
  const pedido = pedidos[0];
  pedido.total = pedido.items.length * precioUnitario;
  console.log(` Total del pedido de ${pedido.cliente}: $${pedido.total}`);
}

function pagarPedido(): void {
  if (pedidos.length === 0) return;
  const pedido = pedidos.shift(); 
  if (pedido) {
    pedido.pagado = true;
    console.log(` Pedido de ${pedido.cliente} pagado. `);
  }
}

solicitarPedido("Ana", ["Hamburguesa", "Papas", "Gaseosa"]);
elaborarPedido();
servirPedido();
calcularTotal(12);
pagarPedido();
