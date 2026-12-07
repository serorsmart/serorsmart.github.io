
let menuOpen = false;

function togglemenu(){
  if (!menuOpen) { // open the menu
     $('#mobileNav').animate(
      {
        right:0
      }, 360, 'swing');
  }
  else { // close the menu
   $('#mobileNav').animate(
      {
        right:-300
      }, 360, 'swing');
  }
  menuOpen = !menuOpen;
} // togglemenu()

function restMobileNav() {
  // get the state of the #mobileNav
  let mobileNaveState = $('#mobileNav').css('visibility');
  if(mobileNaveState == 'hidden') {
    menuOpen = false;
    $('#mobileNav').css('right', '-300px');
  }
}

document.querySelector('.contactForm').addEventListener('submit', function(event) {
  event.preventDefault();
  document.getElementById('demoStatus').textContent = 'Demo complete! No information was sent.';
});
