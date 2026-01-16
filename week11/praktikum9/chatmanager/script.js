function kirim(){
    let inp = document.getElementById("input-text");
    let isi = inp.value;
    if(isi.trim() === "") return;

    let pesanBox = document.getElementById("pesan");
    
    pesanBox.innerHTML += isi + "<br>";
    inp.value = "";
}