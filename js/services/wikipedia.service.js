'use strict'

const url = 'https://en.wikipedia.org/w/api.php?origin=*&action=query&list=search&srsearch=beatles&format=json'
const WIKI_STORAGE_KEY = 'wiki_entries'
var gWikiCache = loadFromStorage(WIKI_STORAGE_KEY) || {}

function getWikis(searchTerm) {
    if (gWikiCache[searchTerm]) {
        console.log('Retreiving from cache')

        const structuredData = _structureVideoData(gWikiCache[searchTerm])
        return Promise.resolve(structuredData)
    }

    console.log('Retreiving from network')
    const wikipediaURL = `
https://en.wikipedia.org/w/api.php?origin=*&action=query&list=search&srsearch=${searchTerm}&format=json
`

    return axios.get(wikipediaURL)
        .then(res => {
            return _structureWikiData(res.data.query.search)
        })
        .catch(err => {
            console.log(err)
            throw 'Oops, something went wrong!'
        })
}


function _structureWikiData(entries) {
    const structuredWiki = entries.map(entry => {
        return {
            pageId: entry.pageid,
            title: entry.title,
            snippet: entry.snippet,
            url: `https://en.wikipedia.org/wiki/${entry.title.replaceAll(' ','_')}`
        }
    })
    return structuredWiki

}