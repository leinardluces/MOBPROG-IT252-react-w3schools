const resourceGroups = [
  { title: 'Design References', links: [
    ['MOBPROG Personal Profile on Figma', 'Design reference for the portfolio pages.', 'https://www.figma.com/design/o28gAI0J74IViwdBW36Mw9/MOBPROG---Personal-Profile?node-id=0-1&t=BAJdzvHv4K7S8giU-1'],
  ] },
  { title: 'Development References', links: [
    ['React', 'Components, hooks, lazy loading, and portals.', 'https://react.dev/'],
    ['React Router', 'Navigation across the four portfolio pages.', 'https://reactrouter.com/'],
    ['Vite', 'Development server and production build.', 'https://vite.dev/'],
    ['W3Schools React Tutorial', 'Class reference for JSX, ES6, and React fundamentals.', 'https://www.w3schools.com/react/'],
    ['MDN Web Docs', 'Reference for native dialogs and browser storage.', 'https://developer.mozilla.org/'],
    ['W3C HTML checker', 'Conformance checker for HTML.', 'https://validator.w3.org/nu/'],
    ['W3C CSS validator', 'Stylesheet validation.', 'https://jigsaw.w3.org/css-validator/'],
    ['ChatGPT', 'Assisted with React component implementation, responsive styling, and verification.', 'https://chatgpt.com/share/6b1a2cb4-0fd4-83ec-93cc-9ca15d224da4'],
  ] },
  { title: 'Typography and Asset Credits', links: [
    ['Goldman', 'Body typeface used on the portfolio.', 'https://fonts.google.com/specimen/Goldman'],
    ['Archivo', 'Display typeface used for headings and navigation.', 'https://fonts.google.com/specimen/Archivo'],
    ['Akira Expanded', 'Display font reference from the supplied assets, designed by Typologic.', 'https://creativemarket.com/typologic/4868098-Akira-Expanded'],
    ['Typologic on Behance', 'Designer portfolio listed in the Akira Expanded readme.', 'https://www.behance.net/typologic'],
    ['Ankokuzonji', 'Brush lettering reference from the supplied assets, credited to Ankoku Koubou.', 'http://www.ankokukoubou.com/'],
    ['Lexend Exa', 'Body typeface reference from the HTML prototype.', 'https://fonts.google.com/specimen/Lexend+Exa'],
    ['Ma Shan Zheng', 'Brush typeface reference from the HTML prototype.', 'https://fonts.google.com/specimen/Ma+Shan+Zheng'],
  ] },
];

export default function Resources() {
  return (
    <main id="main-content" className="resources container">
      <h1 className="page-title display">Resources</h1>
      <div className="resource-groups">
        {resourceGroups.map(({ title, links }, index) => (
          <details className="resource-group card" key={title} open={index === 0}>
            <summary><h2 className="display">{title}</h2></summary>
            <ul className="resources-list">
              {links.map(([name, description, url]) => (
                <li key={name} className="resource card">
                  <div><h3 className="display">{name}</h3><p>{description}</p></div>
                  <a className="display" href={url} aria-label={'Open ' + name}>Open ↗</a>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </main>
  );
}
