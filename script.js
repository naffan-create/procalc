let layarUtama = "";
let layarAtas = "";

const elCurrent = document.getElementById("current");
const elHistory = document.getElementById("history");
const elInputX = document.getElementById("x-val");

function updateLayar() {
    elCurrent.innerText = layarUtama || "0";
    elHistory.innerText = layarAtas;
}

function bersihkanLayar() {
    layarUtama = ""; layarAtas = ""; updateLayar();
}

function hapusSatu() {
    layarUtama = layarUtama.slice(0, -1); updateLayar();
}

function pencetAngka(karakter) {
    layarUtama += karakter; updateLayar();
}

function pencetSci(fungsi) {
    layarUtama += fungsi; updateLayar();
}

function hitungHasil() {
    if (!layarUtama) return;
    
    layarAtas = layarUtama + " =";
    

    let nilaiX = elInputX.value;
    if (nilaiX === "") nilaiX = "0"; 
    
    try {

        let rumus = layarUtama
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/\^/g, '**')          
            .replace(/√\(/g, 'Math.sqrt(') 
            .replace(/sin\(/g, 'Math.sin(')
            .replace(/cos\(/g, 'Math.cos(')
            .replace(/tan\(/g, 'Math.tan(')
            .replace(/log\(/g, 'Math.log10(')

            .replace(/(\d)x/g, '$1*(' + nilaiX + ')') 

            .replace(/x/g, '(' + nilaiX + ')');      
        
        let hasil = eval(rumus);
        

        if (hasil % 1 !== 0) hasil = parseFloat(hasil.toFixed(8));
        
        layarUtama = hasil.toString();
    } catch (error) {

        layarUtama = "Error"; 
    }
    updateLayar();
}