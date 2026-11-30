function openVideoModal(videoSrc, title, description) {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    const videoTitle = document.getElementById('videoTitle');
    const videoDescription = document.getElementById('videoDescription');

    if (!modal || !modalVideo || !videoTitle || !videoDescription) {
        console.error('Elementos do modal de vídeo não encontrados');
        return;
    }

    modalVideo.src = videoSrc;
    modalVideo.load();
    videoTitle.textContent = title;
    videoDescription.textContent = description;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    if (!modal || !modalVideo) return;

    modalVideo.pause();
    modalVideo.currentTime = 0;
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

const videoModal = document.getElementById('videoModal');
const videoModalClose = document.getElementById('videoModalClose');
const videoModalOverlay = document.getElementById('videoModalOverlay');

if (videoModal && videoModalClose && videoModalOverlay) {
    videoModalClose.addEventListener('click', closeVideoModal);
    videoModalOverlay.addEventListener('click', closeVideoModal);
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
        closeVideoModal();
    }
});

window.FacilitaPje.openVideoModal = openVideoModal;
window.FacilitaPje.closeVideoModal = closeVideoModal;
