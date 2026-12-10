// The bookmarklet needs a javascript: URL, which the CSP blocks inline in the HTML.
// It is set here and is never run on this page: clicking it here only shows a hint.
// El marcador necesita una URL javascript:, que la CSP no permite escribir en el HTML.
// Se pone aquí y nunca se ejecuta en esta página: al pulsarlo aquí solo sale un aviso.

const CSS_URL = "https://cdn.jsdelivr.net/gh/jbalaguersalas/The-last-Push-ByJavier@main/javier.css";
const BOOKMARK_SCHEME = ["java", "script:"].join(""); // a bookmarklet is only text here / aquí es solo texto
const BOOKMARKLET = `${BOOKMARK_SCHEME}(()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='${CSS_URL}';document.head.appendChild(l)})()`;

const link = document.getElementById("bookmarklet");
link.setAttribute("href", BOOKMARKLET);
link.addEventListener("click", (event) => {
  event.preventDefault();
  link.textContent = "↗ Drag me to your bookmarks / Arrástrame a tus marcadores";
});
