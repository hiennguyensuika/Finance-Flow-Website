/* Loading Page - Done - Rewrite */
function handleLoading(percent) {
  const progress = document.querySelector('.loading__inner-progress');
  const textPerCent = document.querySelector('.loading__percent');
  progress.style.width = `${percent}%`;
  textPerCent.innerHTML = `${percent}%`;
}

function hideLoading() {
  const loading = document.querySelector('.loading');
  const body = document.querySelector('body');
  loading.classList.add('--is-loaded');
  body.classList.remove('--disable-scroll');
}

function showPage() {
  const page = document.querySelector('.page');
  page.style.display = 'block';
}

function initLoading() {
  // Show loading animation
  handleLoading(0);

  // Stimulate loading progress, without this, it will display only the loading page
  const loadingTime = 2000; // 2 seconds
  const increment = 100 / (loadingTime / 100);
  let percent = 0;
  const interval = setInterval(() => {
    percent += increment;
    handleLoading(percent);
    if (percent >= 100) {
      clearInterval(interval);
      hideLoading();
      setTimeout(showPage, 1000); 
    }
  }, 100);
}
initLoading()

// /* Back To Top */
function backToTop() {
  const header = document.querySelector(".header");
  const backToTop = document.querySelector(".backtotop");

  function scrollBackToTop() {
    let headerHeight = header.clientHeight;
    let scrollY = window.scrollY;

    if (scrollY > headerHeight) {
      backToTop.style.display = "flex";
    } else {
      backToTop.style.display = "none";
    }
  }

  window.addEventListener('scroll', scrollBackToTop);

  backToTop.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
backToTop();


// /* Header Active Moving */
// let menuButtons = document.querySelectorAll('.menu-btn');

// menuButtons.forEach(menuButton => {
//   menuButton.addEventListener('click', () => {
//     // Remove --active class from all menu buttons
//     menuButtons.forEach(menuButton => {
//       menuButton.classList.remove('--active');
//     });

//     // Add --active class to the clicked menu button
//     menuButton.classList.add('--active');
//   });
// });

// /* Handle Tab News */
// function handleTabNews() {
//   let tabs = document.querySelectorAll('.scpost__list-item'),
//       listNews = document.querySelectorAll('.product__list')

//   tabs.forEach(function(tab, index) {
//     tab.addEventListener('click', function() {
//       // Remove 'active' class from all tabs
//       tabs.forEach(function(tab) {
//         tab.classList.remove('--active');
//       });

//       // Add 'active' class to the clicked tab
//       this.classList.add('--active');

//       // Hide all news lists
//       listNews.forEach(function(newsList) {
//         newsList.classList.remove('--active');
//       });

//       // Add 'active' class to the corresponding news list
//       listNews[index].classList.add('--active');
//     });
//   });
// }

// handleTabNews();

// /* 2. Menu Change Color */
// window.addEventListener('scroll', function() {
//   const header = document.querySelector('.header'),
//   heightOffsetHeight = header.offsetHeight,
//   // backToTop = this.document.querySelector('.backtotop'),
//   scrollLocation = window.scrollY;

//   if (scrollLocation >= heightOffsetHeight) {
//     header.classList.add('--active');
//     // backToTop.classList.add('--active')

//   } else {
//     header.classList.remove('--active');
//     // backToTop.classList.remove('--active')
//   }
// })

// window.addEventListener('scroll', function() {
//   const header = document.querySelector('.header'),
//   heroSection = document.querySelector('.schero'),
//   heroOffsetHeight = heroSection.offsetHeight,
//   backToTop = this.document.querySelector('.backtotop'),
//   scrollLocation = window.scrollY;

//   if (scrollLocation >= heroOffsetHeight) {
//     header.classList.add('--active');
//     backToTop.classList.add('--active')

//   } else {
//     header.classList.remove('--active');
//     backToTop.classList.remove('--active')
//   }
// })

// /* progressBar */
// const progressBar = () => {
//   let progress = document.querySelector('.progressbar');

//   this.addEventListener('scroll', () => {
//     let scrollY = this.scrollY;
//     let percent = ((scrollY * 100) /(document.body.offsetHeight - this.innerHeight));
//     // console.log(percent)
//     progress.style.width = `${percent}%`;
//   });
// };
// // progressBar();
// this.addEventListener('load', () => {
//   progressBar();
// });

// /* Hamburger Handle */
// const hamburgerMobileHandle = () =>{
//     const hamburgerBtn = document.querySelector('.header__burger'),
//     hamburgerStrike = document.querySelector('.header__burger-line'),
//     header = document.querySelector('.header'),
//     navWindow = document.querySelector('.menumobile');
//     hamburgerBtn.addEventListener('click', function() {
//         hamburgerStrike.classList.toggle('--active');
//         navWindow.classList.toggle('--active');
//     })
//     //Hide Bar 
//     function hideBar() {
//         hamburgerBtn.classList.remove('--active');
//         navWindow.classList.remove('--active')
//     }

//     // resize Window
//     window.addEventListener('resize', ()=>{
//         let viewWindow = window.innerWidth;
//         if (viewWindow > 992){
//         hideBar()
//     }
//     })
//     // navWindow.addEventListener('click', ()=>{
//     //   hideBar()
//     //   e.stopPropagation()
//     // })
//         //Handle Click
//     function handleClick(e){
//       hideBar();
//       hamburgerStrike.classList.toggle('--active');
//        e.stopPropagation()
//     }
//     navWindow.addEventListener('click', handleClick);
// }
// hamburgerMobileHandle();

// /* Validate Form */
// function validateForm(){
//   const form = document.querySelector('.contact__form'),
//   fullname = document.querySelector('#fname'),
//   email = document.querySelector('#femail'),
//   subject = document.querySelector('#fsubject'),
//   message = document.querySelector('#fmessage'),
//   confirm = document.querySelector('.send-message'),
//   subscribe = document.querySelector('#subscribe');


// //Handle notfound 
// function handleError(input, text){
//   let notfound = input.parentElement.querySelector('.input-notfound');
//   if(text != ''){
//     // Show notfound
//     notfound.innerText = text;
//       // No need to have and add .--input-notfound, use notfound.innerTex itself instead
//     input.classList.add('.--input-notfound');
//     input.classList.add("--active");
    
//   } else{
//     // Erase notfound
//     notfound.innerText = '';
//     input.classList.remove('.--input-notfound');
//     input.classList.remove("--active");
//   } 
// }

//   //Validate Email
//   function validateEmail(value){
//     const regEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
//     return regEmail.test(value)
// }

// // Check inputs
// function checkInput(){

//    //Subscribe
//   // const valueSubscribe = subscribe.value.trim();
//   // if(valueSubscribe == ''){
//   //   handleError(subscribe, 'Please fill in your email');
//   // }
//   // else {
//   //   handleError(subscribe, ''); 
//   // }

//   //Fullname
//   const valueFullname = fullname.value.trim();
//   if(valueFullname == ''){
//     handleError(fullname, 'Please fill in your fullname');
//   }
//   else {
//     handleError(fullname, ''); // can erase '' if put in argument as handleError(input, text = '') as default, so can be handleError(fullname)
//   }

//   //Subject
//   const valueSubject = subject.value.trim();
//   if(valueSubject == ''){
//     handleError(subject, 'Please fill in your subject');
//   }
//   else {
//     handleError(subject, ''); 
//   }


//    //Message
//   const valueMessage = message.value.trim();
//   if(valueMessage == ''){
//     handleError(message, 'Please fill in your subject');
//   }
//   else {
//     handleError(message, ''); 
//   }

//   // Email
//   const valueEmail = email.value.trim();
//   if(valueEmail == ''){
//     handleError(email, 'Please fill in your email');
//   }
//   else if(!validateEmail(valueEmail)){
//     // !validateEmail - not right format for reg email
//     // validate email
//     handleError(email, 'Please fill right format for email');
//   }
//   else{
//     handleError(email, '')
//   }
// }

//   // Submit form
//   confirm.addEventListener("click", function(){
//     checkInput();
//   })
// }
// validateForm()

// /* Accordion */
// let acc = document.querySelectorAll(".accordion"),
//     panels = document.querySelectorAll(".panel"),
//     plusIcons = document.querySelectorAll(".plus-icon"),
//     scaccordion = document.getElementsByClassName("scaccordion"),
//     activeIndex = null;

// for (let i = 0; i < acc.length; i++) {
//   acc[i].addEventListener("click", function() {
//     if (activeIndex !== null && activeIndex !== i) {
//       // Close the previously opened accordion
//       acc[activeIndex].classList.remove("active");
//       panels[activeIndex].style.display = "none";
//       plusIcons[activeIndex].classList.remove("--active");
//     }

//     if (activeIndex === i && acc[activeIndex].classList.contains("active")) {
//       // Toggle the clicked accordion closed
//       acc[activeIndex].classList.remove("active");
//       panels[activeIndex].style.display = "none";
//       plusIcons[activeIndex].classList.remove("--active");
//       activeIndex = null;
//     } 
//     else {
//       // Open the clicked accordion
//       acc[i].classList.add("active");
//       panels[i].style.display = "block";
//       plusIcons[i].classList.add("--active");
//       activeIndex = i;
//     }
//   });
// }

// /* Handle Video */
// function handleVideo() {
//   let btnVideo = document.querySelector('.scstart__video'),
//     modalVideo = document.querySelector('.popupvideo'),
//     iframeModalVideo = document.querySelector('.popupvideo .popupvideo__inner .popupvideo__inner-frame iframe'),
//     btnClose = document.querySelector('.popupvideo .popupvideo__inner .close__btn');

//   btnVideo.addEventListener('click', function () {
//     // Show Modal
//     modalVideo.classList.add('--active');

//     // Get Data Id
//     let dataId = btnVideo.getAttribute('data-video-src');
//     console.log(dataId);

//     // Set Id Iframe
//     iframeModalVideo.setAttribute('src', `https://www.youtube.com/embed/${dataId}?mute=1&autoplay=1`);
//   });

//   function closeModal() {
//     // Hide modal
//     modalVideo.classList.remove('--active');
//     // Empty entire iframe without sound
//     iframeModalVideo.setAttribute('src', '');
//   }

//   // Close Modal
//   btnClose.addEventListener('click', function () {
//     closeModal();
//   });

//   // Close when clicking outside background
//   modalVideo.addEventListener('click', function () {
//     closeModal();
//   });
// }
// handleVideo();

/* Handle Testimonial */
// function handlerTestimonial(){
// //Create Slider
// var slider = document.querySelector('.card__list');
// var flktySlider = new Flickity( 
//   slider, 
//   {
//   // options
//   cellAlign: 'left',
//   contain: true,
//   draggable:'>1',
//   prevNextButtons: false,
//   wrapAround: true,
//   pageDots: false,
//   freeScroll: true,
//   autoPlay: 1000,

//   on: {
//     ready: function() {
//       console.log('Flickity is ready');
//       handleDotsSlider();
//     },
//     change: function( index ) {
//       console.log( 'Slide changed to' + index );
//       handlePageSlider(index)
//     }
//   }
// });
// }

// function handlerTestimonial() {
//     const testimonial = document.querySelector('.card__list');
//     if (testimonial) { // Kiểm tra xem phần tử có tồn tại trước khi tạo slider
//         let slider = new FlickityResponsive(testimonial, { // Giả sử tên đúng là Flickity
//             // options
//             cellAlign: 'center',
//             contain: true,
//             draggable: '>1', // chỉ kích hoạt khi có nhiều hơn 1 cell
//             freeScroll: true,
//             groupCells: 2,
//             wrapAround: true,
//             prevNextButtons: false,
//             responsive: [
//                 {
//                     breakpoint: 1200,
//                     settings: {
//                         cellAlign: 'left',
//                         groupCells: 1,
//                     }
//                 }
//             ]
//         });

//         // Đảm bảo slider cập nhật thiết lập đáp ứng khi thay đổi kích thước cửa sổ
//         window.addEventListener('resize', function () {
//             slider.resize();
//         });
//     }
// }
// handlerTestimonial();

function handleSliderCarousel(){
//Create Slider
var slider = document.querySelector('.card__list');
var flktySlider = new Flickity( 
  slider, 
  {
  // options
  cellAlign: 'left',
  contain: true,
  draggable:'>1',
  prevNextButtons: true,
  wrapAround: true,
  pageDots: true,
  freeScroll: true,
  // fade: true,
});
  //   flktySlider.on('scroll', function (progress) {
  //   var progressBar = document.querySelector('.sccarousel__slide-bar');
  //   progressBar.style.width = progress * 100 + '%';
  // });
}

/* Make sure to load the browser first for slide functions */
window.addEventListener('load', ()=>{
handleSliderCarousel();
})

/* Testimonial - Textbox */
window.addEventListener('load', function() {
  let testimonialCards = document.querySelectorAll('.testimonial');
  let maxHeight = 0;
  
  // Find the maximum height among all testimonial cards
  testimonialCards.forEach(function(card) {
    let cardHeight = card.offsetHeight;
    if (cardHeight > maxHeight) {
      maxHeight = cardHeight;
    }
  });
  
  // Set the maximum height for all testimonial cards
  testimonialCards.forEach(function(card) {
    card.style.height = maxHeight + 'px';
  });
});