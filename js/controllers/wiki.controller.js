'use strict'

function searchWikis(value) {
    getWikis(value)
        .then(res => renderWikis(res))
        .catch(err => console.log(err))
}

function renderWikis(entries) {
    console.log(entries)
    const elWikiResults = document.querySelector('.wiki-results')

    const strHTML = entries.map(entry => {
        return `
        <div class="wiki-card" >            
            <h2 class="video-title">${entry.title}</h2>
            
            <p>${entry.snippet}</p>

        </div>
        `
    }).join('')

    elWikiResults.innerHTML = strHTML
}