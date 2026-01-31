let arrays = ["cards1", "cards2", "cards3", "cards4", "cards5", "cards6", "cards7", "cards8", "cards9"];

const container = document.querySelectorAll(".main__container div");
console.log(arrays);    
for (let i = 0; i < arrays.length; i++) {
    container[i].innerHTML = arrays[i]
    container[i].addEventListener("click", function() {
        console.log(arrays[i])});
};