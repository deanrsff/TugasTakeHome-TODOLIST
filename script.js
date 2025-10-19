const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftarKegiatan");

form.addEventListener("submit", function(event){
    event.preventDefault();
    console.log(input.value);

    if (input.value.trim() === "") {
        errorMessage.textContent = "Tolong di isi terlebih dahulu";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return;

    } else {
        const li = document.createElement("li");
        li.textContent = input.value;

        const tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        li.append(tombolHapus);

        tombolHapus.addEventListener("click", function(){
            li.remove();
        });

        errorMessage.textContent = "";

        li.addEventListener("click", function() {
            li.classList.toggle("selesai");
        });

        list.append(li);
        input.value = "";
    }
    
});