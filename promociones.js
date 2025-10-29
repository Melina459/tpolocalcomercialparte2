$(document).ready(function() {

  let promoSeleccionada = null;

  function formatMoney(n) {
    return "$" + Number(n).toLocaleString("es-AR");
  }

  function calcularTotales() {
    const productos = [];
    $(".cantidad-input").each(function() {
      const qty = parseInt($(this).val()) || 0;
      if (qty > 0) {
        productos.push({
          name: $(this).data("name"),
          price: Number($(this).data("price")),
          qty: qty
        });
      }
    });

    let subtotal = 0;
    productos.forEach(p => subtotal += p.price * p.qty);

    let descuento = 0;
    let promoAplicada = promoSeleccionada ? promoSeleccionada : "-";

    let desc50 = 0;
    productos.forEach(p => {
      if(p.qty >= 2) {
        const pares = Math.floor(p.qty / 2);
        desc50 += pares * p.price * 0.5;
      }
    });

    let totalItems = productos.reduce((sum, p) => sum + p.qty, 0);
    let desc3x2 = 0;
    if(totalItems >= 3){
      const allPrices = [];
      productos.forEach(p => {
        for(let i=0;i<p.qty;i++) allPrices.push(p.price);
      });
      allPrices.sort((a,b)=>a-b);
      desc3x2 = allPrices[0];
    }

    let desc10 = subtotal >= 20000 ? subtotal * 0.1 : 0;

    // --- Aplicar solo la promo elegida ---
    if (promoSeleccionada === "50% en el segundo producto igual") {
      descuento = desc50;
    } else if (promoSeleccionada === "3x2 combinando productos") {
      descuento = desc3x2;
    } else if (promoSeleccionada === "10% de descuento > $20.000") {
      descuento = desc10;
    }

    const totalFinal = subtotal - descuento;

    $("#subtotal").text(formatMoney(subtotal));
    $("#promo-aplicada").text(promoAplicada);
    $("#descuento").text(formatMoney(descuento));
    $("#total-final").text(formatMoney(totalFinal));
  }

  // --- Cuando el usuario cambia cantidades ---
  $(".cantidad-input").on("input", calcularTotales);

  // --- Cuando el usuario elige una promoción ---
  $(".promo-card").on("click", function() {
    $(".promo-card").removeClass("active");
    $(this).addClass("active");

    promoSeleccionada = $(this).data("promo");
    calcularTotales();
  });

});
