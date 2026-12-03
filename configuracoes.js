// Fonte única da configuração interna do aplicativo.
const realPhase = window.DotasEnvironment?.phase === "development" ? "development" : "production";
let previewProduction = false;
if(realPhase === "development"){try{previewProduction=sessionStorage.getItem("dotas.base.preview")==="production"}catch{}}
window.DotasPreview = Object.freeze({
 set(mode) {
  if(realPhase !== "development" || !["development","production"].includes(mode)) return false;
  try {
   if(mode === "production") sessionStorage.setItem("dotas.base.preview","production");
   else sessionStorage.removeItem("dotas.base.preview");
  } catch { return false; }
  const url = new URL(location.href);
  url.hash = mode === "production" ? "#publico/landing" : "#desenvolvimento";
  history.replaceState(history.state,"",url.href);
  location.reload();
  return true;
 }
});
window.DotasConfig = Object.freeze({
  "name": "Dotas Sistema Base",
  "subtitle": "Plataforma modular",
  "version": "1.0.374",
  "storageNamespace": "dotas.base",
  "defaultTheme": "light",
  "profiles": [
    {
      "id": "usuario",
      "title": "Usuário",
      "icon": "users"
    },
    {
      "id": "operacao",
      "title": "Operação",
      "icon": "box"
    },
    {
      "id": "gestao",
      "title": "Gestão",
      "icon": "route"
    },
    {
      "id": "administracao",
      "title": "Administração",
      "icon": "settings",
      "admin": true
    }
  ],
  "authentication": {
    "mode": "demo",
    "enforced": false
  },
  "realPhase": realPhase,
  "previewProduction": previewProduction,
  "phase": realPhase === "development" && !previewProduction ? "development" : "production",
  "publicPages": [
    {
      "id": "landing",
      "title": "Landing page",
      "icon": "screen"
    },
    {
      "id": "login",
      "title": "Login",
      "icon": "users"
    },
    {
      "id": "cadastro",
      "title": "Cadastro",
      "icon": "users"
    }
  ]
});
