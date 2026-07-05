'use strict'

const url = 'https://en.wikipedia.org/w/api.php?origin=*&action=query&list=search&srsearch=beatles&format=json'
const WIKI_API_KEY = 'wiki_entries'
var gCache = loadFromStorage(WIKI_API_KEY) || {}

function getWikis(searchTerm) {
    if (gCache[searchTerm]) {
        console.log('Retreiving from cache')

        const structuredData = _structureVideoData(gCache[searchTerm])
        return Promise.resolve(structuredData)
    }

    console.log('Retreiving from network')
    const wikipediaURL = `
https://en.wikipedia.org/w/api.php?origin=*&action=query&list=search&srsearch=${searchTerm}&format=json`

    return axios.get(wikipediaURL)
        .then(res => {
            // const data = _filterResults(res)
            const structuredData = _structureWikiData(res.data.query.search)
            console.log(res)
            // gCache[searchTerm] = data
            // saveToStorage(STORAGE_KEY, gCache)

            return structuredData
        })
        .catch(err => {
            console.log(err)
            throw 'Oops, something went wrong!'
        })
}


function _structureWikiData(entries) {
    console.log(entries)
    const structuredWiki = entries.map(entry => {
        return {
            title: entry.title,
            snippet:entry.snippet
        }
    })
    console.log(structuredWiki)
    return structuredWiki

}