
(function () {
  //showing time 
  function showtime(date) {
    var hrs = String(date.getHours()).padStart(2, '0');
    var mins = String(date.getMinutes()).padStart(2, '0');
    var secs = String(date.getSeconds()).padStart(2, '0');
    return hrs + ':' + mins + ':' + secs;
  }

  
  function clockstart(clockElem) {
    if (!clockElem) return;
    function update() {
      clockElem.textContent = showtime(new Date());
    }
    update();
    return setInterval(update, 1000);
  }

  //typing effect
  function typing(elem, message, charDelay, charLimit) {
    if (!elem || !message) return;
    var idx = 0;
    var max = typeof charLimit === 'number' ? Math.min(charLimit, message.length) : message.length;
    elem.textContent = '';
    var timer = setInterval(function () {
      elem.textContent += message.charAt(idx);
      idx += 1;
      if (idx >= max) clearInterval(timer);
    }, charDelay || 80);
    return timer;
  }

  //initializing functions
  function init() {
    var clockElem = document.getElementById('digital-clock');
    var twElem = document.getElementById('welcome-typewriter');

    
    clockstart(clockElem);

    //the actual message to be typed
    var msg = twElem ? twElem.getAttribute('data-message') : '';
    if (!msg) msg = 'Welcome to Group GJ — exploring web development together.';

    
    typing(twElem, msg, 70, 80);
  }

  // Run initializer (script expected to be loaded with `defer`)
  init();
})();
