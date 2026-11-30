// Mostra "Entrar" ou o nome do usuário no menu do site
import { getUser, logout, onAuthChange } from 'https://esm.sh/@netlify/identity@2.0.1';

const siteRoot = new URL('../../', import.meta.url);
const sitePath = (path) => new URL(path, siteRoot).pathname;

// Links de confirmação/recuperação enviados por e-mail apontam para a raiz do site:
// encaminha para a tela de login, que sabe tratá-los.
if (/(confirmation|recovery|invite|email_change)_token=|access_token=/.test(window.location.hash)) {
    window.location.replace(sitePath('entrar/') + window.location.hash);
}

const container = document.getElementById('nav-auth');

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function render(user) {
    if (!container) return;
    if (user) {
        const name = (user.name || user.email || '').split(' ')[0];
        container.innerHTML = `
            <a href="${sitePath('entrar/')}" class="nav-auth-user" title="Minha conta"><i class="fas fa-user-circle"></i> ${escapeHtml(name)}</a>
            <button type="button" class="nav-auth-btn" id="nav-logout"><i class="fas fa-sign-out-alt"></i> Sair</button>`;
        document.getElementById('nav-logout').addEventListener('click', async () => {
            try { await logout(); } catch { /* sessão local é limpa mesmo assim */ }
            render(null);
        });
    } else {
        container.innerHTML = `<a href="${sitePath('entrar/')}" class="nav-auth-btn"><i class="fas fa-sign-in-alt"></i> Entrar</a>`;
    }
}

getUser().then(render);
onAuthChange((_event, user) => render(user));
