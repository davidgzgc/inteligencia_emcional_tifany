// ===== JUEGO DE IDENTIFICACIÓN EMOCIONAL =====

function mostrarRespuesta(){

  document.getElementById("respuesta").innerHTML =
  "✅ La emoción correcta es: Sorpresa y alegría 🎉";

}


// ===== DIARIO EMOCIONAL =====

function guardarDiario(){

  let texto = document.getElementById("diarioTexto").value;

  if(texto === ""){

    alert("Por favor escribe cómo te sientes.");

  }else{

    alert("✅ Tu emoción fue guardada correctamente.");

    console.log("Diario emocional:", texto);

  }

}


// ===== MENSAJE DE BIENVENIDA =====

window.onload = function(){

  alert("😊 Bienvenido/a a la página de Bienestar Emocional");

}