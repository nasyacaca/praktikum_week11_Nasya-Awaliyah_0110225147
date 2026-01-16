function tampilGambar(){
    let file = document.getElementById("pilihan").value;
    let img = document.getElementById("gambar");

    img.src = file;
    
    if(file !== ""){
        alert("Ini gambar: " + file);
    }
}