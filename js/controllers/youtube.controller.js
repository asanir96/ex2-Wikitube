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

    const strHTML = videos.map(video => {
        return `
        <div class="result-card">
            <img src="${video.thumbnail.url}" alt=""/>
            <h2 class="result-title">${video.title}</h2>
        </div>
        `
    }).join('')

    elVideoResults.innerHTML = strHTML

 
    const videoURL = `https://www.youtube-nocookie.com/embed/${videos[0].id}`
    renderVideoPlayer(videoURL)
}

function renderVideoPlayer(url) {
    console.log('url',url)
    console.log(document.querySelector('.embedded-yt'))
    document.querySelector('.video-player').innerHTML =`
        <iframe class="embedded-yt" 
            width="420" 
            height="315" 
            src="${url}" 
            title="YouTube video player"
            referrerPolicy="strict-origin-when-cross-origin"
>
            </iframe>
    `
    
}