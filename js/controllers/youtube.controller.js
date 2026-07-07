'use strict'
var gCurrVideoUrl

function searchVideos(searchTerm) {
    getVideos(searchTerm)
        .then(videos => renderVideos(videos))
        .catch(err => console.log(err))
}

function renderVideos(videos) {
    const elVideoResults = document.querySelector('.video-results')

    const strHTML = videos.map(video => {
        return `
        <div class="data-card video-card video-card-layout" >
            
            <img class="video-thumbnail-default" src="${video.thumbnail.default.url}" alt=""/>
            <img class="video-thumbnail-medium" src="${video.thumbnail.medium.url}" alt=""/>
            
            <h2 class="video-title">${video.title}</h2>
            
            <button class="video-watch-btn" onclick="onSelectVideo('${video.id}')">
            Watch
                <i class="icon fa-solid fa-play"></i>
            </button>

        </div>
        `
    }).join('')

    elVideoResults.innerHTML = strHTML


    gCurrVideoUrl = `https://www.youtube-nocookie.com/embed/${videos[0].id}`
    // const videoURL = `https://www.youtube-nocookie.com/embed/${videos[0].id}`
    renderVideoPlayer(gCurrVideoUrl)
}

function renderVideoPlayer(url) {
    console.log('url', url)
    console.log(document.querySelector('.embedded-yt'))
    document.querySelector('.video-player').innerHTML = `
        <img class="loader position-absolute" src="/imgs/loader.svg" alt="">

        <iframe class="embedded-yt opacity-hidden" onload="adjustDisplay('loaded')"  
            width="${window.innerWidth <= 550 ? 320 : 420}" 
            height="${window.innerWidth <= 550 ? 240 : 315}" 
            src="${url}" 
            title="YouTube video player"
            allow="autoplay; encrypted-media"
            allowfullscreen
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

