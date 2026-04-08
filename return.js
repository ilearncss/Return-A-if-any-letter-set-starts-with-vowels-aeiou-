const s = 'adfgt';
const vowel = 'aeiou';
function getLetter(s){
  for(let i = 0; i<vowel.length; i++){
    if(vowel[i] === s[0]){
      return 'A'
    }
  }
}