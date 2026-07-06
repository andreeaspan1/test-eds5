export default function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-halfimage-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          // picture is the only content in the column -> image column
          picWrapper.classList.add('columns-halfimage-img-col');
        }
      }
    });
  });

  // Group the CTA buttons in each copy column into a single horizontal row and
  // style the 2nd+ button as the light/"white" variant to match the source.
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      if (col.classList.contains('columns-halfimage-img-col')) return;
      const buttonWrappers = [...col.querySelectorAll(':scope > .button-container')];
      if (buttonWrappers.length === 0) return;

      const ctas = document.createElement('div');
      ctas.className = 'columns-halfimage-ctas';
      buttonWrappers[0].before(ctas);
      buttonWrappers.forEach((wrapper, i) => {
        const btn = wrapper.querySelector('a.button');
        if (btn && i > 0) {
          btn.classList.add('secondary');
        }
        ctas.append(wrapper);
      });
    });
  });
}
