let SUPABASE_URL = "https://fciuxmpgcqdpiepuzicy.supabase.co";
let SUPABASE_ANON_KEY = "sb_publishable_4zoK6LDoM7rPpeK9oiMB_w_v0xxC6ZU";
var _supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


var cardBg = "assets/img-1.jpg"; 
var editMode = false;
var editId = null;

// 1. Page Load hote hi data dikhana
window.addEventListener("DOMContentLoaded", async () => {
    fetchPosts();
});

// --- Posts Fetch Karne ka Function ---
async function fetchPosts() {
    try {
        const { data, error } = await _supabase
            .from("My Post-App")
            .select("*")
            .order('id', { ascending: false });

        if (error) throw error;

        var postsDiv = document.getElementById("posts");
        var postsSection = document.getElementById("postsSection");
        
        postsDiv.innerHTML = ""; 

        if (data.length > 0) {
            postsSection.style.display = "block"; // Data hai toh section dikhao
            data.forEach((post) => {
                postsDiv.innerHTML += `
                    <div class="card m-2 shadow">
                        <div style="background-image: url('${post.img_url}'); background-size: cover; min-height: 120px;" class="card-body p-3">
                            <h5 class="card-title text-white bg-dark d-inline-block p-1">${post.title}</h5>
                            <p class="card-text text-white bg-dark p-1">${post.description}</p>
                        </div>
                        <div class="d-flex justify-content-end p-2 bg-light">
                            <button onclick="editPost(event, ${post.id})" class="btn btn-success btn-sm me-2">Edit</button>
                            <button onclick="deletePost(event, ${post.id})" class="btn btn-danger btn-sm">Delete</button>
                        </div>
                    </div>`;
            });
        }
    } catch (error) {
        console.error("Fetch Error:", error.message);
    }
}

// 2. Post / Update Function
async function post() {
    var title = document.getElementById("title").value;
    var description = document.getElementById("description").value;

    if (!title.trim() || !description.trim()) {
        return Swal.fire("Error", "Title aur Description likhein!", "error");
    }

    try {
        if (editMode) {
            // UPDATE Logic
            const { error } = await _supabase
                .from("My Post-App")
                .update({ title, description, img_url: cardBg })
                .eq("id", editId);

            if (error) throw error;
            Swal.fire("Updated!", "Post theek ho gaya!", "success");
        } else {
            // INSERT Logic
            const { error } = await _supabase
                .from("My Post-App")
                .insert({ title, description, img_url: cardBg });

            if (error) throw error;
            Swal.fire("Posted!", "Naya post save ho gaya!", "success");
        }

        resetUI(); // Form khali karein aur posts dikhayein
        fetchPosts(); // Refresh list

    } catch (error) {
        Swal.fire("Error", error.message, "error");
    }
}

// 3. Delete Function
async function deletePost(event, id) {
    try {
        const { error } = await _supabase.from("post").delete().eq("id", id);
        if (error) throw error;

        event.target.closest(".card").remove();
        Swal.fire("Deleted!", "Post khatam!", "success");
    } catch (error) {
        console.error("Delete Error:", error.message);
    }
}

// 4. Edit Function
function editPost(event, id) {
    var card = event.target.closest(".card");
    var title = card.querySelector(".card-title").innerText;
    var desc = card.querySelector(".card-text").innerText;

    document.getElementById("title").value = title;
    document.getElementById("description").value = desc;

    // UI Switches
    document.getElementById("formDiv").style.display = "block";
    document.getElementById("postsSection").style.display = "none";

    editMode = true;
    editId = id;
}

// --- Helpers ---
function showForm() {
    document.getElementById("formDiv").style.display = "block";
    document.getElementById("postsSection").style.display = "none";
}

function resetUI() {
    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("formDiv").style.display = "none";
    document.getElementById("postsSection").style.display = "block";
    editMode = false;
    editId = null;
}

function selectImg(src) {
    cardBg = src;
    var images = document.querySelectorAll(".bgImg");
    images.forEach(img => img.classList.remove("selectedImg"));
    event.target.classList.add("selectedImg");
}

function changeTheme() {
    document.body.classList.toggle("bg-secondary");
    document.body.classList.toggle("text-white");
}