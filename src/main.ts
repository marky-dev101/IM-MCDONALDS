import { renderLogin } from "./login";

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  renderLogin(app);
}