import 'img-comparison-slider/dist/styles.css'
import 'img-comparison-slider'

import EmblaCarousel from 'embla-carousel';

// href click animation inside the document
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;

        target.classList.remove('highlighted');
        void target.offsetWidth;
        target.classList.add('highlighted');

        target.addEventListener('mouseleave', () => {
            target.classList.remove('highlighted');
        }, { once: true });
    });
});


// 'Back to top' button

const btn = document.querySelector('.floating-btn');
const article = document.querySelector('article');

function updateBtn() {
    const articleBottom = article.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    if (articleBottom <= windowHeight) {
        btn.style.position = 'absolute';
        btn.style.top = `${article.offsetHeight - btn.offsetHeight - 32}px`;
        btn.style.transform = 'none';
    } else {
        btn.style.position = 'fixed';
        btn.style.top = '95%';
        btn.style.transform = 'translateY(-50%)';
    }
}

window.addEventListener('scroll', updateBtn);
updateBtn();

// Zoom

document.addEventListener('click', function(e) {
    const media = e.target.closest('[data-zoomable]');
    if (!media) return;

    // Prevent multiple zooms
    if (document.querySelector('.simple-zoom-overlay')) return;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 bg-black/80 z-[9999] flex justify-center items-center ' +
        'cursor-zoom-out opacity-0 transition-opacity duration-250 ease-in-out';

    // Clone media
    const clone = media.cloneNode(true);
    const isTransparent = media.hasAttribute('data-transparent');
    clone.className = `max-w-[80%] max-h-[80%] shadow-2xl bg-zinc-900 ${isTransparent ? 'bg-zinc-900 p-6' : ''}`;
    clone.removeAttribute('data-zoomable');

    overlay.appendChild(clone);
    document.body.appendChild(overlay);

    // Disable scrolling
    document.body.style.overflow = 'hidden';

    // Fade in overlay
    requestAnimationFrame(() => {
        overlay.style.opacity = '1';
    });

    function closeZoom() {
        overlay.style.opacity = '0';
        document.body.style.overflow = '';
        setTimeout(() => overlay.remove(), 250);
        document.removeEventListener('keydown', onKey);
    }

    function onKey(e) {
        if (e.key === 'Escape') closeZoom();
    }

    overlay.addEventListener('click', closeZoom);
    document.addEventListener('keydown', onKey);
});

// carousel
const addTogglePrevNextButtonsActive = (emblaApi, prevBtn, nextBtn) => {
    const togglePrevNextButtonsState = () => {
        if (emblaApi.canScrollPrev()) {
            prevBtn.classList.remove('embla__button--disabled')
        } else {
            prevBtn.classList.add('embla__button--disabled')
        }

        if (emblaApi.canScrollNext()) {
            nextBtn.classList.remove('embla__button--disabled')
        } else {
            nextBtn.classList.add('embla__button--disabled')
        }
    }

    togglePrevNextButtonsState()

    emblaApi
        .on('select', togglePrevNextButtonsState)
        .on('reInit', togglePrevNextButtonsState)
}

const addPrevNextButtonClickHandlers = (emblaApi, prevBtn, nextBtn) => {
    const scrollPrev = () => {
        emblaApi.scrollPrev()
    }
    const scrollNext = () => {
        emblaApi.scrollNext()
    }
    prevBtn.addEventListener('click', scrollPrev, false)
    nextBtn.addEventListener('click', scrollNext, false)

    addTogglePrevNextButtonsActive(emblaApi, prevBtn, nextBtn)
}

const addDotButtonAndClickHandlers = (emblaApi, dotsNode) => {
    let dotNodes = []

    const addDotBtnsWithClickHandlers = () => {
        dotsNode.innerHTML = emblaApi
            .scrollSnapList()
            .map(() => '<button class="embla__dot" type="button"></button>')
            .join('')

        const scrollTo = (index) => {
            emblaApi.scrollTo(index)
        }

        dotNodes = Array.from(dotsNode.querySelectorAll('.embla__dot'))
        dotNodes.forEach((dotNode, index) => {
            dotNode.addEventListener('click', () => scrollTo(index), false)
        })
    }

    const toggleDotButtonsActive = () => {
        const previous = emblaApi.previousScrollSnap()
        const selected = emblaApi.selectedScrollSnap()
        dotNodes[previous].classList.remove('embla__dot--selected')
        dotNodes[selected].classList.add('embla__dot--selected')
    }

    addDotBtnsWithClickHandlers()
    toggleDotButtonsActive()

    emblaApi
        .on('reInit', addDotBtnsWithClickHandlers)
        .on('reInit', toggleDotButtonsActive)
        .on('select', toggleDotButtonsActive)
}

const addCaptionSync = (emblaApi, captionNode) => {
    const captions = emblaApi
        .slideNodes()
        .map((slideNode) => slideNode.querySelector('.embla__slide-caption')?.innerHTML || '')

    const updateCaption = () => {
        captionNode.innerHTML = captions[emblaApi.selectedScrollSnap()]
    }

    updateCaption()

    emblaApi.on('select', updateCaption).on('reInit', updateCaption)
}

const initEmblaCarousel = (emblaNode) => {
    const viewportNode = emblaNode.querySelector('.embla__viewport')
    const prevBtn = emblaNode.querySelector('.embla__button--prev')
    const nextBtn = emblaNode.querySelector('.embla__button--next')
    const dotsNode = emblaNode.querySelector('.embla__dots')
    const captionNode = emblaNode.querySelector('.embla__caption')

    const emblaApi = EmblaCarousel(viewportNode, OPTIONS)

    addPrevNextButtonClickHandlers(emblaApi, prevBtn, nextBtn)
    addDotButtonAndClickHandlers(emblaApi, dotsNode)
    addCaptionSync(emblaApi, captionNode)

    return emblaApi
}

const OPTIONS = {}

const emblaNodes = Array.from(document.querySelectorAll('.embla'))
const emblaApis = emblaNodes.map(initEmblaCarousel)
