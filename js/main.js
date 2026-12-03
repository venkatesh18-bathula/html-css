'use strict';

/**
 * Replace an image that failed to load with its alt text (or remove it when
 * it is decorative), so missing remote images do not leave broken-image icons.
 */
function replaceBrokenImage(img) {
  if (img.alt) {
    const fallback = document.createElement('span');
    fallback.className = 'img-fallback';
    fallback.textContent = img.alt;
    img.replaceWith(fallback);
  } else {
    img.remove();
  }
}

function setUpImageFallbacks() {
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      replaceBrokenImage(img);
    } else {
      img.addEventListener('error', () => replaceBrokenImage(img), { once: true });
    }
  });
}

/** "Start Now" / "Ask for free demo" / "Send Message" open the contact form dialog. */
function setUpContactDialog() {
  const dialog = document.getElementById('contact-dialog');
  if (!dialog) return;

  document.querySelectorAll('[data-open-contact]').forEach((button) => {
    button.addEventListener('click', () => dialog.showModal());
  });

  dialog.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());

  // Clicking the dark backdrop (outside the dialog box) closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

/** Floating phone button that shows / hides the phone number. */
function setUpCallWidget() {
  const toggle = document.querySelector('.call-toggle');
  const popup = document.getElementById('call-popup');
  if (!toggle || !popup) return;

  const setOpen = (open) => {
    popup.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(popup.hidden));

  document.addEventListener('click', (event) => {
    if (!toggle.contains(event.target) && !popup.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setOpen(false);
    }
  });
}

setUpImageFallbacks();
setUpContactDialog();
setUpCallWidget();
