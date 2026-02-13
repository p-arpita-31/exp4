// Shared Cat Data (Constant Variable)
const CATS = [
    {
        name: "Persian",
        image: "https://images.unsplash.com/photo-1561948955-570b270e7c36",
        desc: "Persian cats are calm, affectionate, and known for their long luxurious fur."
    },
    {
        name: "Siamese",
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6",
        desc: "Siamese cats are intelligent, vocal, and have striking blue eyes."
    },
    {
        name: "Maine Coon",
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5",
        desc: "Maine Coons are large, friendly cats with thick water-resistant coats."
    },
    {
        name: "Bengal",
        image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
        desc: "Bengals are energetic cats with wild-looking spotted coats."
    },
    {
        name: "Golden Retriever",
        image: "https://images.unsplash.com/photo-1558788353-f76d92427f16",
        desc: "Golden Retriever are gentle dogs that love being held and cuddled."
    },
    {
        name: "British Shorthair",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
        desc: "British Shorthairs are calm, plush-coated cats with round faces."
    },
    {
        name: "Abyssinian",
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006",
        desc: "Abyssinians are playful, active cats with short ticked coats."
    },
    {
        name: "Scottish Fold",
        image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e",
        desc: "Scottish Folds are known for their unique folded ears and sweet nature."
    },
    {
        name: "Italian Greyhound",
        image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1",
        desc: "Italian Greyhound dogs have less hairs but are very affectionate, and love human attention."
    }
];

// Load Navbar & Footer
function loadComponent(id, file) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
        });
}

document.addEventListener("DOMContentLoaded", function () {
    loadComponent("navbar", "navbar.html");
    loadComponent("footer", "footer.html");

    if (document.getElementById("catRow")) {
        loadCats();
    }

    if (document.getElementById("detailsPage")) {
        loadDetails();
    }
});

// Load 3x3 Grid
function loadCats() {
    const row = document.getElementById("catRow");

    CATS.forEach((cat, index) => {
        row.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card cat-card">
                    <a href="details.html?id=${index}">
                        <img src="${cat.image}?auto=format&fit=crop&w=600&q=60"
                             class="card-img-top">
                    </a>
                    <div class="card-body text-center">
                        <h5 class="card-title">${cat.name}</h5>
                    </div>
                </div>
            </div>
        `;
    });
}

// Load Details Page
function loadDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (id !== null && CATS[id]) {
        const cat = CATS[id];

        document.getElementById("detailsTitle").innerText = cat.name;
        document.getElementById("detailsImage").src =
            cat.image + "?auto=format&fit=crop&w=900&q=60";
        document.getElementById("detailsDesc").innerText = cat.desc;
    }
}
