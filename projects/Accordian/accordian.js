const accordiansBars = document.querySelectorAll('.accordian_bar');
const accordiansItems = document.querySelectorAll('.accordian_item');
console.log(accordiansItems);

hideAllAccordianDropdowns();

accordiansBars.forEach((bar) => {
  bar.addEventListener('click', (e) => { 
    const item =  bar.closest('.accordian_item');
    const isActive = item.classList.contains('active');

    hideAllAccordianDropdowns()
    if(! isActive) {
      item.classList.add('active');
    }
  });
});

function hideAllAccordianDropdowns() {
  accordiansItems.forEach((el) => {
      el.classList.remove('active');
  });
}