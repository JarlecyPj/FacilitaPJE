(() => {
    const consentKey = 'facilitapje_lgpd_aceito';
    const consentDateKey = 'facilitapje_lgpd_aceito_em';

    const dialog = document.createElement('dialog');
    dialog.className = 'privacy-dialog';
    dialog.setAttribute('aria-labelledby', 'privacy-policy-title');
    dialog.innerHTML = `
        <div class="privacy-dialog-header">
            <h2 id="privacy-policy-title">Política de Privacidade — FacilitaPje</h2>
            <p><strong>Última atualização:</strong> 11/2026</p>
        </div>
        <div class="privacy-dialog-content">
            <h3>1. Sobre a Plataforma e Isenção de Vínculo</h3>
            <p>O FacilitaPje é uma iniciativa educacional independente criada para auxiliar usuários na utilização do sistema Processo Judicial Eletrônico (PJe). Esta plataforma não possui qualquer vínculo oficial, institucional ou técnico com o Tribunal de Justiça do Espírito Santo (TJES) ou com o Conselho Nacional de Justiça (CNJ).</p>

            <h3>2. Controlador dos Dados</h3>
            <p>O responsável pelo tratamento dos dados pessoais coletados neste site é Paulo Jarlecy Nunes Nascimento, com contato pelo e-mail suporte_facilitapje@yahoo.com.</p>

            <h3>3. Dados Coletados e Finalidade</h3>
            <p>A navegação pelos guias e tutoriais abertos não exige cadastro. Somente caso o usuário opte por criar uma conta local, coletamos estritamente os seguintes dados necessários para o funcionamento da área de acesso:</p>
            <ul>
                <li><strong>Nome completo:</strong> utilizado para identificar e personalizar o perfil do usuário na área de acesso local.</li>
                <li><strong>Endereço de e-mail:</strong> utilizado para identificar sua conta, permitir o login, enviar comunicações essenciais sobre o serviço e possibilitar a recuperação de senha.</li>
                <li><strong>Senha:</strong> utilizada exclusivamente para autenticar seu acesso e proteger sua conta.</li>
            </ul>
            <p><strong>Base Legal:</strong> O tratamento desses dados baseia-se na execução de contrato / procedimentos preliminares relacionados ao acesso à plataforma (Art. 7º, inciso V, da LGPD).</p>

            <h3>4. Armazenamento e Segurança</h3>
            <ul>
                <li><strong>Armazenamento local:</strong> por se tratar de uma aplicação front-end estática sem servidor dedicado, os dados de cadastro — nome completo, e-mail e senha — ficam armazenados localmente no navegador do próprio usuário, por meio do localStorage.</li>
                <li><strong>Retenção:</strong> esses dados permanecem armazenados até que o usuário limpe os dados do navegador ou remova sua conta.</li>
                <li><strong>Credenciais não solicitadas:</strong> o site nunca solicita certificados digitais ICP-Brasil nem credenciais de acesso ao PJe.</li>
                <li><strong>Fontes e ícones externos:</strong> o carregamento de fontes pelo Google Fonts e de ícones pelo Font Awesome implica na transmissão técnica do endereço IP do visitante a esses provedores externos.</li>
            </ul>

            <h3>5. Compartilhamento de Dados</h3>
            <p>Não vendemos, alugamos ou compartilhamos os dados da conta local para fins comerciais ou de publicidade. Como o cadastro é armazenado no localStorage do navegador, o FacilitaPje não envia esses dados de cadastro para um servidor dedicado. Google Fonts e Font Awesome recebem informações técnicas de conexão necessárias ao carregamento de seus recursos.</p>

            <h3>6. Seus Direitos como Titular (Art. 18 da LGPD)</h3>
            <p>Você pode, a qualquer momento e de forma gratuita, solicitar:</p>
            <ul>
                <li>A confirmação da existência de tratamento e o acesso aos seus dados;</li>
                <li>A correção ou atualização do seu e-mail;</li>
                <li>A exclusão definitiva da sua conta e dos seus dados pessoais da nossa base.</li>
            </ul>
            <p>Para exercer qualquer desses direitos, basta enviar uma solicitação para suporte_facilitapje@yahoo.com.</p>

            <h3>7. Retenção e Exclusão</h3>
            <p>Os dados da conta local permanecerão armazenados no navegador enquanto a conta estiver ativa ou até que o usuário limpe os dados do navegador ou remova a conta. Para retirar ou alterar os dados por essa via local, o usuário pode utilizar as opções disponibilizadas pelo site ou as configurações de armazenamento do próprio navegador.</p>
        </div>
        <div class="privacy-dialog-footer">
            <p class="privacy-dialog-error" role="alert" hidden></p>
            <button type="button" class="privacy-dialog-accept">Li e estou ciente</button>
        </div>`;

    document.body.appendChild(dialog);

    const acceptButton = dialog.querySelector('.privacy-dialog-accept');
    const errorMessage = dialog.querySelector('.privacy-dialog-error');
    let previouslyFocusedElement = null;

    function showDialog() {
        if (dialog.open) return;
        previouslyFocusedElement = document.activeElement;
        dialog.showModal();
        acceptButton.focus();
    }

    function hasAccepted() {
        try {
            return window.localStorage.getItem(consentKey) === 'true';
        } catch (error) {
            console.error('Não foi possível verificar o consentimento da Política de Privacidade.', error);
            errorMessage.textContent = 'Não foi possível verificar o consentimento neste navegador. Habilite o armazenamento local para continuar.';
            errorMessage.hidden = false;
            return false;
        }
    }

    acceptButton.addEventListener('click', () => {
        errorMessage.hidden = true;
        try {
            window.localStorage.setItem(consentDateKey, new Date().toISOString());
            window.localStorage.setItem(consentKey, 'true');
        } catch (error) {
            console.error('Não foi possível salvar o consentimento da Política de Privacidade.', error);
            errorMessage.textContent = 'Não foi possível salvar seu consentimento. Habilite o armazenamento local e tente novamente.';
            errorMessage.hidden = false;
            return;
        }

        dialog.close();
        if (previouslyFocusedElement instanceof HTMLElement) previouslyFocusedElement.focus();
    });

    dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
    });

    document.querySelectorAll('[data-open-privacy-policy]').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            errorMessage.hidden = true;
            showDialog();
        });
    });

    if (!hasAccepted()) showDialog();
})();
