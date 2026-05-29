var form = document.getElementById('bookmarkForm');
var bookmarkList = document.getElementById('bookmarksList');
var currentFilter = "All";
const filterButtons = document.querySelectorAll('.filter-buttons button');

let bookmarks = [];

function addBookmark(e){
    var websiteTitle = document.getElementById('websiteTitle').value;
    var websiteUrl = document.getElementById('websiteUrl').value;
    var category = document.getElementById('category').value;

    const newBookmark = {
        id : Date.now(),
        title : websiteTitle,
        url : websiteUrl,
        category : category
    };

    bookmarks.push(newBookmark);
    e.preventDefault();

    saveBookmarks();
    renderBookmarks();
    form.reset();
}

form.addEventListener('submit', addBookmark);

function renderBookmarks(){
    var filteredBookmarks = filterBookmarks(currentFilter);
    if(filteredBookmarks.length === 0){
        bookmarkList.innerHTML = '<p>No bookmarks added yet.</p>';
        return;
    }else {
    bookmarkList.innerHTML = '';
    filteredBookmarks.forEach(bookmark => {
        const bookmarkElement = document.createElement('div');
        bookmarkElement.className = 'bookmark-item';
        
        
        const bookmarkInfo = document.createElement('div');
        bookmarkInfo.className = 'bookmark-info';

        const bookmarkCategory = document.createElement('div');
        bookmarkCategory.className = 'bookmark-category';

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-button';
        deleteButton.addEventListener('click', () => {
            bookmarks = bookmarks.filter(b => b.id !== bookmark.id);
            saveBookmarks();
            renderBookmarks();
        });
        
        bookmarkInfo.innerHTML = `
            <h3>${bookmark.title}</h3>
            <a href="${bookmark.url}" target="_blank">${bookmark.url}</a>`;
        bookmarkCategory.textContent = bookmark.category;
        bookmarkInfo.appendChild(bookmarkCategory);
        bookmarkElement.appendChild(bookmarkInfo);
        bookmarkElement.appendChild(deleteButton);
        bookmarkList.appendChild(bookmarkElement);
    });
}
 
}

function filterBookmarks(categoryFilter){
    if (categoryFilter === "All"){
        return bookmarks;
    }else{
        return bookmarks.filter(bookmark => bookmark.category === categoryFilter);
    }
}

function init(){
    loadBookmarks();
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.classList.add('active');
            filterButtons.forEach(btn => {
                if (btn !== button){
                    btn.classList.remove('active');
                }
            });
            currentFilter = button.dataset.category;
            renderBookmarks();
        });
    });
}

document.addEventListener('DOMContentLoaded', init);

const DEFAULT_SETTINGS = Object.freeze({
    storageKey: "bookmarksData",

    categories: [
        "Work",
        "Study",
        "Entertainment"
    ],

    defaultCategory: "Work"
});

function saveBookmarks(){
    localStorage.setItem(DEFAULT_SETTINGS.storageKey, JSON.stringify(bookmarks));
}

function loadBookmarks(){
    const storedBookmarks = localStorage.getItem(DEFAULT_SETTINGS.storageKey);
    if (storedBookmarks){
        bookmarks = JSON.parse(storedBookmarks);
    }else{
        bookmarks = [];
    }
}