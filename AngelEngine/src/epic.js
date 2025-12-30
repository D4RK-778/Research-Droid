const fulano = [
  {
    keywords: ["github", "code", "repository"],
    title: "GitHub",
    body: "From your first line of code to final deployment, GitHub provides AI and automation tools to help you <br>build and ship better software faster. A Copilot chat ...",
    url: "https://github.com"
  },
  {
    keywords: ["github", "d4rk778"],
    title: "GitHub - D4RK778",
    body: "",
    url: "https://github.com/D4RK-778"
  },
  {
    keywords: ["javascript", "js"],
    title: "MDN JavaScript (pt-BR)",
    body: "27 de abr. de 2025 — JavaScript® (às vezes abreviado para JS) é uma linguagem leve, interpretada e <br>baseada em objetos com funções de primeira classe, ...",
    url: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript"
  },
  {
    keywords: ["html"],
    title: "W3Schools HTML",
    body: "Well organized and easy to understand Web building tutorials with lots of examples of how to use HTML, <br>CSS, JavaScript, SQL, Python, PHP, Bootstrap, Java, ...",
    url: "https://www.w3schools.com/html"
  },
  {
    keywords: ["limbus company", "steam", "game", "games"],
    title: "Steam - Limbus Company",
    body: "As the Executive Manager of Limbus Company, lead your group of twelve Sinners, <br>venture into the buried facilities of Lobotomy Corporation, and lay claim on ...",
    url: "https://store.steampowered.com/app/1973530/Limbus_Company"
  },
  {
    keywords: ["limbus company", "steam", "game", "games"],
    title: "Steam",
    body: "Steam is the ultimate destination for playing, discussing, and creating games.",
    url: "https://store.steampowered.com"
  },
  {
    keywords: ["JavaScript", "js", "HTML", "CSS", "web"],
    title: "YouTube - Bro Code",
    body: "Web Development Courses 🗺️ · Learn to code with web design · HTML & CSS Full Course for free · <br>JavaScript Full Course for free · React Full Course for free ⚛️.",
    url: "https://www.youtube.com/@BroCodez"
  },
  {
    keywords: ["Fire Jason", "ki ki ma ma", "Jason", "YouTube", "YoTube", "yt", "you", "tube"],
    title: "YouTube - FIRE JASON with lyrics BUT with google images",
    body: "ORIGINAL SONG MADE BY ANDROMEDA455 AND NOT BY ME but the video idea is by me :D sub to <br>andromeda455 he makes cool content.",
    url: "https://www.youtube.com/watch?v=hF7fGelkobk&list=RDhF7fGelkobk&start_radio=1"
  },
  {
    keywords: ["YouTube", "YoTube", "yt", "you", "tube"],
    title: "YouTube",
    body: "Share your videos with friends, family, and the world.",
    url: "https://www.youtube.com"
  },
  {
    keywords: ["Tetris", "Tetoris", "The First Game on Space"],
    title: "Tetris",
    body: "The Tetris® brand is one of the leading and most distinctive video game brands and franchises in the <br>world.",
    url: "https://play.tetris.com"
  },
  {
    keywords: ["Tetris", "Tetoris", "The First Game on Space", "Kasane Teto"],
    title: "YouTube - Tetoris テトリス / 重音テトSV",
    body: "テトリス / 重音テトSV",
    url: "https://www.youtube.com/watch?v=Soy4jGPHr3g"
  }
];


const params = new URLSearchParams(window.location.search);
const search = params.get("search");

console.log(search);
const ib = document.getElementById("kikimama");
ib.value = search;
const rb = document.querySelector(".Results");

function back() {
    window.location.href = "site.html";
}
function nah(hu) {
  return hu.keywords.some(keyword => keyword.toLowerCase().includes(search.toLowerCase()));
}
const noideia = fulano.filter(nah);

console.log(noideia);
displayit(noideia)

function displayit(result) {
  const content = result.map((list)=>{
        return "<li>" + list.title + "<br>" + "<a href=" + list.url + ">" + list.url + "</a>" + "<br>"+ list.body + "</li>";
    });

    rb.innerHTML = "<ul>" + content.join('') + "</ul>";
}