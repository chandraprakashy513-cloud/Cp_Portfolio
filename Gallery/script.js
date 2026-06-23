const gallery = document.getElementById("gallery");
const imageInput = document.getElementById("imageInput");
const count = document.getElementById("count");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let images = JSON.parse(localStorage.getItem("galleryImages")) || [];
let currentIndex = 0;

function saveImages(){
    localStorage.setItem("galleryImages", JSON.stringify(images));
}

function updateCount(){
    count.textContent = images.length;
}

function renderGallery(){

    gallery.innerHTML="";

    images.forEach((src,index)=>{

        const box=document.createElement("div");
        box.classList.add("image-box");

        const img=document.createElement("img");
        img.src=src;

        img.onclick=()=>{
            currentIndex=index;
            openLightbox();
        };

        const del=document.createElement("button");
        del.textContent="❌";
        del.classList.add("delete-btn");

        del.onclick=()=>{
            images.splice(index,1);
            saveImages();
            renderGallery();
        };

        box.appendChild(img);
        box.appendChild(del);

        gallery.appendChild(box);
    });

    updateCount();
}

function addImages(files){

    [...files].forEach(file=>{

        if(file.type.startsWith("image/")){

            const reader=new FileReader();

            reader.onload=(e)=>{
                images.push(e.target.result);
                saveImages();
                renderGallery();
            };

            reader.readAsDataURL(file);
        }
    });
}

imageInput.addEventListener("change",(e)=>{
    addImages(e.target.files);
});

const dropArea=document.getElementById("dropArea");

dropArea.addEventListener("dragover",(e)=>{
    e.preventDefault();
});

dropArea.addEventListener("drop",(e)=>{
    e.preventDefault();
    addImages(e.dataTransfer.files);
});

function openLightbox(){
    lightbox.style.display="flex";
    lightboxImg.src=images[currentIndex];
}

document.querySelector(".close").onclick=()=>{
    lightbox.style.display="none";
};

document.querySelector(".prev").onclick=()=>{
    currentIndex=(currentIndex-1+images.length)%images.length;
    lightboxImg.src=images[currentIndex];
};

document.querySelector(".next").onclick=()=>{
    currentIndex=(currentIndex+1)%images.length;
    lightboxImg.src=images[currentIndex];
};

document.getElementById("themeBtn").onclick=()=>{
    document.body.classList.toggle("dark");
};

renderGallery();