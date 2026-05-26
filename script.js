// ============================================
// CHEESENET
// ============================================

// USUARIOS
let users = JSON.parse(localStorage.getItem('cheeseUsers')) || [];

// POSTS
let posts = JSON.parse(localStorage.getItem('cheesePosts')) || [
    {
        id: 1,
        user: 'Juan Pérez',
        avatar: 'J',
        image: 'https://images.unsplash.com/photo-1589819671369-6d130425abf0?w=400&h=300&fit=crop',
        content: '¡Mi queso artesanal favorito! 🧀',
        likes: 124,
        comments: [],
        time: '2 horas atrás'
    }
];

// REELS
let reels = JSON.parse(localStorage.getItem('cheeseReels')) || [];

// ============================================
// INICIALIZAR
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // INICIAL DEL USUARIO
    const currentUser = localStorage.getItem('currentUser');

    if (currentUser && document.getElementById('userInitial')) {

        document.getElementById('userInitial').textContent =
            currentUser.charAt(0).toUpperCase();

    }

    renderFeed();
    renderReels();

    // SOLO EN LOGIN
    if (document.getElementById('landingPage')) {
        showLandingPage();
    }

});

// ============================================
// MODALES
// ============================================

function openModal(type) {

    document.getElementById(type + 'Modal').style.display = 'flex';

}

function closeModal(type) {

    document.getElementById(type + 'Modal').style.display = 'none';

}

function switchModal(current, next) {

    closeModal(current);

    openModal(next);

}

// ============================================
// REGISTRO
// ============================================

document.getElementById('registerForm')?.addEventListener('submit', function(e) {

    e.preventDefault();

    const name = document.getElementById('regName').value.trim();

    const username = document.getElementById('regUsername').value.trim();

    const email = document.getElementById('regEmail').value.trim();

    const password = document.getElementById('regPassword').value;

    const confirmPassword = document.getElementById('regConfirmPassword').value;

    if (!name || !username || !email || !password || !confirmPassword) {

        alert('Completa todos los campos');

        return;

    }

    if (password !== confirmPassword) {

        alert('Las contraseñas no coinciden');

        return;

    }

    const existingUser = users.find(user =>
        user.username.toLowerCase() === username.toLowerCase()
    );

    if (existingUser) {

        alert('Ese usuario ya existe');

        return;

    }

    const newUser = {

        id: Date.now(),

        name,

        username,

        email,

        password

    };

    users.push(newUser);

    localStorage.setItem(
        'cheeseUsers',
        JSON.stringify(users)
    );

    alert('✅ Cuenta creada correctamente');

    closeModal('register');

    openModal('login');

});

// ============================================
// LOGIN
// ============================================

document.getElementById('loginForm')?.addEventListener('submit', function(e) {

    e.preventDefault();

    const username = document.getElementById('loginUsername').value.trim();

    const password = document.getElementById('loginPassword').value;

    const user = users.find(u =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password
    );

    if (!user) {

        alert('Usuario o contraseña incorrectos');

        return;

    }

    // GUARDAR USUARIO
    localStorage.setItem('currentUser', user.username);

    // IR AL INDEX
    window.location.href = "index.html";

});

// ============================================
// LANDING
// ============================================

function showLandingPage() {

    const landingPage = document.getElementById('landingPage');

    if (landingPage) {
        landingPage.style.display = 'block';
    }

}

// ============================================
// LOGOUT
// ============================================

function logout() {

    localStorage.removeItem('currentUser');

    window.location.href = "login.html";

}

// ============================================
// RENDER POSTS
// ============================================

function renderFeed() {

    const feed = document.getElementById('feed');

    if (!feed) return;

    feed.innerHTML = posts.map(post => `

        <div class="post-card">

            <div class="user-info">

                <div class="avatar">
                    ${post.avatar}
                </div>

                <div>

                    <strong>${post.user}</strong><br>

                    <small>${post.time}</small>

                </div>

            </div>

            <img src="${post.image}" class="post-image">

            <h3>${post.content}</h3>

            <!-- BOTONES -->
            <div class="post-actions">

                <button 
                    class="btn btn-secondary"
                    onclick="likePost(${post.id})"
                >
                    ❤️ ${post.likes}
                </button>

                <button 
                    class="btn btn-primary"
                    onclick="toggleComments(${post.id})"
                >
                    💬 ${post.comments.length}
                </button>

            </div>

            <!-- COMENTARIOS -->
            <div id="comments-${post.id}" style="margin-top:20px; display:none;">

                <div style="margin-bottom:15px;">

                    ${post.comments.map(comment => `

                        <div style="
                            background:#f3f4f6;
                            padding:10px;
                            border-radius:10px;
                            margin-bottom:10px;
                        ">

                            <strong>${comment.user}:</strong>
                            ${comment.text}

                        </div>

                    `).join('')}

                </div>

                <input
                    type="text"
                    id="commentInput-${post.id}"
                    placeholder="Escribe un comentario..."
                    style="
                        width:100%;
                        padding:12px;
                        border-radius:10px;
                        border:2px solid #ddd;
                        margin-bottom:10px;
                    "
                >

                <button
                    class="btn btn-primary full-width"
                    onclick="addComment(${post.id})"
                >
                    Comentar
                </button>

            </div>

        </div>

    `).join('');

}

