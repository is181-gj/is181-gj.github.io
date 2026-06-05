(function () {

    
    document.addEventListener('DOMContentLoaded',initpage);
    function initpage(){
        hero();
        inject_styles();
        themebutton();
    }
    function inject_styles(){
        var style=document.createElement('style');
        style.textContent=`body.dark-mode { background-color: #121212; color: #f1f1f1; }
            body.dark-mode a { color: #7dd3fc; }
            body.dark-mode .navbar { background-color: #1f2937 !important; }
            body.dark-mode table, body.dark-mode th, body.dark-mode td { border-color: #9ca3af; }
            #theme, #scrollTopButton { position: fixed; right: 20px; padding: 10px 14px; border: none; border-radius: 24px; background: #2563eb; color: white; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
            #theme { top: 100px; z-index: 1000; }`;
            document.head.appendChild(style);}
function hero(){
    var aboutsection=document.querySelector('#about');

    var heroBanner=document.createElement('section');
    heroBanner.id='heroBanner';

    var title=document.createElement('h1');
    title.innerHTML='<span id="typewriterText"></span>';
    heroBanner.appendChild(title);

    var clockpart=document.createElement('p');
    clockpart.id="clock";
    heroBanner.appendChild(clockpart);

    // insert the hero banner safely; fall back to body if #about is missing
    if (aboutsection && aboutsection.parentNode) {
        aboutsection.parentNode.insertBefore(heroBanner, aboutsection);
    } else {
        document.body.insertBefore(heroBanner, document.body.firstChild);
    }

    clockstart(clockpart);

    writethis("CyberMaster",document.getElementById("typewriterText"),120);

}

function clockstart(clockelement){

    if (!clockelement){
        return;
    }

    function update(){
        var now=new Date();
        var hrs=String(now.getHours()).padStart(2,'0');
        var mins=String(now.getMinutes()).padStart(2,'0');
        var seconds=String(now.getSeconds()).padStart(2,'0');
        clockelement.innerHTML=hrs+" : "+mins+" : "+seconds+"<br>"+now;


        
    }
    update();
    window.setInterval(update,1000);
}

function writethis(text, output, speed){
    if(!output){
        return;
    }

    var start=0;

    function single_char(){
        if(start<=text.length){
            output.textContent=text.slice(0,start);
            start +=1;
            window.setTimeout(single_char,speed);
        }
    }
    single_char();

}

function themebutton(){
    var button=document.createElement('button');
    button.id="theme";
    button.type="button";
    button.textContent="Dark Mode";
    button.addEventListener('click',switch_theme);
}

function switch_theme(){
    var body=document.body;
    var button=document.getElementById('theme');

    if (body.classList.contains('dark-mode')) {
            button.textContent = 'Disable Dark Mode';
        } else {
            button.textContent = 'Enable Dark Mode';
        }
        
}

})();