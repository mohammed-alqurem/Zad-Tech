(function(){
  var buttons=document.querySelectorAll('.filter-btn');
  var cards=document.querySelectorAll('.design-card');
  buttons.forEach(function(btn){
    btn.addEventListener('click',function(){
      buttons.forEach(function(b){b.classList.remove('active')});
      btn.classList.add('active');
      var filter=btn.dataset.filter;
      cards.forEach(function(card){card.classList.toggle('hide',filter!== 'all'&&card.dataset.sector!==filter)});
    });
  });

  var toast=document.querySelector('.toast');
  var timer;
  document.querySelectorAll('.phone').forEach(function(phone){
    var count=0;
    phone.querySelectorAll('.product button').forEach(function(button){
      button.addEventListener('click',function(){
        count++;
        var name=button.closest('.product').querySelector('b').textContent;
        phone.querySelectorAll('.cart i').forEach(function(i){i.textContent=count});
        toast.textContent='أُضيف «'+name+'» إلى السلة ('+count+')';
        toast.classList.add('show');
        clearTimeout(timer);
        timer=setTimeout(function(){toast.classList.remove('show')},2200);
      });
    });
  });

  function route(){
    var about=location.hash==='#about';
    document.body.classList.toggle('about-open',about);
  }
  window.addEventListener('hashchange',route);
  route();
})();
