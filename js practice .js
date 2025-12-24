function changeText(){
    document.getElementById("title").innerText="Text Changed Succes";
}
function changeColor(){
    document.getElementById("title").style.color="green";
}

let Students = [" Nandhu","Kaviya","Trishna","Karunya "];

let ul = document.getElementById("StudentList");

Students.forEach(function(name) {
    let li = document.createElement("li");
    li.innerText = name;
    ul.appendChild(li);

});