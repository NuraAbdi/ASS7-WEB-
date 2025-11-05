document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("myForm");
  const successBox = document.getElementById("successBox");
  const resetButton = document.getElementById("resetButton");

  // универсальная функция показать сообщение
  function showSuccess(message = "Message sent successfully!", duration = 3000) {
    successBox.querySelector('.success-text').textContent = `✅ ${message}`;
    successBox.classList.add('show');

0    // стилизованный console.log (полезно при отладке)
    console.log(
      "%c " + message + " ",
      "background: #1b3f1b; color: #dff7df; padding:6px 10px; border-radius:6px; font-weight:700;"
    );

    // автоматически скрыть через duration
    clearTimeout(showSuccess._hideTimer);
    showSuccess._hideTimer = setTimeout(() => {
      successBox.classList.remove('show');
    }, duration);
  }

  // Пример onSuccess для использования в форме
  function onSuccess() {
    showSuccess("Message sent successfully!", 3500);
    form.reset();
  }

  // Привязка формы (пример fetch уже у тебя есть — просто вызывай onSuccess при успехе)
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    // ...сбор данных и fetch
    try {
      // пример fetch (оставь свой URL)
      const payload = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        branch: document.getElementById("branch").value,
        message: document.getElementById("message").value
      };
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Network error");
      onSuccess(); // если всё ок
    } catch (err) {
      showSuccess("Failed to send!", 3500);
      console.error(err);
    }
  });

  // Reset скрывает сообщение и очищает форму
  resetButton.addEventListener("click", (e) => {
    e.preventDefault();
    form.reset();
    successBox.classList.remove('show');
    clearTimeout(showSuccess._hideTimer);
  });
});




// ================== SIDEBAR TOGGLE ==================
(function() {
  const burger = document.getElementById('burger');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const closeBtn = document.getElementById('closeSidebar');
  const sideLinks = sidebar.querySelectorAll('a');

  function open() {
    sidebar.classList.add('visible');
    overlay.classList.add('visible');
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    sidebar.setAttribute('aria-hidden', 'false');
  }

  function close() {
    sidebar.classList.remove('visible');
    overlay.classList.remove('visible');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    sidebar.setAttribute('aria-hidden', 'true');
  }

  burger.addEventListener('click', function(e) {
    e.stopPropagation();
    const isOpen = sidebar.classList.contains('visible');
    if (isOpen) close(); else open();
  });

  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  sideLinks.forEach(a => a.addEventListener('click', close));

  // Close on ESC
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') close();
  });

  // ===== Keyboard navigation inside sidebar (↑ ↓) =====
  sidebar.addEventListener('keydown', function(e) {
    const links = Array.from(sidebar.querySelectorAll('a'));
    const current = document.activeElement;
    let index = links.indexOf(current);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      index = (index + 1) % links.length;
      links[index].focus();
      animateFocus(links[index]);
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      index = (index - 1 + links.length) % links.length;
      links[index].focus();
      animateFocus(links[index]);
    }

    if (e.key === 'Enter' && current.tagName === 'A') {
      current.click();
    }
  });
})();


// ================== DESKTOP MENU KEYBOARD NAVIGATION ==================
document.addEventListener('keydown', function(e) {
  const menuLinks = Array.from(document.querySelectorAll('.menu_links a'));
  const activeElement = document.activeElement;

  // === Если пользователь нажал Tab впервые (фокус не в меню) ===
  if (e.key === 'Tab' && !menuLinks.includes(activeElement)) {
    e.preventDefault();
    // Переносим фокус на первый пункт меню (например, Home)
    menuLinks[0].focus();
    animateFocus(menuLinks[0]);
    return;
  }

  // === Если фокус уже внутри меню ===
  if (menuLinks.includes(activeElement)) {
    let index = menuLinks.indexOf(activeElement);

    // --- Перемещение стрелками ---
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      index = (index + 1) % menuLinks.length;
      menuLinks[index].focus();
      animateFocus(menuLinks[index]);
    }

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      index = (index - 1 + menuLinks.length) % menuLinks.length;
      menuLinks[index].focus();
      animateFocus(menuLinks[index]);
    }

    // --- ENTER активирует ссылку ---
    if (e.key === 'Enter' && activeElement.tagName === 'A') {
      activeElement.click();
    }

    // --- Tab циклично перемещается по меню ---
    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) {
        // Shift + Tab — назад
        index = (index - 1 + menuLinks.length) % menuLinks.length;
      } else {
        // Tab — вперёд
        index = (index + 1) % menuLinks.length;
      }
      menuLinks[index].focus();
      animateFocus(menuLinks[index]);
    }
  }
});



// ================== DESKTOP MENU KEYBOARD NAVIGATION ==================
document.addEventListener('keydown', function(e) {
  const menuLinks = Array.from(document.querySelectorAll('.menu_links a'));
  const activeElement = document.activeElement;

  // === Если пользователь нажал Tab впервые (фокус не в меню) ===
  if (e.key === 'Tab' && !menuLinks.includes(activeElement)) {
    e.preventDefault();
    // Переносим фокус на первый пункт меню (например, Home)
    menuLinks[0].focus();
    animateFocus(menuLinks[0]);
    return;
  }

  // === Если фокус уже внутри меню ===
  if (menuLinks.includes(activeElement)) {
    let index = menuLinks.indexOf(activeElement);

    // --- Перемещение стрелками ---
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      index = (index + 1) % menuLinks.length;
      menuLinks[index].focus();
      animateFocus(menuLinks[index]);
    }

    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      index = (index - 1 + menuLinks.length) % menuLinks.length;
      menuLinks[index].focus();
      animateFocus(menuLinks[index]);
    }

    // --- ENTER активирует ссылку ---
    if (e.key === 'Enter' && activeElement.tagName === 'A') {
      activeElement.click();
    }

    // --- Tab циклично перемещается по меню ---
    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) {
        // Shift + Tab — назад
        index = (index - 1 + menuLinks.length) % menuLinks.length;
      } else {
        // Tab — вперёд
        index = (index + 1) % menuLinks.length;
      }
      menuLinks[index].focus();
      animateFocus(menuLinks[index]);
    }
  }
});




