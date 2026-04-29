// alert("js is runing");


// CHAPTER : 41 TO 48;

// Question 1

// let link = document.getElementById("myclick");

// link.addEventListener("click", function(Event){
//     // event.preventDefault(); 
//     alert("Link click ho gaya!");
// });

// Question 2

// function showAlert (mobileName){
//     alert("Thanks for purchasing " + mobileName + " from us!")
// };

// Question 3

function deleteRow(btn) {
            let row = btn.parentNode.parentNode;
            row.parentNode.removeChild(row);
        }