// ============================================
// RENDER REELS
// ============================================

function renderReels() {

    const container =
        document.getElementById('reelsContainer');

    if (!container) return;

    container.innerHTML = reels.map(reel => `

        <div class="reel-card">

            <video
                class="reel-video"
                controls
                autoplay
                loop
            >
                <source src="${reel.video}">
            </video>

            <div class="reel-info">

                <strong>@${reel.user}</strong>

                <p>${reel.caption}</p>

                <button
    class="btn btn-secondary"
    onclick="likeReel(${reel.id})"
>
    ❤️ ${reel.likes}
</button>

<button
    class="btn btn-primary"
    onclick="toggleReelComments(${reel.id})"
>
    💬 ${reel.comments.length}
</button>

                </div>

                <div id="reel-comments-${reel.id}" style="display:none; margin-top:15px;">

    <div style="margin-bottom:15px;">

        ${reel.comments.map(comment => `

            <div style="
                background:#f3f4f6;
                padding:10px;
                border-radius:10px;
                margin-bottom:10px;
            ">

                <strong>${comment.user}:</strong>
                ${comment.text}

            </div>

        `).join('')}

    </div>

    <input
        type="text"
        id="reelCommentInput-${reel.id}"
        placeholder="Escribe un comentario..."
        style="
            width:100%;
            padding:12px;
            border-radius:10px;
            border:2px solid #ddd;
            margin-bottom:10px;
        "
    >

    <button
        class="btn btn-primary full-width"
        onclick="addReelComment(${reel.id})"
    >
        Comentar
    </button>

</div>

            </div>

        </div>

    `).join('');

}


// ============================================
// PUBLICAR
// ============================================

function openPublishModal() {

    const modal = `

    <div id="publishModal" class="modal" style="display:flex;">

        <div class="modal-content">

            <span class="close" onclick="closePublishModal()">
                &times;
            </span>

            <h2 class="form-title">
                🧀 Publicar queso
            </h2>

            <form id="publishForm">

                <div class="form-group">

                    <textarea
                        id="postText"
                        placeholder="¿Qué queso quieres compartir?"
                        required
                    ></textarea>

                </div>

                <div class="form-group">

                    <input
                        type="file"
                        id="postImage"
                        accept="image/*,video/*"
                    >

                </div>

                <button
                    type="submit"
                    class="btn btn-primary full-width"
                >

                    Publicar

                </button>

            </form>

        </div>

    </div>

    `;

    document.body.insertAdjacentHTML('beforeend', modal);

    document.getElementById('publishForm').addEventListener('submit', function(e) {

        e.preventDefault();

        const text = document.getElementById('postText').value;

        const imageInput = document.getElementById('postImage');

        const file = imageInput.files[0];

        const username =
            localStorage.getItem('currentUser') || 'Usuario';

       if (file) {

    const reader = new FileReader();

    reader.onload = function(event) {

        // SI ES VIDEO
        if (file.type.startsWith('video/')) {

            createReel(
                text,
                event.target.result,
                username
            );

        } else {

            // SI ES IMAGEN
            createPost(
                text,
                event.target.result,
                username
            );

        }

    };

    reader.readAsDataURL(file);

} else {

    createPost(
        text,
        'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400',
        username
    );

}

    });

}

// ============================================
// CREAR POST
// ============================================

function createPost(text, image, username) {

    const newPost = {

        id: Date.now(),

        user: username,

        avatar: username.charAt(0).toUpperCase(),

        image: image,

        content: text,

        likes: 0,

        comments: [],

        likedBy: [],

        time: 'Ahora mismo'

    };

    posts.unshift(newPost);

    localStorage.setItem(
        'cheesePosts',
        JSON.stringify(posts)
    );

    renderFeed();

    closePublishModal();

}

// ============================================
// CREAR REEL
// ============================================

function createReel(caption, video, username) {

    const newReel = {

        id: Date.now(),

        user: username,

        video: video,

        caption: caption,

        likes: 0,

        comments: [],

        likedBy: [],

        time: 'Ahora mismo'

    };

    reels.unshift(newReel);

    localStorage.setItem(
        'cheeseReels',
        JSON.stringify(reels)
    );

    renderReels();

    closePublishModal();

}

// ============================================
// CERRAR MODAL PUBLICAR
// ============================================

function closePublishModal() {

    const modal = document.getElementById('publishModal');

    if (modal) {

        modal.remove();

    }

}

// ============================================
// PERFIL
// ============================================

