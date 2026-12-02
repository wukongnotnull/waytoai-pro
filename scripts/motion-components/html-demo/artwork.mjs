// Original artwork for the local workspace. Inline SVG keeps the reference
// self-contained and the preview independent of network and font services.
const svg = (viewBox, contents) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${contents}</svg>`

export const artwork = {
  'cathedral.webp': svg('0 0 240 360', `
    <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#152c46"/><stop offset="1" stop-color="#91605b"/></linearGradient></defs>
    <rect width="240" height="360" fill="url(#sky)"/><circle cx="156" cy="95" r="24" fill="#f5c783"/>
    <path d="M0 256 39 171l30 29 38-72 54 89 26-34 53 73v104H0Z" fill="#283e54"/>
    <path d="M0 288 50 248l49 21 54-47 87 49v89H0Z" fill="#1b3145"/>
    <path d="M0 310q65-32 140-12t100-1v63H0z" fill="#377079"/>
    <path d="M91 320h57m-79 16h95m12-25h28" stroke="#b4ded1" opacity=".45" stroke-width="2"/>`),
  'knight.webp': svg('0 0 240 360', `
    <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#243d5c"/><stop offset="1" stop-color="#ba7667"/></linearGradient></defs>
    <rect width="240" height="360" fill="url(#sky)"/><circle cx="170" cy="91" r="35" fill="#ffca82"/>
    <path d="M0 252 58 188l65 62 56-60 61 50v120H0Z" fill="#344661"/>
    <path d="M0 283q54-22 103-16t137-4v97H0Z" fill="#234759"/>
    <path d="M88 276h66l-15-125h-37z" fill="#eee2c4"/><path d="M96 214h51l-5-36h-41zM90 263h62l-4-28H93z" fill="#d57257"/>
    <path d="M97 149h47v-27H97z" fill="#ffe1a4"/><path d="m90 124 31-39 30 39z" fill="#c45550"/>
    <path d="M117 126v22m-23 5h53" stroke="#243d5c" stroke-width="3"/>
    <path d="M0 318q72-39 137-25t103 1v66H0z" fill="#1a2939"/>
    <path d="m173 309 35-3m-52 16 69-5m-183 21 47-4" stroke="#8bb2bc" stroke-width="2" opacity=".6"/>`),
  'avatar.webp': svg('0 0 24 24', '<rect width="24" height="24" rx="12" fill="#6575a6"/><path d="M4 20a8 8 0 0 1 16 0" fill="#f7c99c"/><circle cx="12" cy="8" r="4" fill="#f7c99c"/>'),
}
