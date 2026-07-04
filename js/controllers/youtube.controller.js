'use strict'

function onInit() {
    const searchPlaceholder = document.querySelector('.search-bar').placeholder
    onGetVideos(searchPlaceholder)
}

function onGetVideos(searchTerm) {
    console.log(getVideos(searchTerm))
    getVideos(searchTerm)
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
    
    elVideoResults.innerHTML= strHTML
}