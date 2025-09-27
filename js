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

// Varsinainen "käännä"-toiminto
function translate() {
  const input = document.getElementById("input").value;
  const message = document.getElementById("message");
  const output = document.getElementById("output");

  message.innerText = "";
  output.innerText = "";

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
});


