let akw = [
    'D4RK778',
    'GitHub',
    'HTML',
    'JavaScript',
    'CSS',
    'Fire Jason',
    'Noli',
    'Roblox',
    'Limbus Company',
    'Tetris', 
    'Tetoris', 
    'The First Game on Space',
    'YouTube',
    'yt',
    'Kasane Teto'
]

const rb = document.querySelector(".idk");
const ib = document.getElementById("epicscript");

ib.onkeyup = function(){
    let result = [];
    let input = ib.value;
    if (input.length){
        result = akw.filter((keyword)=>{
            return keyword.toLowerCase().includes(input.toLowerCase());
        });
        console.log(result);
    }
    display(result);

    if (!result.length){
        rb.innerHTML = '';
    }
}

function display(result){
    const content = result.map((list)=>{
        return "<li onclick=selectInput(this)>" + list + "</li>";
    });

    rb.innerHTML = "<ul>" + content.join('') + "</ul>";
}

function selectInput(list) {
    ib.value = list.innerHTML;
    rb.innerHTML = '';
}

function go() {
    let search = ib.value;
    window.location.href = "index.html?search=" + encodeURIComponent(search);
}