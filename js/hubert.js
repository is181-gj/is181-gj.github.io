let ascending = true;
//function to sort the table ascendingly or descendingly by year
const order= document.getElementById("b1");
order.addEventListener("click",function(){
    const table = document.getElementById("academ_table");
    const tbody=table.querySelector("tbody");
    const rows=Array.from(tbody.querySelectorAll("tr"));
    rows.sort((a,b)=>{
        const yearA=parseInt(a.cells[2].textContent);
        const yearB=parseInt(b.cells[2].textContent);
        if(ascending){
            return yearA-yearB;
        }
        else{
            return yearB-yearA;
        }
        });
        //rearrange each row in the table body according to the sorted order
        rows.forEach(row=>{
            tbody.appendChild(row);
        });
        document.getElementById("b1").textContent= ascending? "sort descending":"sort ascending";
        
        ascending=!ascending;
        
    });
    //This function is to toggle the unseen skill details when a skill is clicked

    const skills=document.querySelectorAll(".skills");
    skills.forEach(function(skill){
    skill.addEventListener("click",function(){
        const details=this.nextElementSibling;
        details.classList.toggle("hidden");

    });
});


    //This function shows less and more elaboration lines concerning my hobbies
    const hobbies=document.querySelectorAll(".hobbies");
    hobbies.forEach (function(hobby){
    hobby.addEventListener("click",function(){
        const details=this.previousElementSibling;
        details.classList.toggle("collapsed");
        details.classList.toggle("expanded");
     if(details.classList.contains("expanded")){        
        hobby.textContent="Read less";
     }
     else{
        hobby.textContent="Read more";
     }
    });
});



//This function is to show the "Go Back to Top" button when the user scrolls down 200 pixels from the top of the document, and hide it when the user scrolls back up. When the button is clicked, it smoothly scrolls the user back to the top of the page.
window.onscroll = function() {

    if (document.documentElement.scrollTop > 200) {
        document.getElementById("topBtn").style.display = "block";
    }
    else {
        document.getElementById("topBtn").style.display = "none";
    }

};

//This function takes user back to home page when button is clicked
const topBtn = document.getElementById("topBtn");
topBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"

   
});
});

//This function allows user to switch between light or dark mode
const modeBtn = document.getElementById("mode");
modeBtn.addEventListener("click",function() {
    const body = document.body;
    body.classList.toggle("dark-mode");
    body.classList.toggle("light-mode");
});
//This function allows user to click on the image and view it in a larger size in a lightbox.
const img = document.querySelectorAll("img");
img.forEach(function(image) {
    image.addEventListener("click", function() {
        const lightbox = document.getElementById("lightbox");
        const largeImage = document.getElementById("Large");
        largeImage.src = image.src;
        lightbox.style.display = "block";
    });
});

//This function allows user to close the lightbox by clicking on the close button.
const close= document.getElementById("close");
close.addEventListener('click', function(){
    const lightbox = document.getElementById("lightbox");
    lightbox.style.display="none";

});
