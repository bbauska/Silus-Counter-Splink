/* /js/scripts.js in github Silus-Counter-Splink making silus-counter-splink.bauska.org */
let counter = 5000+6200;
/* 5,000 Sep 18, 2026 Friday night 
  + 6,200 Dec 23, 2026 
  all times are approximate. */

function count() {
  counter++;
  givenNumber = counter;
  output = givenNumber.toLocaleString('en-US'); 
  document.getElementById('number').innerHTML = output;
}

document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('clicker').onclick = count;
})
