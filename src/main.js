import katex from 'katex';
import './Katex.layer.css';
import styles from './App.module.css';
import './global.css';

const examples = [
  {
    title: 'Euler identity',
    latex: 'e^{i\\pi} + 1 = 0',
  },
  {
    title: 'Quadratic formula',
    latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
  },
  {
    title: 'Gaussian integral',
    latex: '\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}',
  },
  {
    title: 'Binomial theorem',
    latex: '(x + y)^n = \\sum_{k=0}^{n} {n \\choose k} x^{n-k}y^k',
  },
];

document.querySelector('#app').innerHTML = `
  <section class="${styles.shell}">
    <div class="${styles.hero}">
      <p class="${styles.eyebrow}">KaTeX + CSS Modules</p>
      <h1 class="${styles.title}">Fast math rendering in a tiny web app.</h1>
      <p class="${styles.intro}">
        KaTeX renders TeX expressions synchronously and ships with its own styles.
        This demo bundles KaTeX with Vite and keeps app styling scoped with CSS Modules.
      </p>
      <div class="${styles.grid}">
        ${examples
          .map(
            (example, index) => `
              <article class="${styles.card}">
                <h2>${example.title}</h2>
                <div class="${styles.math}" id="math-${index}"></div>
              </article>
            `,
          )
          .join('')}
      </div>
      <p class="${styles.note}">
        Edit <code>src/main.js</code> to change the LaTeX expressions and
        <code>src/App.module.css</code> to adjust the scoped component styles.
      </p>
    </div>
  </section>
`;

examples.forEach((example, index) => {
  katex.render(example.latex, document.querySelector(`#math-${index}`), {
    displayMode: true,
    throwOnError: false,
  });
});
