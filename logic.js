const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");//all buttons
let expression = "";
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.innerText;
        if (value === "=") {
            expression = eval(expression).toString();
            display.innerText = expression;
        }
        else if (value === "RESET") {
            expression = "";
            display.innerText = "0";
        }
        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            if (expression === "") {
                display.innerText = "0";
            } else {
                display.innerText = expression;
            }
        }
        else {
            expression += value;
            display.innerText = expression;
        }
    });
});
let th=1;
const theme=document.getElementById("themetg");
theme.addEventListener("click",()=>{
    th++;
    if(th>3){
        th=1;
    }
    applyTheme(th);
});
let tharr = [

{
    tgeq:"bg-red-600 shadow-red-900 hover:bg-red-400",
    
    btn:`bg-gray-200 shadow-md shadow-gray-500/50
    text-slate-800 hover:bg-white
    h-16 sm:h-auto
    text-4xl sm:text-2xl
    rounded-lg sm:rounded-md`,

    out:"bg-slate-950 text-white",

    body:"bg-slate-800",

    btndv:"bg-slate-900",

    txt:"text-white",

    dr:`bg-slate-700 shadow-md shadow-slate-500
    text-white hover:bg-slate-500
    h-16 sm:h-auto
    rounded-lg sm:rounded-md`
},

{
    tgeq:"bg-orange-700 hover:bg-orange-500 shadow-orange-800",

    btn:`bg-gray-200 shadow-md shadow-gray-500/50
    text-gray-900 hover:bg-white
    h-16 sm:h-auto
    text-4xl sm:text-2xl
    rounded-lg sm:rounded-md`,

    out:"bg-gray-100 text-gray-900",

    body:"bg-gray-200",

    btndv:"bg-gray-300",

    txt:"text-gray-900",

    dr:`bg-blue-500 text-white shadow-md shadow-blue-600
    hover:bg-blue-300
    h-16 sm:h-auto
    rounded-lg sm:rounded-md`
},

{
    tgeq:"bg-cyan-500 shadow-cyan-400 text-blue-900 hover:bg-cyan-300",

    btn:`bg-purple-800 text-yellow-300 shadow-md shadow-purple-400
    hover:bg-purple-600
    h-16 sm:h-auto
    text-4xl sm:text-2xl
    rounded-lg sm:rounded-md`,

    out:"bg-purple-900 text-yellow-300",

    body:"bg-purple-950",

    btndv:"bg-purple-900",

    txt:"text-yellow-300",

    dr:`bg-purple-700 text-yellow-300 hover:bg-purple-500
    shadow-md shadow-purple-800
    h-16 sm:h-auto
    rounded-lg sm:rounded-md`
}

];
const body=document.body;
const eqbtn=document.getElementById("eqbtn");//equal button
const tg=document.getElementById("tg");//toggle circle
const tgbg=document.getElementById("tgbg");//toggle background
const del=document.getElementById("del");//del btn
const reset=document.getElementById("res");//reset btn
const txt=document.getElementById("txt");//1st div text (top line)
const btndv=document.getElementById("btns");//button div

function applyTheme(index) {
    let theme = tharr[index - 1];
    // BODY
    body.className =
    `${theme.body} min-h-screen flex justify-center items-center`;
    // DISPLAY
    display.className =
    `${theme.out} text-5xl mb-3 h-24 py-6 pr-4 font-bold rounded-lg text-right`;
    // BUTTON DIV
    btndv.className =
    `grid grid-cols-4 gap-5 px-5 py-4 rounded-md p-2 ${theme.btndv}`;
    // TOP TEXT
    txt.className = `flex justify-between mb-4 ${theme.txt}`;
    // DEL + RESET
    del.className =
    `${theme.dr} shadow-sm active:shadow-lg cursor-pointer rounded-md font-bold py-1 px-2 btn`;
    reset.className =
    `${theme.dr} shadow-sm active:shadow-lg cursor-pointer rounded-md text-white font-bold col-span-2 py-2 px-7 btn`;
    // EQUAL BUTTON
    eqbtn.className =
    `${theme.tgeq} shadow-sm active:shadow-lg cursor-pointer col-span-2 pb-1 rounded-md text-2xl font-bold px-2 btn`;
    // TOGGLE CIRCLE
    tg.className =
    `${theme.tgeq} w-4 h-4 rounded-full cursor-pointer`;
    // TOGGLE BG
    tgbg.className =
    `${theme.btndv} w-16 h-6 rounded-full flex items-center px-1`;
    // NORMAL BUTTONS
    buttons.forEach((button) => {
        if (
            button.innerText !== "=" &&
            button.innerText !== "DEL" &&
            button.innerText !== "RESET"
        ) {
            button.className =
            `${theme.btn} shadow-sm active:shadow-lg cursor-pointer rounded-md font-bold py-1 text-2xl btn`;
        }
    });
    // TOGGLE POSITION
    if (index === 1) {
        tgbg.classList.remove("justify-center", "justify-end");
        tgbg.classList.add("justify-start");
    }
    else if (index === 2) {
        tgbg.classList.remove("justify-start", "justify-end");
        tgbg.classList.add("justify-center");
    }
    else {
        tgbg.classList.remove("justify-start", "justify-center");
        tgbg.classList.add("justify-end");
    }
}