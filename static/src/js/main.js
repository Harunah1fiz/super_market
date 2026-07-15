
document.addEventListener("DOMContentLoaded", () => {
let accBtn = document.querySelector('#menu-btn');
const panel = accBtn.nextElementSibling;
let navigation = document.querySelector('.navigation')
const sideBtnEle = document.querySelector('#toggle-sidebar')
const asideEle = document.querySelector('#aside')
const parentHeaderEle = document.querySelector('#top-bar')
const LogoEle = document.querySelector('#logo-lg')
const LogoSmEle = document.querySelector('#logo-sm')

const input = document.getElementById('product-image');
const holder = document.querySelector('.image-holder');
let checked = false


// online and offline status



 // Tab Menu
  const tabs = document.querySelectorAll('.tab-link')
  
//Image preview
// input.addEventListener('change', function(){
//   const file = this.files[0];
//   let name = file.name
//  let itemName = `${file.name.split('.')[0].split(' ')[0]}_product`;

//   const imageUrl = URL.createObjectURL(file);
//   const fileSize = (file.size/1024).toFixed(2) + 'KB';

//   holder.innerHTML = `
//         <div class="imageContainer flex flex-col  rounded-md  w-40">
//           <figure class="flex justify-center">
//           <img src="${imageUrl}" alt="Upload" class="w-30 h-30 object-cover mb-2">
//           </figure>
//           <div class="text-sm border-gray-300 border-t border-b pt-2 pb-2 font-bold ">
//               <p>${itemName}</p>
//               <span>${fileSize}</span>
//           </div>
//           <button class="hover:text-red-400 remove-image">remove Image</button>
//         </div>
//   `
//   lucide.createIcons();

//   holder.querySelector('.remove-image').addEventListener('click', (e) => {
//         e.preventDefault();
      
//         input.value = '';
//         holder.innerHTML = `
//             <div class="flex flex-col items-center text-gray-400">
//                 <p>click to upload image</p>
//                 <i data-lucide="image-plus" class="w-10 h-10"></i>
//             </div>
//         `;
//         lucide.createIcons();
//     });

// })
function openMenu(){
  accBtn.classList.add('active');
  panel.style.maxHeight = panel.scrollHeight + "px"
}

function closeMenu(){
  accBtn.classList.remove('active');
  panel.style.maxHeight = null
}
if(panel.querySelector('.active')){
  openMenu();
}

accBtn.addEventListener('click', function(e){
  if(this.classList.contains('active')){
    closeMenu()
    
  }
  else{
    openMenu();
  }
})






const mouseOverHandler = function () {
    this.classList.remove('active');
};

const mouseOutHandler = function () {
    this.classList.add('active');
};

parentHeaderEle.addEventListener('click', function (e) { 
    const toggleBtn = e.target.closest('#toggle-sidebar');
    const profileDet = e.target.closest("#profile-detail");
    const notification = e.target.closest("#notification");
    
    if (!(toggleBtn || profileDet || notification)) return;

    if (toggleBtn) {
        checked = !checked; // toggle checked
        asideEle.classList.toggle('active');
        console.log(checked);

        if (checked) {
            console.log(LogoEle,LogoSmEle);
        // add listeners
        LogoEle.classList.add('hidden');
        LogoSmEle.classList.remove('hidden');
        asideEle.addEventListener('mouseover', mouseOverHandler);
        asideEle.addEventListener('mouseout', mouseOutHandler);
        } else {
        // remove listeners
        LogoEle.classList.remove('hidden');
        LogoSmEle.classList.add('hidden');
        asideEle.removeEventListener('mouseover', mouseOverHandler);
        asideEle.removeEventListener('mouseout', mouseOutHandler);
        }
    }

    if (profileDet) {
        const userMenu = document.querySelector('.user-menu');
        userMenu.classList.toggle('active');
    }
});




  const overlay = document.querySelector(".modal-overlay");
  const modals = document.querySelectorAll(".modal");
  const openButtons = document.querySelectorAll("[data-modal]");
  const closeButtons = document.querySelectorAll(".close-modal, .modal-close, .cancelChanges");

  // // Open modal
  // openButtons.forEach(btn => {
  //   btn.addEventListener("click", () => {
  //     const modalName = btn.dataset.modal;
  //     openModal(modalName);
  //   });
  // });

  // // Close modal buttons
  // closeButtons?.forEach(btn => {
  //   btn.addEventListener("click", closeAllModals);
  // });

  // // Click overlay closes modal
  // overlay?.addEventListener("click", closeAllModals);

  // ESC key closes modal
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeAllModals();
  });

  function openModal(name) {
    closeAllModals(); // ensure only one modal opens
    const modal = document.querySelector(`.modal[data-modal="${name}"]`);
    if (!modal) return;

    overlay.classList.remove("hidden");
    modal.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  function closeAllModals() {
    overlay.classList.add("hidden");
    modals.forEach(modal => modal.classList.add("hidden"));
    document.body.classList.remove("overflow-hidden");
  }

})
