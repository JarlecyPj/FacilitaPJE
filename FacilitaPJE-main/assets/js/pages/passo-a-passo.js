// Process Type Selector functionality
const processTypeButtons = document.querySelectorAll('.process-type-btn');
const processSteps = document.querySelectorAll('.process-steps');

// Image data organized by process type
const imageData = {
    inicial: [
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/01%20-%20Clicar%20em%20Novo%20Processo.png',
            title: 'Abrir um novo processo',
            description: 'No menu Processo, clique em “Novo processo” para iniciar o cadastro.',
            alt: 'Tela inicial do PJe com a opção “Novo processo” destacada no menu Processo.',
            step: 1
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/02%20-%20Inserir%20os%20Dados%20Iniciais.png',
            title: 'Preencher os dados iniciais',
            description: 'Informe matéria, jurisdição e classe judicial e inclua os dados.',
            alt: 'Formulário de cadastro de processo no PJe com os campos de matéria, jurisdição e classe judicial.',
            step: 2
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/03%20-%20Selecione%20o%20Assunto.png',
            title: 'Selecionar o assunto',
            description: 'Acesse a aba Assuntos, pesquise e selecione o assunto adequado ao processo.',
            alt: 'Aba Assuntos do cadastro de processo, com a área de pesquisa e a lista de assuntos disponíveis destacadas.',
            step: 3
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/04%20-%20Inserir%20os%20dados%20do%20Polo%20Ativo.png',
            title: 'Adicionar o polo ativo',
            description: 'Na aba Partes, use o botão de adicionar na seção Polo Ativo.',
            alt: 'Aba Partes do PJe com a seção Polo Ativo e o botão para adicionar uma parte destacados.',
            step: 4
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/05%20-%20Dados%20Polo%20Ativo.png',
            title: 'Informar os dados da parte ativa',
            description: 'Escolha o tipo de parte e informe os dados de identificação solicitados.',
            alt: 'Janela de associação de parte ao processo, com o tipo de parte e os campos de identificação do polo ativo.',
            step: 5
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/06%20-%20Conferir%20dados%20do%20Polo.png',
            title: 'Conferir os dados do polo ativo',
            description: 'Revise e complemente o cadastro da parte antes de vinculá-la ao processo.',
            alt: 'Formulário de complementação cadastral da parte do polo ativo no PJe.',
            step: 6
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/07%20-%20Inserir%20o%20Cep%20%20-%20Endere%C3%A7o%20da%20parte.png',
            title: 'Informar o endereço da parte',
            description: 'Na seção Endereços, preencha o CEP para localizar os dados do endereço.',
            alt: 'Aba Endereços do cadastro da parte, com o campo CEP destacado para preenchimento.',
            step: 7
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/08%20-%20Clicar%20no%20Vincular%20Parte%20ao%20Processo.png',
            title: 'Vincular a parte ao processo',
            description: 'Após revisar o cadastro, clique em “Vincular parte ao processo”.',
            alt: 'Formulário de associação da parte com o botão “Vincular parte ao processo” destacado por setas.',
            step: 8
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/09%20-%20Repetir%20os%20mesmos%20passos%20para%20o%20polo%20Passivo.png',
            title: 'Cadastrar o polo passivo',
            description: 'Repita o cadastro da parte e selecione o tipo correspondente ao polo passivo.',
            alt: 'Janela de associação de parte ao processo com a seleção do tipo de parte requerida para o polo passivo.',
            step: 9
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/10%20-%20Verificar%20se%20o%20processo%20Possui%20alguma%20das%20Caracteristicas%20e%20Inserir%20o%20Valor%20da%20Causa.png',
            title: 'Preencher características e valor da causa',
            description: 'Informe as características aplicáveis e o valor da causa; depois, salve.',
            alt: 'Aba Características do processo, com campos de características e valor da causa visíveis.',
            step: 10
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/11%20-%20Adicionar%20a%20Peti%C3%A7%C3%A3o%20Inicial.png',
            title: 'Adicionar a Petição Inicial',
            description: 'Na aba "Incluir Petições e Documentos", verifique o tipo de documento ("Petição Inicial") e a descrição, mantenha a opção "Arquivo PDF" (ou "Editor de texto", conforme o caso) e clique em "Adicionar" para anexar a petição inicial.',
            alt: 'Aba Incluir Petições e Documentos do PJe com os campos da Petição Inicial e o botão Adicionar para anexar o documento.',
            step: 11
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/12%20-%20Adicionar%20os%20Anexos%20caso%20haja.png',
            title: 'Adicionar os Anexos caso haja',
            description: 'Com a petição inicial incluída (ex.: `Petição.pdf`), utilize a seção "Anexos" e clique em "Adicionar" para incluir documentos complementares nos formatos suportados, se necessário.',
            alt: 'Seção Anexos do PJe com o botão Adicionar para incluir documentos complementares à petição inicial.',
            step: 12
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/13%20-%20Clicar%20no%20Assinar%20Documentos.png',
            title: 'Clicar no Assinar Documentos',
            description: 'Após incluir a petição inicial e os anexos pertinentes, clique no botão "Assinar Documento(s)" no canto inferior direito para realizar a assinatura digital.',
            alt: 'Tela de documentos do PJe com o botão Assinar Documento(s) no canto inferior direito para iniciar a assinatura digital.',
            step: 13
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/14%20-%20Selecione%20a%20Competencia%20Desejada%20-%20Caso%20o%20sistema%20n%C3%A3o%20a%20tenha%20identificado.png',
            title: 'Selecione a Competência Desejada',
            description: 'Na aba "Protocolar Inicial", caso o sistema informe que há mais de uma competência possível para a jurisdição, classe, assuntos ou partes selecionadas, selecione a competência desejada na caixa de seleção.',
            alt: 'Aba Protocolar Inicial do PJe com a caixa de seleção da competência disponível para escolha.',
            step: 14
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/15%20-%20Verificar%20se%20os%20dados%20est%C3%A3o%20corretos.png',
            title: 'Verificar se os dados estão corretos',
            description: 'Confira atentamente as informações exibidas em "Dados do processo" (jurisdição, classe, valor da causa etc.), "Detalhes do processo" e na tabela de "Documentos" antes de concluir.',
            alt: 'Aba Protocolar Inicial com os dados do processo, detalhes e tabela de documentos para conferência.',
            step: 15
        },
        {
            src: '../assets/imagens/Como%20Fazer%20Inicial/16%20-%20Clicar%20no%20Bot%C3%A3o%20Protocolar%20ap%C3%B3s%20ralizar%20a%20verifica%C3%A7%C3%A3o%20dos%20Dados.png',
            title: 'Clicar no Botão Protocolar',
            description: 'Após confirmar que todos os dados e documentos estão corretos na aba "Protocolar Inicial", clique no botão "Protocolar" para finalizar o envio do processo.',
            alt: 'Aba Protocolar Inicial do PJe com o botão Protocolar para finalizar o envio do processo.',
            step: 16
        }
    ],
    juntada: [
        {
            src: '../assets/imagens/Juntada/01%20-%20Painel.png',
            title: 'Acessar o painel',
            description: 'No menu lateral do PJe, abra a opção “Painel”.',
            alt: 'Tela do PJe com a opção “Painel” destacada em vermelho no menu lateral.',
            step: 1
        },
        {
            src: '../assets/imagens/Juntada/02%20-%20Clique%20em%20Painel%20do%20Representante%20processual.png',
            title: 'Abrir o painel do representante',
            description: 'No menu Painel, selecione “Painel do representante processual”.',
            alt: 'Menu Painel do PJe com a opção “Painel do representante processual” destacada em vermelho.',
            step: 2
        },
        {
            src: '../assets/imagens/Juntada/03%20-%20Clique%20na%20op%C3%A7%C3%A3o%20Peticionar.png',
            title: 'Acessar Peticionar',
            description: 'No painel do advogado, clique na aba “Peticionar”, indicada pelas setas vermelhas.',
            alt: 'Painel do advogado no PJe com a aba “Peticionar” destacada por setas vermelhas.',
            step: 3
        },
        {
            src: '../assets/imagens/Juntada/04%20-%20Insira%20o%20n%C3%BAmero%20do%20processo.png',
            title: 'Informar o número do processo',
            description: 'Preencha os campos com o número do processo e clique em “Pesquisar”.',
            alt: 'Aba Peticionar com os campos para informar o número do processo destacados em vermelho.',
            step: 4
        },
        {
            src: '../assets/imagens/Juntada/05%20-%20Clique%20no%20bot%C3%A3o%20peticionar.png',
            title: 'Selecionar o processo',
            description: 'Nos resultados da pesquisa, clique no botão “Peticionar” correspondente ao processo.',
            alt: 'Resultado da pesquisa de processos no PJe com o botão “Peticionar” destacado em vermelho.',
            step: 5
        },
        {
            src: '../assets/imagens/Juntada/06%20-%20Clicar%20no%20bot%C3%A3o%20adicionar%20para%20inserir%20a%20peti%C3%A7%C3%A3o%20ou%20documento.png',
            title: 'Adicionar a petição ou documento',
            description: 'Na tela “Juntar documentos”, clique em “Adicionar” para anexar a petição ou o documento.',
            alt: 'Tela “Juntar documentos” com o botão “Adicionar” da seção Sua petição destacado em vermelho.',
            step: 6
        },
        {
            src: '../assets/imagens/Juntada/07%20-%20Clicar%20no%20Assinar%20Documentos%20para%20confirmar%20a%20juntada.png',
            title: 'Assinar e confirmar a juntada',
            description: 'Depois de adicionar os documentos, clique em “Assinar documento(s)” para concluir a juntada.',
            alt: 'Tela “Juntar documentos” com o botão “Assinar documento(s)” destacado em vermelho e setas apontando para ele.',
            step: 7
        }
    ],
    consulta: [
        {
            src: '../assets/imagens/Consulta/00%20-%20Menu.png',
            title: 'Abrir o menu principal',
            description: 'No canto superior esquerdo do PJe, clique no ícone do menu para exibir as opções.',
            alt: 'Tela do PJe com o ícone do menu principal destacado por setas e retângulo vermelhos.',
            step: 1
        },
        {
            src: '../assets/imagens/Consulta/01%20-%20Clique%20na%20op%C3%A7%C3%A3o%20Processo.png',
            title: 'Acessar Processo',
            description: 'No menu lateral, selecione “Processo”.',
            alt: 'Menu lateral do PJe com a opção “Processo” destacada em vermelho.',
            step: 2
        },
        {
            src: '../assets/imagens/Consulta/02%20-%20Selecione%20a%20op%C3%A7%C3%A3o%20Pesquisar.png',
            title: 'Abrir a pesquisa',
            description: 'Dentro do menu Processo, clique em “Pesquisar”.',
            alt: 'Menu Processo do PJe com a opção “Pesquisar” destacada em vermelho.',
            step: 3
        },
        {
            src: '../assets/imagens/Consulta/03%20-Na%20aba%20Pesquisar%20Selecione%20a%20op%C3%A7%C3%A3o%20Processo.png',
            title: 'Selecionar a pesquisa de processo',
            description: 'No submenu Pesquisar, selecione “Processo”.',
            alt: 'Submenu Pesquisar do PJe com a opção “Processo” destacada em vermelho.',
            step: 4
        },
        {
            src: '../assets/imagens/Consulta/04%20-%20Insira%20o%20nome%20ou%20cpf%20ou%20n%C3%BAmero%20do%20processo.png',
            title: 'Informar os dados de busca',
            description: 'Preencha um dos critérios disponíveis, como nome da parte, CPF ou número do processo.',
            alt: 'Tela de consulta de processos com os campos de nome da parte, CPF/CNPJ e número do processo destacados.',
            step: 5
        },
        {
            src: '../assets/imagens/Consulta/05%20-%20Des%C3%A7a%20a%20tela%20e%20clique%20no%20Bot%C3%A3o%20pesquisar.png',
            title: 'Pesquisar o processo',
            description: 'Role a tela até o final do formulário e clique em “Pesquisar”.',
            alt: 'Formulário de consulta do PJe rolado até o final, com o botão “Pesquisar” destacado por setas vermelhas.',
            step: 6
        },
        {
            src: '../assets/imagens/Consulta/06%20-%20Os%20resultado%20ser%C3%A3o%20exibidos%20na%20lista%20ao%20lado.png',
            title: 'Conferir os resultados',
            description: 'Os processos encontrados aparecem na lista ao lado dos filtros de pesquisa.',
            alt: 'Tela de consulta com a lista de processos encontrados exibida ao lado dos filtros.',
            step: 7
        },
        {
            src: '../assets/imagens/Consulta/07%20-%20Clique%20no%20n%C3%BAmero%20do%20processo%20para%20o%20abrir.png',
            title: 'Abrir o processo',
            description: 'Clique no número desejado na lista para acessar o processo.',
            alt: 'Lista de resultados do PJe com vários números de processo destacados em vermelho para abertura.',
            step: 8
        }
    ]
};

