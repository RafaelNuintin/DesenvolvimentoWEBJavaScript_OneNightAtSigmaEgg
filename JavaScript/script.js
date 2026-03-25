let iniciar = document.getElementById("iniciar");
let difOvo = 0;
let difDog = 0;
let difDogSec = 0;

let cam = 1;
let time = 0;

iniciar.addEventListener('click', () => {
    document.querySelector("body").style.backgroundImage = "none";
    document.querySelector("body").innerHTML = `<h1 id="custom">Custom Night</h1>
    <section id="dif">
        <figure>
            <img src="../Imagens/ovaoGrande.webp" width="250"/>
            <section id="selector">
                <h2 id="difOvoBot"><--</h2>
                <h2 id="difOvo">${difOvo}</h2>
                <h2 id="difOvoUp">--></h2>
            </section>
        </figure>
        <figure>
            <img src="../Imagens/doge2.png" width="250"/>
            <section id="selector">
                <h2 id="difDogBot"><--</h2>
                <h2 id="difDog">${difDog}</h2>
                <h2 id="difDogUp">--></h2>
            </section>
        </figure>
    </section>
    <div class="start">
        <button type="button" id="noite">Start</button>
    </div>`;

    document.getElementById("difOvoUp").addEventListener('click', () => {
        if(difOvo < 20){
            difOvo += 1;
            document.getElementById("difOvo").innerHTML = `${difOvo}`;
        }
    });
    
    document.getElementById("difOvoBot").addEventListener("click", () => {
        if(difOvo > 0){
            difOvo -= 1;
            document.getElementById("difOvo").innerHTML = `${difOvo}`;
        }
    });
    
    document.getElementById("difDogBot").addEventListener("click", () => {
        if(difDog > 0){
            difDog -= 1;
            difDogSec = difDog;
            document.getElementById("difDog").innerHTML = `${difDog}`;
        }
        if(difDogSec == 87){
            difDogSec = 0;
            difDog = 0;
            document.getElementById("difDog").innerHTML = `${difDog}`;
        }
    });
    
    document.getElementById("difDogUp").addEventListener("click", () => {
        if(difDog < 20){
            difDog += 1;
            document.getElementById("difDog").innerHTML = `${difDog}`;
        }
        if(difDogSec < 87){
            difDogSec += 1;
            if(difDogSec == 87){
                document.getElementById("difDog").innerHTML = `${difDogSec}`;
            }
        } else{
            difDogSec = 0;
            difDog = 0;
            document.getElementById("difDog").innerHTML = `${difDog}`;
        }
    });

document.getElementById('noite').addEventListener('click', async function() {
    document.querySelector('body').innerHTML = `<div class="loading" style="display: none; text-align: center; margin-top: 50px;">
        <h1>Loading...</h1>
    </div>
    <section id="mapa" style="display: none;"></section>`;

    const loading = document.querySelector('.loading');
    const mapa = document.getElementById('mapa');

    loading.style.display = `block`;

    try{
        await new Promise(resolve => setTimeout(resolve, 3000));

        loading.style.display = 'none';
        mapa.style.display = 'block';
        document.querySelector('body').style.background = `url("../Imagens/office.jpg")`;
        document.querySelector('body').style.backgroundSize = `100% 90%`;
        document.querySelector('body').style.height = `100vh`;

        mapa.innerHTML = `
        <h2 id="time">12 AM</h2>
      <section class="cams">
        <div class="cam1"><h2>cam1</h2></div>
        <div class="cam2"><h2>cam2</h2></div>
        <div class="cam3"><h2>cam3</h2></div>
        <div class="cam4"><h2>cam4</h2></div>
        <div class="cam5"><h2>cam5</h2></div>
      </section>
      <div class="camera"><h2><<<</h2></div>
      <section id="escritorio">
      <figure id="mesa"><img src="../Imagens/mesa.png" width="1000"/></figure>
      <figure id="monitor"><img src="../Imagens/monitor.png" id="tela"/></figure>
      <figure><img class="luz" id="luz" src="../Imagens/flash.png"/></figure>
      <section id="rebootInput">
        <button type="button" id="reboot">reboot</button>
        <div class="delay" id="delay" style="display: none;"></div>
      </section>
      <div class="fritar">
        <img id="btnFritar" src="../Imagens/fritar.png" width="75"/>
        <img src="../Imagens/alerta.png" width="75" style="display: none;"/>
    </div>
    <figure>
        <img class="fritura" src="../Imagens/oleo.gif" style="display:none;"/>
    </figure>
      </section>
    <figure id="sigmaEgg" class="sigmaEggCam2">
      <img src="../Imagens/ovaoGrande.webp" width="200" style="display: none;"/>
     </figure>
    `;
    
    document.querySelector('.cams').classList.add('camFechada');
    document.getElementById('luz').classList.add('luzApagada');
    document.querySelector('.cam1').classList.add('camSelect');
    }
    catch (e) {
        alert("Erro de carregamento. Por favor, tente novamente.");
    }

progredirTempo();
sigmaEggAI();

document.querySelector('.camera').addEventListener('mouseenter', () => {
    document.querySelector('.cams').classList.toggle('camFechada');
    carregarCamera();

    if(!(document.querySelector('.camFechada'))){
        document.getElementById('escritorio').style.display = `none`;
    } else{
        document.getElementById('escritorio').style.display = `block`;
        document.querySelector('body').style.backgroundImage = `url(../Imagens/office.jpg)`;
    }
});

document.addEventListener('keydown', function(k) {
    // Verifica se a tecla Ctrl foi pressionada
    if(k.key === "Control"){
        const lanterna = document.getElementById('luz');
        if(lanterna && document.querySelector('.camFechada')){
            lanterna.style.display = `block`; // Acende a lanterna
        }
    }
});

document.addEventListener('keyup', function(k) {
    if(k.key === "Control"){
        const lanterna = document.getElementById('luz');
        if(lanterna && document.querySelector('.camFechada')){
            lanterna.style.display = `none`; // Apaga a lanterna
        }
    }
});

document.querySelector('.cam1').addEventListener('click', () => {
    if(cam != 1){
        cam = 1;
        carregarCamera();
        document.querySelector('.cam1').classList.add('camSelect');
        document.querySelector('.cam2').classList.remove('camSelect');
        document.querySelector('.cam3').classList.remove('camSelect');
        document.querySelector('.cam4').classList.remove('camSelect');
        document.querySelector('.cam5').classList.remove('camSelect');
    }
});
document.querySelector('.cam2').addEventListener('click', () => {
    if(cam != 2){
        cam = 2;
        carregarCamera();
        document.querySelector('.cam1').classList.remove('camSelect');
        document.querySelector('.cam2').classList.add('camSelect');
        document.querySelector('.cam3').classList.remove('camSelect');
        document.querySelector('.cam4').classList.remove('camSelect');
        document.querySelector('.cam5').classList.remove('camSelect');
    }
});
document.querySelector('.cam3').addEventListener('click', () => {
    if(cam != 3){
        cam = 3;
        carregarCamera();
        document.querySelector('.cam1').classList.remove('camSelect');
        document.querySelector('.cam2').classList.remove('camSelect');
        document.querySelector('.cam3').classList.add('camSelect');
        document.querySelector('.cam4').classList.remove('camSelect');
        document.querySelector('.cam5').classList.remove('camSelect');
    }
});
document.querySelector('.cam4').addEventListener('click', () => {
    if(cam != 4){
        cam = 4;
        carregarCamera();
        document.querySelector('.cam1').classList.remove('camSelect');
        document.querySelector('.cam2').classList.remove('camSelect');
        document.querySelector('.cam3').classList.remove('camSelect');
        document.querySelector('.cam4').classList.add('camSelect');
        document.querySelector('.cam5').classList.remove('camSelect');
    }
});
document.querySelector('.cam5').addEventListener('click', () => {
    if(cam != 5){
        cam = 5;
        carregarCamera();
        document.querySelector('.cam1').classList.remove('camSelect');
        document.querySelector('.cam2').classList.remove('camSelect');
        document.querySelector('.cam3').classList.remove('camSelect');
        document.querySelector('.cam4').classList.remove('camSelect');
        document.querySelector('.cam5').classList.add('camSelect');
    }
});

function progredirTempo(){
    let tempo = setInterval(() => {
        time += 1;
        if(time >= 6){
            document.querySelector('body').innerHTML = `<h1 style="font-size: 100px; text-align: center; margin-top: 150px;">6 AM</h1>`;
            document.querySelector('body').style.backgroundImage = `none`;
            document.querySelector('body').style.backgroundColor = `black`;
            setTimeout(() => {
                location.reload();
            }, 5000);
        } else{
            document.getElementById('time').innerHTML = `${time} AM`;
        }
    }, 60000);
};

function carregarCamera(){
    switch (cam) {
        case 1:
            document.querySelector('body').style.backgroundImage = `url(../Imagens/cam1.jpg)`;
            break;
        case 2:
            document.querySelector('body').style.backgroundImage = `url(../Imagens/cam2.jpg)`;
            break;
        case 3:
            document.querySelector('body').style.backgroundImage = `url(../Imagens/cam3.webp)`;
            break;
        case 4:
            document.querySelector('body').style.backgroundImage = `url(../Imagens/cam4.jpg)`;
            break;
        case 5:
            document.querySelector('body').style.backgroundImage = `url(../Imagens/cam5.jpg)`;
            break;
    };
};

 function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  };

function sortearIntervalo(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

function moverSigmaEgg(posicao){
    switch (posicao){
        case "cam1":
            document.getElementById('sigmaEgg').className = "";
            document.getElementById('sigmaEgg').classList.add('sigmaEggCam1');
            document.querySelector('#sigmaEgg img').style.width = "200";
            break;
        case "cam2":
                document.getElementById('sigmaEgg').className = "";
                document.getElementById('sigmaEgg').classList.add('sigmaEggCam2');
                document.querySelector('#sigmaEgg img').style.width = "200";
                break;
        case "cam3":
                document.getElementById('sigmaEgg').className = "";
                document.getElementById('sigmaEgg').classList.add('sigmaEggCam3');
                document.querySelector('#sigmaEgg img').style.width = "225";
                break;
        case "cam4":
                document.getElementById('sigmaEgg').className = "";
                document.getElementById('sigmaEgg').classList.add('sigmaEggCam4');
                document.querySelector('#sigmaEgg img').style.width = "250";
                break;
        case "cam5":
                document.getElementById('sigmaEgg').className = "";
                document.getElementById('sigmaEgg').classList.add('sigmaEggCam5');
                document.querySelector('#sigmaEgg img').style.width = "350";
                break;
    }
}

const posicoes = ["cam1", "cam2", "cam3", "cam4", "cam5"];

async function sigmaEggAI(){
    let posicao = "cam2";

    while(true){
        // Espera um intervalo aleatório entre 4s e 27s, variando em função da dificuldade selecionada pelo usuário
        const wait = sortearIntervalo(24000 - (difOvo * 1000), 27000 - (difOvo * 1000));
        await esperar(wait);

        // Filtra para não repetir a mesma posição
        const posicoesDisponiveis = posicoes.filter(p => p !== posicao);

        // Escolhe nova posição aleatoriamente
        const novaPosicao = posicoesDisponiveis[Math.floor(Math.random() * posicoesDisponiveis.length)];

        posicao = novaPosicao;
        console.log("return");
        moverSigmaEgg(posicao);
    }
}
    });
});