

const output = document.getElementById("display")

document.getElementById("buttons").addEventListener("click", function(event){
    output.innerText += event.target.innerText;
})


document.getElementById("calculate").addEventListener("click", function(event){
    event.stopPropagation();

     try {
        output.innerText = eval(output.innerText);
    } catch (e) {
        output.innerText = "Error";
    }
})