// Function to create image item HTML
function createImageItem(imageData, index) {
    return `
        <div class="image-item" data-image-index="${index}" data-process-type="${getCurrentProcessType()}">
            <div class="image-step-number">${imageData.step}</div>
            <img src="${imageData.src}" alt="${imageData.alt || imageData.title}" loading="lazy" class="gallery-image">
            <div class="image-item-content">
                <h4>${imageData.title}</h4>
                <p>${imageData.description}</p>
            </div>
        </div>
    `;
}

// Function to load images for a specific process type
function loadImagesForProcessType(processType) {
    try {
        const gallery = document.getElementById(`${processType}-gallery`);
        if (gallery && imageData[processType]) {
            gallery.innerHTML = imageData[processType]
                .map((image, index) => createImageItem(image, index))
                .join('');
            window.FacilitaPje.observeAnimations(gallery);
        } else if (!gallery) {
            console.warn(`Galeria não encontrada para o tipo de processo: ${processType}`);
        } else if (!imageData[processType]) {
            console.warn(`Dados de imagem não encontrados para o tipo: ${processType}`);
        }
    } catch (error) {
        console.error('Erro ao carregar imagens:', error);
    }
}

// Function to switch process type
function switchProcessType(processType) {
    // Update current process type
    currentProcessType = processType;

    // Remove active class from all buttons and steps
    processTypeButtons.forEach(btn => btn.classList.remove('active'));
    processSteps.forEach(step => step.classList.remove('active'));

    // Add active class to selected button and step
    const selectedButton = document.querySelector(`[data-type="${processType}"]`);
    const selectedStep = document.getElementById(`${processType}-content`);

    if (selectedButton) selectedButton.classList.add('active');
    if (selectedStep) selectedStep.classList.add('active');

    // Load images for the selected process type
    loadImagesForProcessType(processType);
}

