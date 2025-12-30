const pageTurnBtn = document.querySelectorAll('.nextprev-btn');

pageTurnBtn.forEach((el, index) => {
    el.onclick = () => {
        const pageTurnId = el.getAttribute('data-page');
        const pageTurn = document.getElementById(pageTurnId);

        if(pageTurn.classList.contains('turn')){
            pageTurn.classList.remove('turn');
            setTimeout(() => {
                pageTurn.style.index = 20 - index;
            }, 500);
        }
        else {
            pageTurn.classList.add('turn');
            setTimeout(() => {
                pageTurn.style.zIndex = 21 + index;
            }, 500)
        }
    }
})

pageTurnBtn.forEach((btn, index) => {
    btn.onclick = () => {
        const pageId = btn.getAttribute('data-page');
        const page = document.getElementById(pageId);

        if (page.classList.contains('turn')) {
            // GO BACK
            page.classList.remove('turn');

            setTimeout(() => {
                page.style.zIndex = 20 - index;
            }, 600);
        } 
        else {
            // GO FORWARD
            page.classList.add('turn');

            setTimeout(() => {
                page.style.zIndex = 20 + index;
            }, 600);
        }
    };
});

const pages = document.querySelectorAll('.book-page.page-right');
const contactMeBtn = document.querySelector('.btn.contact-me');

contactMeBtn.onclick = () => {
    pages.forEach((page, index) =>{
        setTimeout(() => {
            page.classList.add('turn');

            setTimeout(() => {
                page.style.zIndex = 22 + index;
            }, 500)
        }, (index + 1) * 200 + 100)
    })
}

let totalpages = pages.length;
let pageNumber = 0;

function reverseIndex() {
    pageNumber--;
    if(pageNumber < 0){
        pageNumber = totalpages - 1;
    }
}

const backProfileBtn = document.querySelector('.back-profile');

backProfileBtn.onclick = () => {
    let currentIndex = pages.length - 1;

    pages.forEach((page, index) => {
        setTimeout(() => {

            page.classList.remove('turn');   // each page flipping back

            setTimeout(() => {
                page.style.zIndex = 10 + (currentIndex - index);  // correct stacking
            }, 500)

        }, (index + 1) * 200 + 100)
    });

    pageNumber = 0;  
};

const coverRight = document.querySelector('.cover.cover-right');
const pageLeft = document.querySelector('.book-page.page-left')

setTimeout(() => {
    coverRight.classList.add('turn');
}, 2100)

setTimeout(() => {
    coverRight.style.zIndex = -1;
}, 2800)

setTimeout(() => {
    coverRight.style.zIndex = 20;
}, 3200)
pages.forEach((_, index) => {
    setTimeout(() => {
        reverseIndex();
        pages[pageNumber].classList.remove('turn');

        setTimeout(() => {
            reverseIndex();
            pages[pageNumber].style.zIndex = 10 + index;
        }, 500)
    }, (index + 1) * 200 + 2100)
});

