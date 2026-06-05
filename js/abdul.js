//select all skills items
const skills=document.querySelectorAll(".skill-item");
//loop through each skill item
skills.forEach(skill=>{
    //add click event to each skill
        skill.addEventListener("click",()=>{
            //select the details paragraph inside the clicked skill
            const details=skill.querySelector(".skill-details");
            //show or hide the details
            details.classList.toggle("hidden");
        }
            
        )
    }
)



//variable to terack sorting direction
let ascending=true;
//function is called when button is clicked
function sortTable(){

//gets the table
    const table=document.getElementById("eduTable");
    //gets all rows except the header row
    const rows=Arrays.from(table.rows).slice(1);
    //sort rows by year
    rows.sort((a,b) => {
        //gets year from the first column
        const yearA =parseInt(a.cells[0].textcontent);
        //gets year from the first column
        const yearB =parseInt(b.cells[0].textcontent);
        //ascending or descending order
        return ascending? yearA-yearB:yearB-yearA;
 });
//put sorted rows back into table
rows.forEach(row=>table.appendChild(row));
//change sorting direction in next time 
ascending=!ascending;
}



//select the button
const btn=document.getElementById("readBtn");
//select hidden text
const extraText=document.getElementById("extraText");
//add click event
btn.addEventListener("click",()=>{
    //check if text is hidden
    if(extraText.style.display==="none"){
        //show extra text
        extraText.style.display="inline";
        //change the button text
        btn.textContent="Read less";

    }else{
        //hide extra test
        extraText.style.display="none";
        //change button text
        btn.textContent="Read more";
    }
 });



// select the image on page
 const image=document.querySelector(".gallery");
 //select lightbox container
 const lightbox=document.getElementById("lightbox");
 //select large image inside the lightbox
 const lightboxImg=document.getElementById("lightboxImg");
 //select close button
 const closeBtn=document.getElementById("closeBtn");
 //when image is clicked
 image.addEventListener("click",()=>{
    //show lightbox
lightbox.classList.remove("hidden");
//copy image source
lightboxImg.src=image.src;
 });
//when close button is clicked
 closeBtn.addEventListener("click",() =>{
    //hide lightbox
    lightbox.classList.add("hidden");
 });


//select top button
 const topBtn=document.getElementById("topBtn");
 //detect page scrolling
 window.addEventListener("scroll",()=>{
    //if user scrolls more tha 200px
    if(window.scrollY>200){
        //show button
        topBtn.style.display="block";

    }else{
        //hide button
        topBtn.style.display="none";
    }
 });
 //when button is clicked
 topBtn.addEventListener("click",()=>{
    //smooth scroll to top
    window.scrollTo({
        top:0,
        behaviour:"smooth"
    });
 });



//select the theme button 
 const themeBtn=document.getElementById("themeBtn");
 //add click event
 themeBtn.addEventListener("click",()=>{
    //add or remove dark mode class
    document.body.classList.toggle("dark-mode");
    //check current mode 
    if(document.body.classList.contains("dark-mode")){
        //change button text
        themeBtn.textContent="Light Mode";

    }else{
        //change button text
        themeBtn.textContent="Dark Mode"
    }
 });







