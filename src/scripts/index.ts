document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle')
  const closeMenu = document.getElementById('close-menu')
  const mobileMenu = document.getElementById('mobile-menu')
  const body = document.body
  const currentYearElement = document.getElementById('current-year')

  if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear().toString()
  }

  let resizeDebounce: NodeJS.Timeout

  window.addEventListener('resize', () => {
    clearTimeout(resizeDebounce)

    resizeDebounce = setTimeout(() => {
      if (window.innerWidth >= 768) {
        if (mobileMenu.classList.contains('active')) {
          mobileMenu.classList.remove('active')
          body.style.overflow = ''
        }
      }
    }, 150)
  })

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('active')
      body.style.overflow = 'hidden'
    })
  }

  if (closeMenu) {
    closeMenu.addEventListener('click', () => {
      mobileMenu.classList.remove('active')
      body.style.overflow = ''
    })
  }

  const mobileLinks = document.querySelectorAll('.nav-mobile a')
  const mobileContactLink = document.querySelector(
    '.mobile-menu-footer a[href="#contact"]'
  )

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active')
      body.style.overflow = ''
    })
  })

  mobileContactLink.addEventListener('click', () => {
    mobileMenu.classList.remove('active')
    body.style.overflow = ''
  })

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in')
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  const animateElements = document.querySelectorAll(
    '.project-card, .skill-card, .service-card, .about-image, .contact-form-container'
  )
  animateElements.forEach((el) => {
    el.classList.add('animate-element')
    observer.observe(el)
  })

  const languagePicker = document.querySelectorAll(
    '.language-picker .select'
  ) as NodeListOf<HTMLSelectElement>

  languagePicker.forEach((select) => {
    select.addEventListener('change', () => {
      window.location.href = select.value
    })
  })
})
