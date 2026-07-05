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
        <div class="video-card" >
            
            <img src="${video.thumbnail.url}" alt=""/>
            
            <h2 class="video-title">${video.title}</h2>
            
            <button class="video-watch-btn" onclick="onSelectVideo('${video.id}')">
                <i class="fa-brands fa-youtube"></i>
            </button>

        </div>
        `
    }).join('')

    elVideoResults.innerHTML = strHTML


    const videoURL = `https://www.youtube-nocookie.com/embed/${videos[0].id}`
    renderVideoPlayer(videoURL)
}

function renderVideoPlayer(url) {
    console.log('url', url)
    console.log(document.querySelector('.embedded-yt'))
    document.querySelector('.video-player').innerHTML = `
        <img class="loader position-absolute" src="/imgs/loader.svg" alt="">

        <iframe onload="adjustDisplay('loaded')" class="embedded-yt opacity-hidden" 
            width="420" 
            height="315" 
            src="${url}" 
            title="YouTube video player"
            referrerPolicy="strict-origin-when-cross-origin">
        </iframe>
    `
    adjustDisplay('loading')
}

function adjustDisplay(status) {
    const elLoader = document.querySelector('.loader')
    const elPlayer = document.querySelector('.embedded-yt')

    if (status === 'loaded') {
        elPlayer.classList.remove('opacity-hidden')
        elLoader.classList.add('opacity-hidden')
    } else if (status === 'loading') {
        elPlayer.classList.add('opacity-hidden')
        elLoader.classList.remove('opacity-hidden')
    }

}
function onSelectVideo(videoId) {
    const videoURL = `https://www.youtube-nocookie.com/embed/${videoId}`

    renderVideoPlayer(videoURL)
}