document.addEventListener('click', function(e) {

    // CLICK EN LA LETRA
    if (
        e.target.id === 'userInitial' ||
        e.target.id === 'userAvatar'
    ) {

        openProfile();

    }

});

function openProfile() {

    const username = localStorage.getItem('currentUser');

    const userPosts = posts.filter(
        post => post.user === username
    );

    let postsHTML = '';

    if (userPosts.length === 0) {

        postsHTML = `
            <p style="text-align:center;">
                No has publicado nada todavía 🧀
            </p>
        `;

    } else {

        postsHTML = userPosts.map(post => `

            <div class="post-card" style="margin-bottom:20px;">

                <img src="${post.image}" class="post-image">

                <h3>${post.content}</h3>

                <button
                    class="btn btn-secondary full-width"
                    onclick="deletePost(${post.id})"
                >

                    🗑️ Borrar publicación

                </button>

            </div>

        `).join('');

    }

    const modal = `

    <div id="profileModal" class="modal" style="display:flex;">

        <div class="modal-content">

            <span class="close" onclick="closeProfile()">
                &times;
            </span>

            <h2 class="form-title">
                👤 Mis publicaciones
            </h2>

            ${postsHTML}

        </div>

    </div>

    `;

    document.body.insertAdjacentHTML('beforeend', modal);

}

// ============================================
// CERRAR PERFIL
// ============================================

function closeProfile() {

    const modal = document.getElementById('profileModal');

    if (modal) {

        modal.remove();

    }

}

// ============================================
// BORRAR POST
// ============================================

function deletePost(id) {

    posts = posts.filter(post => post.id !== id);

    localStorage.setItem(
        'cheesePosts',
        JSON.stringify(posts)
    );

    renderFeed();

    closeProfile();

    openProfile();

}

// ============================================
// LIKES
// ============================================

// ============================================
// LIKES
// ============================================

function likePost(id) {

    const username =
        localStorage.getItem('currentUser');

    const post = posts.find(
        post => post.id === id
    );

    if (!post) return;

    // SI NO EXISTE
    if (!post.likedBy) {

        post.likedBy = [];

    }

    // SI YA DIO LIKE -> QUITAR
    if (post.likedBy.includes(username)) {

        post.likes--;

        post.likedBy = post.likedBy.filter(
            user => user !== username
        );

    } else {

        // DAR LIKE
        post.likes++;

        post.likedBy.push(username);

    }

    localStorage.setItem(
        'cheesePosts',
        JSON.stringify(posts)
    );

    renderFeed();

}

// ============================================
// MOSTRAR COMENTARIOS
// ============================================

function toggleComments(id) {

    const commentsBox =
        document.getElementById(`comments-${id}`);

    if (!commentsBox) return;

    if (commentsBox.style.display === 'none') {

        commentsBox.style.display = 'block';

    } else {

        commentsBox.style.display = 'none';

    }

}

// ============================================
// AGREGAR COMENTARIO
// ============================================

function addComment(id) {

    const input =
        document.getElementById(`commentInput-${id}`);

    const text = input.value.trim();

    if (!text) return;

    const username =
        localStorage.getItem('currentUser') || 'Usuario';

    const post = posts.find(post => post.id === id);

    if (!post) return;

    post.comments.push({
        user: username,
        text: text
    });

    localStorage.setItem(
        'cheesePosts',
        JSON.stringify(posts)
    );

    renderFeed();

}

// ============================================
// LIKE REEL
// ============================================

function likeReel(id) {

    const username =
        localStorage.getItem('currentUser');

    const reel = reels.find(
        reel => reel.id === id
    );

    if (!reel) return;

    if (!reel.likedBy) {

        reel.likedBy = [];

    }

    if (reel.likedBy.includes(username)) {

        reel.likes--;

        reel.likedBy = reel.likedBy.filter(
            user => user !== username
        );

    } else {

        reel.likes++;

        reel.likedBy.push(username);

    }

    localStorage.setItem(
        'cheeseReels',
        JSON.stringify(reels)
    );

    renderReels();

}

// ============================================
// MOSTRAR COMENTARIOS REEL
// ============================================

function toggleReelComments(id) {

    const commentsBox =
        document.getElementById(`reel-comments-${id}`);

    if (!commentsBox) return;

    if (commentsBox.style.display === 'none') {

        commentsBox.style.display = 'block';

    } else {

        commentsBox.style.display = 'none';

    }

}

// ============================================
// COMENTAR REEL
// ============================================

function addReelComment(id) {

    const input =
        document.getElementById(`reelCommentInput-${id}`);

    const text = input.value.trim();

    if (!text) return;

    const username =
        localStorage.getItem('currentUser') || 'Usuario';

    const reel = reels.find(
        reel => reel.id === id
    );

    if (!reel) return;

    reel.comments.push({
        user: username,
        text: text
    });

    localStorage.setItem(
        'cheeseReels',
        JSON.stringify(reels)
    );

    renderReels();

}