(() => {
  const byId = id => document.getElementById(id);
  function toggle(selector, render) {
    const buttons = document.querySelectorAll(selector + ' .period button');
    buttons.forEach((button, i) => button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      render(i);
    });
  }
  // Each page carries only some of these widgets, so each is set up only where it exists.
  if (byId('total')) toggle('.dashboard', closed => {
    byId('total').textContent = closed ? 'S$10,800' : 'S$6,480';
    byId('change').textContent = closed ? '+8% vs January' : '−40% vs February';
    byId('partial').style.opacity = closed ? '.12' : '1';
    byId('insight').textContent = closed ? 'February revenue rose 8% over January. Both months are complete.' : 'March is still open. Switch to closed months to see how the picture changes.';
  });
  const preview = byId('preview');
  if (preview) {
    const web = preview.src, alt = preview.alt, description = byId('edition').textContent;
    toggle('.book', classic => {
      preview.src = classic ? 'images/apps/taler-swift.jpg' : web;
      preview.alt = classic ? 'TaleR Swift Classic story builder in Streamlit' : alt;
      byId('edition').textContent = classic ? 'I built the original in Python and Streamlit to test story prompts, illustration and narration in one place.' : description;
    });
  }
  function updateBill() {
    const cents = Number(byId('price').value), litres = Number(byId('litres').value);
    const dollars = n => 'S$' + n.toLocaleString('en-SG', {maximumFractionDigits:2});
    const delta = n => (n < 0 ? '−' : n > 0 ? '+' : '') + dollars(Math.abs(n));
    byId('unit').textContent = 'S$' + (cents/100).toFixed(2);
    byId('volume').textContent = litres + ' L';
    byId('bill').textContent = dollars(cents * litres / 100);
    byId('explain').textContent = delta((cents - 200)*5) + ' from price at 500 L, ' + delta((litres-500)*cents/100) + ' from usage at the new price.';
  }
  if (byId('price')) {
    byId('price').oninput = byId('litres').oninput = updateBill;
    updateBill();
  }
  function reveal() {
    const target = byId(location.hash.slice(1));
    const collection = target?.closest('.collection');
    if (collection) {
      collection.open = true;
      target.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', reveal);
  byId('try')?.addEventListener('click', () => {
    byId('lab').closest('.collection').open = true;
  }, true);
  reveal();
})();
