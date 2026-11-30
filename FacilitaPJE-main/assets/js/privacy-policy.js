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
            <p>O responsável pelo tratamento dos dados pessoais coletados neste site é Paulo Jarlecy Nunes Nascimento, inscrito no [PREENCHER CPF OU CNPJ] sob o nº [PREENCHER NÚMERO], com contato pelo e-mail suporte_facilitapje@yahoo.com.</p>

            <h3>3. Dados Coletados e Finalidade</h3>
            <p>Coletamos estritamente os dados necessários para o funcionamento da área de acesso:</p>
            <ul>
                <li><strong>Endereço de e-mail:</strong> utilizado para identificar sua conta, permitir o login, enviar comunicações essenciais sobre o serviço e possibilitar a recuperação de senha.</li>
                <li><strong>Senha:</strong> utilizada exclusivamente para autenticar seu acesso e proteger sua conta.</li>
            </ul>
            <p><strong>Base Legal:</strong> O tratamento desses dados baseia-se na execução de contrato / procedimentos preliminares relacionados ao acesso à plataforma (Art. 7º, inciso V, da LGPD).</p>

            <h3>4. Armazenamento e Segurança</h3>
            <p>Adotamos práticas técnicas para proteger suas credenciais:</p>
            <ul>
                <li><strong>Criptografia de senhas:</strong> Sua senha nunca é armazenada em texto puro. Ela passa por um processo de criptografia irreversível (hash), impedindo que administradores ou terceiros visualizem a senha original.</li>
                <li><strong>Tráfego seguro:</strong> Toda a comunicação entre seu navegador e nossos servidores ocorre por meio de protocolo criptografado (HTTPS), sendo os dados hospedados em infraestrutura em nuvem internacional (Netlify) com padrões rígidos de segurança (Art. 33 e Art. 46 da LGPD).</li>
            </ul>

            <h3>5. Compartilhamento de Dados</h3>
            <p>Não vendemos, alugamos ou compartilhamos seu e-mail com terceiros para fins comerciais ou de publicidade. Os dados são armazenados apenas em provedores de infraestrutura tecnológica (hospedagem e banco de dados) contratados exclusivamente para manter o site operacional, os quais seguem padrões internacionais de segurança.</p>

            <h3>6. Seus Direitos como Titular (Art. 18 da LGPD)</h3>
            <p>Você pode, a qualquer momento e de forma gratuita, solicitar:</p>
            <ul>
                <li>A confirmação da existência de tratamento e o acesso aos seus dados;</li>
                <li>A correção ou atualização do seu e-mail;</li>
                <li>A exclusão definitiva da sua conta e dos seus dados pessoais da nossa base.</li>
            </ul>
            <p>Para exercer qualquer desses direitos, basta enviar uma solicitação para suporte_facilitapje@yahoo.com.</p>

            <h3>7. Retenção e Exclusão</h3>
            <p>Seus dados permanecerão armazenados enquanto sua conta estiver ativa. Caso você solicite o encerramento da conta, seu e-mail e o registro criptografado da senha serão removidos definitivamente, ressalvada a guarda obrigatória de registros de acesso (logs) pelo prazo legal de 6 meses, conforme exigido pelo Marco Civil da Internet (Lei nº 12.965/2014).</p>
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
