// ---------- Navegação mobile ----------
var menuToggle = document.getElementById('menuToggle');
var mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav){
  menuToggle.addEventListener('click', function(){
    var isOpen = mainNav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  mainNav.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      mainNav.classList.remove('is-open');
      menuToggle.classList.remove('is-active');
      menuToggle.setAttribute('aria-expanded','false');
      document.body.style.overflow = '';
    });
  });
}

// fecha submenu ao clicar fora
document.addEventListener('click', function(e){
  document.querySelectorAll('.nav-dropdown[open]').forEach(function(d){
    if (!d.contains(e.target)) d.removeAttribute('open');
  });
});

// ---------- Revelação ao rolar ----------
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches){
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(function(el){ obs.observe(el); });
}

// ---------- Máscara simples de telefone BR ----------
document.querySelectorAll('input[type="tel"]').forEach(function(input){
  input.addEventListener('input', function(){
    var v = input.value.replace(/\D/g,'').slice(0,11);
    if (v.length > 10){
      v = v.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    } else if (v.length > 5){
      v = v.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else if (v.length > 2){
      v = v.replace(/(\d{2})(\d{0,5})/, '($1) $2');
    } else if (v.length > 0){
      v = v.replace(/(\d{0,2})/, '($1');
    }
    input.value = v;
  });
});

// ---------- Formulário de captação (protótipo — sem back-end) ----------
document.querySelectorAll('form[data-lead-form]').forEach(function(leadForm){
  var wrapId = leadForm.getAttribute('data-success-target');
  var formCard = leadForm.closest('.form-card');
  var formSuccess = wrapId ? document.getElementById(wrapId) : null;

  function fieldWrapper(el){
    return el.closest('.field') || el.closest('fieldset.field');
  }

  function validateField(el){
    var wrap = fieldWrapper(el);
    if (!wrap) return true;
    var group = wrap.matches('fieldset') ? wrap.querySelectorAll('input[required]') : [el];
    var valid = true;
    group.forEach(function(input){
      if (input.type === 'radio'){
        var name = input.name;
        var checked = wrap.querySelector('input[name="' + name + '"]:checked');
        if (!checked) valid = false;
      } else if (!input.checkValidity()){
        valid = false;
      }
    });
    wrap.classList.toggle('has-error', !valid);
    return valid;
  }

  leadForm.querySelectorAll('input').forEach(function(input){
    input.addEventListener('blur', function(){ validateField(input); });
    input.addEventListener('change', function(){ validateField(input); });
  });

  leadForm.addEventListener('submit', function(e){
    e.preventDefault();
    var requiredFields = leadForm.querySelectorAll('[required]');
    var firstInvalid = null;
    var allValid = true;
    requiredFields.forEach(function(input){
      var ok = validateField(input);
      if (!ok && !firstInvalid) firstInvalid = input;
      if (!ok) allValid = false;
    });
    if (!allValid){
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    if (formCard && formSuccess){
      formCard.hidden = true;
      formSuccess.hidden = false;
      formSuccess.focus();
    }
  });
});
