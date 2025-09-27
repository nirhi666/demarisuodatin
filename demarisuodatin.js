const capitalistOutputs = [
  "Täällä ei kommunistit juhli.",
  "Sosialismilla tienaa aika huonosti.",
  "Vasemmalta ei tule mitään hyvää.",
  "Talkootyö tuottaa huonosti.",
  "Hullu tekee halvalla ja idiootti ilmaiseksi.",
  "Rahalla saa – ilmaiseksi saa paskaa.",
  "Kapitalismi ei pyydä – se ottaa.",
  "Tehosta tai häivy.",
  "Verot on vapaaehtoisia… jollet kysy.",
  "Tulos tai ulos.",
  "Ilman voittoa, ei arvoa.",
  "Myöhästyit taas, selitä se osakkeenomistajalle.",
  "Kaikki työ on vapaaehtoista – voit aina valita köyhyyden.",
  "Tasa-arvo ei ole mahdollista ilman tuloeroja.",
  "Hyvinvointivaltio on illuusio – joku maksaa aina.",
  "Hyvä ihminen tekee voittoa.",
  "Raha ei tuo onnea, mutta se tappaa köyhyyden.",
  "Ihmisen arvo näkyy tuloslaskelmassa.",
  "Vapaus valita on tärkeämpää kuin oikeus valittaa.",
  "Ne, jotka eivät halua kasvaa, ovat jo hävinneet."
];

const surveillanceMessages = [
  "Tiedustelupalvelu tarkastaa sisältöä. Ole hyvä ja odota...",
  "Naapurisi ilmoitti tästä viestistä.",
  "Valvontakamera on aktivoitu.",
  "Lauseesi tallennettiin turvallisuustietokantaan.",
  "Naapurivalvonta toimii – sisältö tarkastetaan hetken kuluttua...",
  "Sosialistinen analyysi käynnissä. Älä poistu.",
  "Tämä viesti saattaa sisältää epäilyttävää materiaalia.",
  "Sisältösi lähetettiin tarkempaan käsittelyyn."
];

// Taaksepäin käyvä kello
function updateClock() {
  let now = new Date();
  let h = 23 - now.getHours();
  let m = 59 - now.getMinutes();
  let s = 59 - now.getSeconds();
  document.getElementById("clock").innerText =
    String(h).padStart(2, '0') + ":" +
    String(m).padStart(2, '0') + ":" +
    String(s).padStart(2, '0');
}
setInterval(updateClock, 1000);
updateClock();

// "Käännä"-toiminto
function translate() {
  const input = document.getElementById("input").value;
  const message = document.getElementById("message");
  const output = document.getElementById("output");

  message.innerText = "";
  output.innerText = "";

  if (input.trim() === "") {
    message.innerText = "Ajatuksia ei havaittu. Kirjoita jotain, toveri.";
    return;
  }

  if (input.length > 255) {
    message.innerText = "Ajatuksesi on liian pitkä. Supista tai käy kuulustelussa.";
    return;
  }

  if (Math.random() < 0.4) {
    const msg = surveillanceMessages[Math.floor(Math.random() * surveillanceMessages.length)];
    message.innerText = msg;
  }

  setTimeout(() => {
    const result = capitalistOutputs[Math.floor(Math.random() * capitalistOutputs.length)];
    output.innerText = result;
    message.innerText = "";
  }, 1500 + Math.random() * 1500);
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("translate-btn").addEventListener("click", translate);

  const audio = document.getElementById("bg-audio");
  audio.play().catch(e => console.log("Autoplay esti äänen:", e));

  document.getElementById("mute-button").addEventListener("click", () => {
    audio.muted = !audio.muted;
    document.getElementById("mute-button").innerText = audio.muted ? "🔇 Звук вкл." : "🔈 Звук выкл.";
  });
});

const flagImages = [
  'ddr_flag.png',
  'ddr_emblem.png',
  'ussr_flag.png',
  'North_Korea_Flag.png'
];

function showRandomFlag() {
  const img = document.createElement('img');
  img.src = flagImages[Math.floor(Math.random() * flagImages.length)];

  const positions = [
    { top: '10px', left: '10px' },
    { bottom: '10px', left: '10px' },
    { top: '10px', right: '10px' },
    { bottom: '10px', right: '10px' }
  ];
  const pos = positions[Math.floor(Math.random() * positions.length)];
  Object.assign(img.style, pos);

  document.getElementById('flags-container').appendChild(img);
  setTimeout(() => {
    img.style.opacity = 1;
  }, 100);

  setTimeout(() => {
    img.style.opacity = 0;
    setTimeout(() => {
      img.remove();
    }, 1000);
  }, 3000);
}

setInterval(showRandomFlag, 6000);
