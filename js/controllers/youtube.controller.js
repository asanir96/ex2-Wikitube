'use strict'

function onInit() {
    const elSearchForm = document.querySelector('.search-form')
    onSearch(elSearchForm)
}

function onSearch(elSearchForm, ev = null) {
    if (ev && ev.type === 'submit') ev.preventDefault()

    const elSearchBar = elSearchForm.querySelector('.search-bar')

    console.log(elSearchBar.value)

    getVideos(elSearchBar.value)
        .then(videos => renderVideos(videos))
        .catch(err => console.log(err))
}

function renderVideos(videos) {
    const elVideoResults = document.querySelector('.video-results')
    console.log(elVideoResults)
    const strHTML = videos.map(video => {
        console.log(video)
        return `
        <div class="result-card">
            <img src="" alt="">
            <h2 class="result-title">${video.snippet.title}</h2>
        </div>
        `
    }).join('')

    elVideoResults.innerHTML = strHTML
}