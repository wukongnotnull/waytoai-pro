/* Page-owned select enhancement. The native select remains the state contract. */
(function () {
  'use strict';
  var select = document.getElementById('sort');
  var label = document.querySelector('label[for="sort"]');
  if (!select || !label) return;
  var picker = document.createElement('div');
  picker.className = 'sort-picker';
  picker.innerHTML = '<button type="button" id="sort-trigger" class="sort-trigger" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="sort-menu" aria-labelledby="sort-label sort-current"><span id="sort-current"></span><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button><ul id="sort-menu" class="sort-menu" role="listbox" aria-labelledby="sort-label" hidden></ul>';
  var trigger = picker.querySelector('button'), menu = picker.querySelector('ul');
  var current = picker.querySelector('#sort-current');
  var options = Array.from(select.options), items = [];
  var opened = false, active = select.selectedIndex, prefix = '', prefixTimer = 0;

  function clearPrefix() { clearTimeout(prefixTimer); prefix = ''; }
  function positionMenu() {
    var box = picker.getBoundingClientRect(), viewport = window.innerWidth;
    menu.style.maxWidth = Math.max(0, viewport - 24) + 'px';
    var width = menu.getBoundingClientRect().width;
    var left = Math.max(12, Math.min(viewport > 600 ? box.right - width : box.left, viewport - width - 12));
    menu.style.left = left - box.left + 'px'; menu.style.right = 'auto';
    menu.style.maxHeight = Math.max(0, Math.min(340, window.innerHeight - box.bottom - 20)) + 'px';
  }

  function markActive(index, scroll) {
    active = (index + options.length) % options.length;
    items.forEach(function (item, i) { item.classList.toggle('is-active', opened && i === active); });
    if (opened) trigger.setAttribute('aria-activedescendant', items[active].id);
    else trigger.removeAttribute('aria-activedescendant');
    if (scroll && items[active].scrollIntoView) items[active].scrollIntoView({ block: 'nearest' });
  }
  function sync() {
    current.textContent = options[select.selectedIndex].textContent;
    items.forEach(function (item, i) {
      item.querySelector('span').textContent = options[i].textContent;
      item.setAttribute('aria-selected', i === select.selectedIndex ? 'true' : 'false');
    });
    markActive(opened ? active : select.selectedIndex, false);
  }
  function close() {
    opened = false; menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    clearPrefix();
    sync();
  }
  function open() {
    opened = true; menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    positionMenu();
    markActive(select.selectedIndex, true);
  }
  function choose(index) {
    var changed = select.value !== options[index].value;
    select.value = options[index].value;
    close(); trigger.focus({ preventScroll: true });
    if (changed) select.dispatchEvent(new Event('change', { bubbles: true }));
  }
  options.forEach(function (option, index) {
    var item = document.createElement('li');
    item.id = 'sort-option-' + option.value;
    item.setAttribute('role', 'option');
    item.innerHTML = '<span></span><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    item.addEventListener('pointermove', function () { clearPrefix(); markActive(index, false); });
    item.addEventListener('pointerdown', function (event) { event.preventDefault(); });
    item.addEventListener('click', function () { choose(index); });
    items.push(item); menu.appendChild(item);
  });
  trigger.addEventListener('click', function () { if (opened) close(); else open(); });
  trigger.addEventListener('keydown', function (event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    var key = event.key;
    if (key === 'Tab') { close(); return; }
    if (['Enter', ' ', 'Escape', 'ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(key) < 0 && key.length !== 1) return;
    event.preventDefault(); event.stopPropagation();
    if (key === 'Escape') { close(); return; }
    if (key === 'Enter' || key === ' ') { if (opened) choose(active); else open(); return; }
    var wasOpen = opened;
    if (!opened) open();
    if (['Home', 'End', 'ArrowDown', 'ArrowUp'].indexOf(key) >= 0) clearPrefix();
    if (key === 'Home') return markActive(0, true);
    if (key === 'End') return markActive(items.length - 1, true);
    if (key === 'ArrowDown' || key === 'ArrowUp') return markActive(active + (wasOpen ? (key === 'ArrowDown' ? 1 : -1) : 0), true);
    clearTimeout(prefixTimer);
    prefix += key.toLocaleLowerCase();
    var query = Array.from(prefix).every(function (letter) { return letter === prefix[0]; }) ? prefix[0] : prefix;
    for (var offset = query.length > 1 ? 0 : 1; offset <= options.length; offset++) {
      var index = (active + offset) % options.length;
      if (options[index].textContent.trim().toLocaleLowerCase().indexOf(query) === 0) { markActive(index, true); break; }
    }
    prefixTimer = setTimeout(function () { prefix = ''; }, 700);
  });
  document.addEventListener('pointerdown', function (event) { if (!picker.contains(event.target)) close(); });
  document.addEventListener('focusin', function (event) { if (!picker.contains(event.target)) close(); });
  window.addEventListener('blur', close);
  window.addEventListener('popstate', close);
  window.addEventListener('resize', function () { if (opened) positionMenu(); });
  select.addEventListener('change', sync);
  select.insertAdjacentElement('afterend', picker);
  label.id = 'sort-label'; label.htmlFor = 'sort-trigger';
  select.hidden = true;
  sync();
  window.MP_SORT_MENU = { sync: sync };
})();
