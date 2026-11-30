// Tela de login e cadastro do FacilitaPje (Netlify Identity)
import {
    login,
    signup,
    logout,
    getUser,
    handleAuthCallback,
    requestPasswordRecovery,
    updateUser,
    acceptInvite,
    AuthError,
    MissingIdentityError,
} from 'https://esm.sh/@netlify/identity@2.0.1';

const siteRoot = new URL('../../', import.meta.url);
const sitePath = (path) => new URL(path, siteRoot).pathname;

const views = ['login', 'signup', 'recover', 'reset', 'account'];
const tabs = document.getElementById('auth-tabs');
const messageBox = document.getElementById('auth-message');
let inviteToken = null;

function showView(name) {
    views.forEach((v) => {
        document.getElementById(`view-${v}`).hidden = v !== name;
    });
    tabs.hidden = !(name === 'login' || name === 'signup');
    tabs.querySelectorAll('.auth-tab').forEach((tab) => {
        const active = tab.dataset.view === name;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
    });
}

function showMessage(text, type = 'error') {
    messageBox.textContent = text;
    messageBox.className = `auth-message ${type}`;
    messageBox.hidden = false;
}

function clearMessage() {
    messageBox.hidden = true;
    messageBox.textContent = '';
}

function friendlyError(error, context) {
    if (error instanceof MissingIdentityError) {
        return 'O serviço de login ainda não está ativo neste site. Tente novamente mais tarde.';
    }
    if (error instanceof AuthError) {
        const msg = (error.message || '').toLowerCase();
        if (msg.includes('not confirmed')) {
            return 'Seu e-mail ainda não foi confirmado. Verifique sua caixa de entrada.';
        }
        if (msg.includes('already') || msg.includes('registered')) {
            return 'Já existe uma conta com este e-mail. Tente entrar ou recuperar a senha.';
        }
        switch (error.status) {
            case 400:
            case 401:
                return context === 'login' ? 'E-mail ou senha inválidos.' : 'Link inválido ou expirado.';
            case 403:
                return 'O cadastro está fechado no momento. Fale com o suporte.';
            case 404:
                return 'Usuário não encontrado.';
            case 422:
                return 'Dados inválidos. Verifique o e-mail e use uma senha com pelo menos 6 caracteres.';
            case 429:
                return 'Muitas tentativas. Aguarde alguns minutos e tente novamente.';
        }
    }
    return 'Não foi possível concluir a operação. Tente novamente.';
}

async function withLoading(form, fn) {
    const btn = form.querySelector('button[type="submit"]');
    const label = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Aguarde...';
    try {
        await fn();
    } finally {
        btn.disabled = false;
        btn.innerHTML = label;
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showAccount(user) {
    document.getElementById('account-name').textContent = user.name || user.email;
    document.getElementById('account-email').textContent = user.email || '';
    showView('account');
}

// Abas e links internos
tabs.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
        clearMessage();
        showView(tab.dataset.view);
    });
});
document.querySelectorAll('[data-goto]').forEach((link) => {
    link.addEventListener('click', () => {
        clearMessage();
        showView(link.dataset.goto);
    });
});

// Mostrar/ocultar senha
document.querySelectorAll('.auth-toggle-pass').forEach((btn) => {
    btn.addEventListener('click', () => {
        const input = btn.parentElement.querySelector('input');
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.innerHTML = show ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
        btn.setAttribute('aria-label', show ? 'Ocultar senha' : 'Mostrar senha');
    });
});

// Login
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.email.value.trim();
    const password = form.password.value;
    if (!isValidEmail(email) || !password) {
        showMessage('Informe um e-mail válido e sua senha.');
        return;
    }
    withLoading(form, async () => {
        try {
            const user = await login(email, password);
            clearMessage();
            showMessage(`Bem-vindo(a) de volta, ${user.name || user.email}!`, 'success');
            setTimeout(() => { window.location.href = sitePath(''); }, 1200);
        } catch (error) {
            showMessage(friendlyError(error, 'login'));
        }
    });
});

// Cadastro
document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirm = form.confirm.value;

    if (!name) return showMessage('Informe seu nome.');
    if (!isValidEmail(email)) return showMessage('Informe um e-mail válido.');
    if (password.length < 6) return showMessage('A senha deve ter pelo menos 6 caracteres.');
    if (password !== confirm) return showMessage('As senhas não conferem.');

    withLoading(form, async () => {
        try {
            const user = await signup(email, password, { full_name: name });
            form.reset();
            if (user.confirmedAt) {
                showMessage('Conta criada com sucesso! Você já está conectado.', 'success');
                showAccount(user);
            } else {
                showMessage('Conta criada! Enviamos um e-mail de confirmação. Clique no link recebido para ativar sua conta.', 'success');
                showView('login');
            }
        } catch (error) {
            showMessage(friendlyError(error, 'signup'));
        }
    });
});

// Recuperar senha
document.getElementById('recover-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = form.email.value.trim();
    if (!isValidEmail(email)) return showMessage('Informe um e-mail válido.');
    withLoading(form, async () => {
        try {
            await requestPasswordRecovery(email);
            showMessage('Se este e-mail estiver cadastrado, você receberá um link para redefinir a senha.', 'success');
            form.reset();
        } catch (error) {
            showMessage(friendlyError(error, 'recover'));
        }
    });
});

// Definir nova senha (recuperação ou convite)
document.getElementById('reset-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const password = form.password.value;
    if (password.length < 6) return showMessage('A senha deve ter pelo menos 6 caracteres.');
    withLoading(form, async () => {
        try {
            const user = inviteToken
                ? await acceptInvite(inviteToken, password)
                : await updateUser({ password });
            inviteToken = null;
            form.reset();
            showMessage('Senha salva com sucesso!', 'success');
            showAccount(user);
        } catch (error) {
            showMessage(friendlyError(error, 'reset'));
        }
    });
});

// Sair
document.getElementById('logout-btn').addEventListener('click', async () => {
    try {
        await logout();
    } catch {
        // ignora: a sessão local é limpa de qualquer forma
    }
    showMessage('Você saiu da sua conta.', 'success');
    showView('login');
});

// Inicialização: trata links recebidos por e-mail e verifica a sessão atual
async function init() {
    try {
        const result = await handleAuthCallback();
        if (result) {
            history.replaceState(null, '', window.location.pathname);
            switch (result.type) {
                case 'confirmation':
                    showMessage('E-mail confirmado! Sua conta está ativa.', 'success');
                    if (result.user) return showAccount(result.user);
                    break;
                case 'recovery':
                    return showView('reset');
                case 'invite':
                    inviteToken = result.token;
                    showMessage('Defina uma senha para ativar sua conta.', 'success');
                    return showView('reset');
                case 'email_change':
                    showMessage('E-mail atualizado com sucesso.', 'success');
                    break;
                case 'oauth':
                    if (result.user) return showAccount(result.user);
                    break;
            }
        }
    } catch (error) {
        showMessage(friendlyError(error, 'callback'));
    }

    const user = await getUser();
    if (user) return showAccount(user);

    const wanted = new URLSearchParams(window.location.search).get('modo');
    showView(wanted === 'cadastro' ? 'signup' : 'login');
}

init();
