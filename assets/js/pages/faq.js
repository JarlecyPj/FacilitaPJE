const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
        faqItems.forEach((otherItem) => {
            if (otherItem !== item) otherItem.classList.remove('active');
        });
        item.classList.toggle('active');
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    const activeFaq = document.querySelector('.faq-item.active');
    if (!activeFaq || faqItems.length === 0) return;

    event.preventDefault();
    const faqArray = Array.from(faqItems);
    const currentIndex = faqArray.indexOf(activeFaq);
    const offset = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (currentIndex + offset + faqArray.length) % faqArray.length;

    activeFaq.classList.remove('active');
    faqArray[nextIndex].classList.add('active');
    faqArray[nextIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
});
