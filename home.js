// const currentUser = JSON.parse(localStorage.getItem('currentUser'));

// if(!currentUser) {
//     window.location.href = "index.html";
// }
// else{
//     document.getElementById('user-welcome').innerText = `welcome ${currentUser.name} !`;
// }
const createPost = document.getElementById('createpost');
const postbox = document.querySelector('.create-post-box');
const postAction = document.getElementById('post');
const postContent = document.getElementById('post-content');
const postImg = document.getElementById('post-img');
const feedContainer = document.querySelector('.post-container');
const logout = document.getElementById('logout');


createPost.addEventListener('click', () => {
    if (postbox.style.display === 'none') {
        postbox.style.display = 'block';
        createPost.textContent = "Close"
    }
    else {
        postbox.style.display = 'none';
        createPost.textContent = 'Create post';
    }
})

postAction.addEventListener('click', () => {
    const text = postContent.value;
    const imageFile = postImg.files[0];

    if (text.trim() === "" && !imageFile) {
        alert("Please fill all fields");
        return;
    }

    const postDiv = document.createElement('div');
    postDiv.classList.add('user-post');

    if (imageFile) {
        const reader = new FileReader();
        reader.onload = function (e) {
            // Yahan 'imgHtml' variable use ho raha hai
            const imgHtml = `<img src="${e.target.result}" style="max-width:100%; margin-top:10px; border-radius:8px;">`;
            renderPost(text, imgHtml, postDiv); // Fix: imgHtml pass karein
        }
        reader.readAsDataURL(imageFile);
    } else {
        renderPost(text, '', postDiv);
    }
});

function renderPost(text, imgTag, container) {
    container.innerHTML = `
    <div style="border: 1px solid #ddd; padding: 15px; margin-bottom: 20px; border-radius: 10px; background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
            <p style="font-family: 'Open Sans', sans-serif; font-size: 16px;">${text}</p>
            ${imgTag}
            <div style="margin-top: 10px; border-top: 1px solid #eee; padding-top: 10px;">
                <button class="like-btn" style="background: none; border: none; cursor: pointer; color: #1877f2; font-weight: bold;">
                    <i class="fa-regular fa-thumbs-up"></i> Like
                </button>
            </div>
        </div>
    `;

    feedContainer.prepend(container);

    // Form reset logic
    postContent.value = "";
    postImg.value = "";
    postbox.style.display = 'none';
    createPost.textContent = 'Create post';
}

logout.addEventListener('click' , ()  => {
    alert("you are logging out");
    window.location.href = "index.html"
}) 