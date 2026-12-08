const artworks=Object.freeze({home:{file:'botanical.png',alt:'水墨花枝与朱砂花蕊'},seasons:{file:'landscape.png',alt:'淡彩远山与水岸'},shop:{file:'tea.png',alt:'青瓷茶盏与枝叶'},profile:{file:'orchid.png',alt:'墨兰与竹叶'}});
function resolveArtwork(key){const art=artworks[key];return art?{src:'/assets/song/'+art.file,alt:art.alt}:null;}
const tokens=Object.freeze({paper:'#F7F5EF',ink:'#263C35',deepInk:'#192A23',celadon:'#DCE8E0',accent:'#A34338',primary:'#315E50',gold:'#D3AA60',minTapPx:48});
module.exports={artworks,resolveArtwork,tokens};