// Add event listeners to process type buttons
processTypeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const processType = button.getAttribute('data-type');
        switchProcessType(processType);
    });
});

// Function to handle image loading errors
function handleImageError(img) {
    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjI1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOWZhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbSBuw6NvIGVuY29udHJhZGE8L3RleHQ+PC9zdmc+';
    img.alt = 'Imagem não encontrada';
}

// Modal functionality
let currentImageIndex = 0;
let currentProcessType = 'inicial';
let currentImages = [];

// Function to get current process type
function getCurrentProcessType() {
    return currentProcessType;
}

// Function to open modal
function openImageModal(imageIndex, processType) {
    try {
        currentImageIndex = imageIndex;
        currentProcessType = processType;
        currentImages = imageData[processType] || [];

        const modal = document.getElementById('imageModal');
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const modalCounter = document.getElementById('modalCounter');

        if (!modal || !modalImage || !modalTitle || !modalDescription || !modalCounter) {
            console.error('Elementos do modal não encontrados');
            return;
        }

        if (currentImages.length > 0 && currentImages[currentImageIndex]) {
            const image = currentImages[currentImageIndex];

            modalImage.src = image.src;
            modalImage.alt = image.alt || image.title;
            modalTitle.textContent = image.title;
            modalDescription.textContent = image.description;
            modalCounter.textContent = `${currentImageIndex + 1} de ${currentImages.length}`;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Update navigation buttons visibility
            updateModalNavigationButtons();
        }
    } catch (error) {
        console.error('Erro ao abrir modal de imagem:', error);
    }
}

