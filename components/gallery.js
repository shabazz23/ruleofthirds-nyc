// Work shot in the space, shown on /gallery in the order listed.
//
// Each piece is a looping clip (or a still image) that links out when clicked.
// A piece with several links uses `links` instead of href/linkLabel; they
// appear as a small menu over the clip on hover (always shown on phones).
// Pieces pack into a tight mosaic on a three-column grid; `shape` sets each
// frame: 'wide' (two columns, 2:1), 'full' (all three columns, 21:9),
// 'square' (one cell), 'tall' (one column, 4:5) or 'portrait' (one column,
// two rows high, for phone video); `ratio` overrides the frame's shape.
// A piece with neither href nor links is shown without a link.
// List order decides placement, so arrange entries to fill the grid.
// Put files in public/gallery/ and add an entry:
//
//   {
//     title: 'Song Title',                      // optional
//     titleEm: 'in italics',                    // optional, set in the serif italic after the title
//     artist: 'Artist Name',                    // optional
//     kind: 'Music Video',                      // small label above the title
//     shape: 'wide',                            // 'wide', 'full', 'square', 'tall' or 'portrait'
//     ratio: '16 / 9',                          // optional, wide, full or tall frames
//     href: 'https://www.youtube.com/watch?v=…',
//     linkLabel: 'Watch on YouTube',            // shown on hover
//     // or: links: [{ label: 'Instagram', href: '…' }, { label: 'Shop', href: '…' }],
//     credit: { label: 'Shot by', name: '@handle', href: '…' }, // optional, shown with the links
//     video: { mp4: '/gallery/x.mp4', webm: '/gallery/x.webm' }, // or image: '/gallery/x.jpg'
//     poster: '/gallery/x-poster.jpg',          // first frame / fallback still
//   },
export const GALLERY = [
  {
    shape: 'full',
    ratio: '2 / 1',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/blackfolksrock/' },
      { label: 'Add your business', href: 'https://blackfolksrock.kinsta.cloud/add-your-business/' },
    ],
    image: '/gallery/black-folks-rock.jpg',
    alt: 'Black Folks Rock group photo in the loft',
  },
  {
    shape: 'wide',
    href: 'https://www.youtube.com/watch?v=gTep-8LflL4',
    linkLabel: 'Watch on YouTube',
    video: { mp4: '/gallery/music-video.mp4', webm: '/gallery/music-video.webm' },
    poster: '/gallery/music-video-poster.jpg',
  },
  {
    shape: 'portrait',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/lgtgcollective/' },
      { label: 'Linktree', href: 'https://linktr.ee/letgotogrow.co' },
    ],
    credit: { label: 'Shot by', name: '@chillzoeee', href: 'https://www.instagram.com/chillzoeee/' },
    video: { mp4: '/gallery/let-go-to-grow.mp4', webm: '/gallery/let-go-to-grow.webm' },
    poster: '/gallery/let-go-to-grow-poster.jpg',
  },
  {
    shape: 'square',
    href: 'https://www.expressyourselfblackman.com/',
    linkLabel: 'Visit the site',
    video: { mp4: '/gallery/express-yourself.mp4', webm: '/gallery/express-yourself.webm' },
    poster: '/gallery/express-yourself-poster.jpg',
  },
  {
    shape: 'square',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/rene.vision/' },
      { label: 'Website', href: 'https://www.renevision.net/' },
    ],
    credit: { label: 'Shot by', name: 'Rene Vision', href: 'https://www.instagram.com/rene.vision/' },
    image: '/gallery/record-wall.jpg',
    alt: 'Ella Fitzgerald and Mr. Appleton records on the wall under a slim light',
  },
  {
    shape: 'portrait',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/chefmarie.a__/' },
      { label: 'Substack', href: 'https://chefmariea1.substack.com/' },
      { label: 'Linktree', href: 'https://linktr.ee/Zoeskitchen' },
    ],
    video: { mp4: '/gallery/chef-marie.mp4', webm: '/gallery/chef-marie.webm' },
    poster: '/gallery/chef-marie-poster.jpg',
  },
  {
    shape: 'portrait',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/reel/Da6FJvOsCxy/' },
      { label: 'YouTube', href: 'https://www.youtube.com/@KepLockhart' },
    ],
    credit: { label: 'Shot by', name: '@seene.riley', href: 'https://www.instagram.com/seene.riley/' },
    video: { mp4: '/gallery/khasim-lockhart.mp4' },
    poster: '/gallery/khasim-lockhart-poster.jpg',
  },
  {
    shape: 'portrait',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/rene.vision/' },
      { label: 'Website', href: 'https://www.renevision.net/' },
    ],
    credit: { label: 'Shot by', name: 'Rene Vision', href: 'https://www.instagram.com/rene.vision/' },
    image: '/gallery/framed-mask.jpg',
    alt: 'Carved wooden mask in a hand-carved frame on the wall',
  },
  {
    shape: 'full',
    links: [
      { label: 'YouTube', href: 'https://www.youtube.com/watch?v=3xMrVAhUy_M' },
      { label: 'Instagram', href: 'https://www.instagram.com/reel/DX95mHJuyc1/' },
    ],
    video: { mp4: '/gallery/slizzy.mp4' },
    poster: '/gallery/slizzy-poster.jpg',
  },
  {
    shape: 'portrait',
    image: '/gallery/loft-shoot-bts.jpg',
    alt: 'Behind the scenes of a film shoot in the loft',
  },
  {
    shape: 'portrait',
    href: 'https://www.instagram.com/reel/DesnvUNNPH1/',
    linkLabel: 'Boujee Delights',
    video: { mp4: '/gallery/boujee-delights.mp4' },
    poster: '/gallery/boujee-delights-poster.jpg',
  },
  {
    shape: 'square',
    links: [
      { label: 'Always 1', href: 'https://www.instagram.com/reel/DdHvxulM0ed/' },
      { label: 'Always 2', href: 'https://www.instagram.com/reel/DchEnuOMMJ5/' },
    ],
    video: { mp4: '/gallery/always.mp4' },
    poster: '/gallery/always-poster.jpg',
  },
  {
    shape: 'square',
    href: 'https://www.instagram.com/reel/DdeLa8wEgCf/',
    linkLabel: 'Scentbird',
    video: { mp4: '/gallery/scentbird.mp4' },
    poster: '/gallery/scentbird-poster.jpg',
  },
  {
    shape: 'full',
    links: [
      { label: 'YouTube', href: 'https://www.youtube.com/watch?v=nvkdgsLvzKc' },
      { label: 'Instagram', href: 'https://www.instagram.com/smoovel_4/' },
    ],
    credit: { label: 'Shot by', name: '@qasquiat', href: 'https://www.instagram.com/qasquiat/' },
    video: { mp4: '/gallery/smoovl.mp4' },
    poster: '/gallery/smoovl-poster.jpg',
  },
  {
    shape: 'full',
    ratio: '3 / 2',
    href: 'https://truluvent.com/',
    linkLabel: 'Tru Luv Ent',
    image: '/gallery/loft-shoot-bts-2.jpg',
    alt: 'Crew setting up lights and camera around an actor during a shoot in the loft',
  },
  // Chef Marie's plates: one row of three, the last thing on the page.
  {
    shape: 'tall',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/chefmarie.a__/' },
      { label: 'Substack', href: 'https://chefmariea1.substack.com/' },
      { label: 'Linktree', href: 'https://linktr.ee/Zoeskitchen' },
    ],
    credit: { label: 'Food by', name: 'Chef Marie', href: 'https://www.instagram.com/chefmarie.a__/' },
    image: '/gallery/chef-marie-pancakes.jpg',
    alt: 'Lemon pancakes with berries, mint and powdered sugar by Chef Marie',
  },
  {
    shape: 'tall',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/chefmarie.a__/' },
      { label: 'Substack', href: 'https://chefmariea1.substack.com/' },
      { label: 'Linktree', href: 'https://linktr.ee/Zoeskitchen' },
    ],
    credit: { label: 'Food by', name: 'Chef Marie', href: 'https://www.instagram.com/chefmarie.a__/' },
    image: '/gallery/chef-marie-chicken-rice.jpg',
    alt: 'Chicken, crispy chickpeas, tomatoes and rice with a creamy drizzle by Chef Marie',
  },
  {
    shape: 'tall',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/chefmarie.a__/' },
      { label: 'Substack', href: 'https://chefmariea1.substack.com/' },
      { label: 'Linktree', href: 'https://linktr.ee/Zoeskitchen' },
    ],
    credit: { label: 'Food by', name: 'Chef Marie', href: 'https://www.instagram.com/chefmarie.a__/' },
    image: '/gallery/chef-marie-salad.jpg',
    alt: 'Chicken salad with avocado, feta and red onion by Chef Marie',
  },
];
