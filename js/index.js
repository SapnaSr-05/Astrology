 const toggler = document.querySelector('.navbar-toggler');
  const collapse = document.getElementById('navbarNavXL');

  // Listen for Bootstrap collapse events
  collapse.addEventListener('shown.bs.collapse', () => {
    document.body.classList.add('no-scroll');
  });

  collapse.addEventListener('hidden.bs.collapse', () => {
    document.body.classList.remove('no-scroll');
  });

  // Also close menu and restore scroll on link click
  document.querySelectorAll('#navbarNavXL .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const bsCollapse = bootstrap.Collapse.getInstance(collapse);
      if (bsCollapse) bsCollapse.hide();
      document.body.classList.remove('no-scroll');
    });
  });