// Function to close modal
function closeImageModal() {
    try {
        const modal = document.getElementById('imageModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    } catch (error) {
        console.error('Erro ao fechar modal de imagem:', error);
    }
}

// Function to navigate to previous image
function previousImage() {
    if (currentImages.length > 0) {
        currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
        updateModalContent();
    }
}

// Function to navigate to next image
function nextImage() {
    if (currentImages.length > 0) {
        currentImageIndex = (currentImageIndex + 1) % currentImages.length;
        updateModalContent();
    }
}

// Function to update modal content
function updateModalContent() {
    if (currentImages.length > 0 && currentImages[currentImageIndex]) {
        const image = currentImages[currentImageIndex];
        const modalImage = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalDescription = document.getElementById('modalDescription');
        const modalCounter = document.getElementById('modalCounter');

        modalImage.src = image.src;
        modalImage.alt = image.alt || image.title;
        modalTitle.textContent = image.title;
        modalDescription.textContent = image.description;
        modalCounter.textContent = `${currentImageIndex + 1} de ${currentImages.length}`;

        updateModalNavigationButtons();
    }
}

// Function to update modal navigation buttons visibility
function updateModalNavigationButtons() {
    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');

    if (currentImages.length <= 1) {
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
    } else {
        if (prevBtn) prevBtn.style.display = 'flex';
        if (nextBtn) nextBtn.style.display = 'flex';
    }
}

// Keyboard navigation for image modal (moved to consolidated DOMContentLoaded)
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('imageModal');
    if (modal && modal.classList.contains('active')) {
        switch(e.key) {
            case 'Escape':
                closeImageModal();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                previousImage();
                break;
            case 'ArrowRight':
                e.preventDefault();
                nextImage();
                break;
        }
    }
});


