// Mobile menu and modal window logic.
// Both components are toggled with the `is-open` class (styles live in
// css/mobile-menu.css and css/modal.css) and are wired up via data-attributes.

(() => {
  const OPEN_CLASS = 'is-open';
  const NO_SCROLL_CLASS = 'no-scroll';
  const TABLET_MEDIA = window.matchMedia('(min-width: 768px)');

  const menu = document.querySelector('[data-menu]');
  const modal = document.querySelector('[data-modal]');
  const menuOpenBtn = document.querySelector('[data-menu-open]');
  const menuCloseBtn = document.querySelector('[data-menu-close]');
  const modalOpenBtns = document.querySelectorAll('[data-modal-open]');
  const modalCloseBtn = document.querySelector('[data-modal-close]');

  // The element that opened the active window, so focus can be restored.
  let lastFocused = null;

  // ---------- Page scroll lock ----------

  const lockScroll = () => {
    // Compensate for the vanished scrollbar so the layout does not jump.
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.classList.add(NO_SCROLL_CLASS);
  };

  const unlockScroll = () => {
    document.body.classList.remove(NO_SCROLL_CLASS);
    document.body.style.paddingRight = '';
  };

  // ---------- Generic open / close ----------

  const isOpen = (element) => element?.classList.contains(OPEN_CLASS);

  const openWindow = (element, trigger) => {
    if (!element || isOpen(element)) return;
    lastFocused = trigger ?? document.activeElement;
    element.classList.add(OPEN_CLASS);
    lockScroll();
    // Start reading from the top every time the window is opened.
    element.scrollTop = 0;
    element.querySelector('button, a[href], input, textarea')?.focus({
      preventScroll: true,
    });
  };

  const closeWindow = (element) => {
    if (!isOpen(element)) return;
    element.classList.remove(OPEN_CLASS);
    // Only release the page scroll when nothing else is open.
    if (!isOpen(menu) && !isOpen(modal)) unlockScroll();
    lastFocused?.focus({ preventScroll: true });
    lastFocused = null;
  };

  // ---------- Mobile menu ----------

  const openMenu = () => {
    openWindow(menu, menuOpenBtn);
    menuOpenBtn?.setAttribute('aria-expanded', 'true');
  };

  const closeMenu = () => {
    closeWindow(menu);
    menuOpenBtn?.setAttribute('aria-expanded', 'false');
  };

  menuOpenBtn?.addEventListener('click', openMenu);
  menuCloseBtn?.addEventListener('click', closeMenu);

  // Any link inside the menu (e.g. #portfolio) closes it, so the user
  // can see the section they navigated to.
  menu?.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  // If the viewport grows to tablet/desktop, the burger menu is hidden by CSS,
  // so make sure the page is not left scroll-locked.
  TABLET_MEDIA.addEventListener('change', (event) => {
    if (event.matches) closeMenu();
  });

  // ---------- Modal ----------

  const openModal = (event) => openWindow(modal, event.currentTarget);
  const closeModal = () => closeWindow(modal);

  modalOpenBtns.forEach((btn) => btn.addEventListener('click', openModal));
  modalCloseBtn?.addEventListener('click', closeModal);

  // Click on the dark backdrop (but not on the modal itself) closes it.
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  // ---------- Escape key ----------

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (isOpen(modal)) closeModal();
    else if (isOpen(menu)) closeMenu();
  });
})();
