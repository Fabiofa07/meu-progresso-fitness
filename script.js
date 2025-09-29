function calcularIMC() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value) / 100;
  if (!peso || !altura) return;
  const imc = peso / (altura * altura);
  let status = '';
  if (imc < 18.5) status = 'Abaixo do peso';
  else if (imc < 25) status = 'Peso normal';
  else if (imc < 30) status = 'Sobrepeso';
  else status = 'Obesidade';
  document.getElementById('resultado').innerText = `Seu IMC é ${imc.toFixed(1)} (${status})`;
}

function salvarMedidas() {
  const braco = parseFloat(document.getElementById('braco').value);
  const cintura = parseFloat(document.getElementById('cintura').value);
  const quadril = parseFloat(document.getElementById('quadril').value);
  if (!braco || !cintura || !quadril) return;
  const medidas = { braco, cintura, quadril };
  localStorage.setItem('medidas', JSON.stringify(medidas));
  document.getElementById('medidasSalvas').innerText =
    `Medidas salvas: Braço ${braco}cm, Cintura ${cintura}cm, Quadril ${quadril}cm`;
  mostrarGrafico(medidas);
}

function mostrarGrafico(medidas) {
  const ctx = document.getElementById('graficoMedidas').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Braço', 'Cintura', 'Quadril'],
      datasets: [{
        label: 'Medidas (cm)',
        data: [medidas.braco, medidas.cintura, medidas.quadril],
        backgroundColor: ['#ff6384', '#36a2eb', '#cc65fe']
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

function calcularTMB() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const idade = parseFloat(document.getElementById('idade').value);
  const sexo = document.getElementById('sexo').value;
  const objetivo = document.getElementById('objetivo').value;
  if (!peso || !altura || !idade) return;

  let tmb = sexo === 'masculino'
    ? 10 * peso + 6.25 * altura - 5 * idade + 5
    : 10 * peso + 6.25 * altura - 5 * idade - 161;

  let calorias = tmb;
  if (objetivo === 'ganhar') calorias += 300;
  else if (objetivo === 'perder') calorias -= 300;

  const proteina = (peso * 2).toFixed(0);
  const gordura = ((calorias * 0.25) / 9).toFixed(0);
  const carbo = ((calorias - (proteina * 4 + gordura * 9)) / 4).toFixed(0);

  document.getElementById('tmbResultado').innerText =
    `Sua TMB estimada é ${Math.round(tmb)} kcal/dia. Meta calórica: ${Math.round(calorias)} kcal/dia.`;

  document.getElementById('macroResultado').innerText =
    `Macros sugeridos: ${proteina}g proteína, ${carbo}g carboidrato, ${gordura}g gordura.`;
}

function voltarAoTopo() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener("scroll", () => {
  const btn = document.getElementById("topoBtn");
  btn.style.display = document.documentElement.scrollTop > 200 ? "block" : "none";
});

window.onload = () => {
  const medidas = JSON.parse(localStorage.getItem('medidas'));
  if (medidas) {
    document.getElementById('medidasSalvas').innerText =
      `Medidas salvas: Braço ${medidas.braco}cm, Cintura ${medidas.cintura}cm, Quadril ${medidas.quadril}cm`;
    mostrarGrafico(medidas);
  }
};