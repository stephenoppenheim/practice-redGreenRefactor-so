

function vowelCount(str) {
    if(typeof str !== 'string') return -1;

    const listVowels = 'aeiouAEIOU';
    let numVowel = 0;



    for(let char of str) {
        if(listVowels.includes(char)) {
            numVowel++
        }
    }

    return numVowel;
}

module.exports = {
    vowelCount
}