const imageModal = document.getElementById('imageModal');
const imageModalClose = document.getElementById('modalClose');
const imageModalOverlay = document.getElementById('modalOverlay');
const imageModalPrev = document.getElementById('modalPrev');
const imageModalNext = document.getElementById('modalNext');

if (imageModal && imageModalClose && imageModalOverlay && imageModalPrev && imageModalNext) {
    imageModalClose.addEventListener('click', closeImageModal);
    imageModalOverlay.addEventListener('click', closeImageModal);
    imageModalPrev.addEventListener('click', previousImage);
    imageModalNext.addEventListener('click', nextImage);
}

document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || !event.target.matches('.gallery-image')) return;
    const imageItem = event.target.closest('.image-item');
    if (!imageItem) return;

    const imageIndex = Number.parseInt(imageItem.dataset.imageIndex, 10);
    const processType = imageItem.dataset.processType;
    if (Number.isInteger(imageIndex) && processType) openImageModal(imageIndex, processType);
});

document.addEventListener('error', (event) => {
    if (event.target instanceof HTMLImageElement) handleImageError(event.target);
}, true);

loadImagesForProcessType('inicial');
window.FacilitaPje.switchProcessType = switchProcessType;
window.FacilitaPje.loadImagesForProcessType = loadImagesForProcessType;
window.FacilitaPje.openImageModal = openImageModal;
window.FacilitaPje.closeImageModal = closeImageModal;
